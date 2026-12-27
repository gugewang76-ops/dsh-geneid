import test from 'node:test'
import assert from 'node:assert/strict'
import { resolve, join, sep } from 'node:path'
import { unzipSync, strFromU8 } from 'fflate'
import { apply } from '../index.js'
import { sum } from '../src/core.js'
import { inspect } from '../src/jobs.js'

function service(mode = 'workspace-write') {
  const cwd = process.cwd(),
    path = 'Synthetic.csv'
  const input = Buffer.from(
    '基因,物种,模拟备注\nTP53,人,SYNTHETIC_NOTE_ONLY_1\nINS,9606,2\nP02340,小鼠,3\nABC1,人,4\n1-Mar,人,5\nEnsembl:7157,人,6\nZZZ_TEST_XX,人,7',
  )
  const tools = new Map(),
    writes = new Map()
  const fs = {
    sandboxMode: mode,
    resolve: async (p) => (p === 'away.csv' ? resolve(cwd, '..', 'outside.csv') : resolve(cwd, p)),
    contains: (root, file) => file.startsWith(root + sep),
    processPath: (p) => p,
    stat: async (p) => (p === join(cwd, path) ? { type: 'file', size: input.length } : null),
    readBytes: async () => new Uint8Array(input),
    async writeBytes(p, content, method, signal, policy) {
      assert.equal(policy.mode, 'workspace-write')
      assert.equal(method.kind, 'createIfAbsent')
      assert(!writes.has(p) && p !== join(cwd, path))
      writes.set(p, new Uint8Array(content))
    },
  }
  const ctx = {
    fs,
    skills: { registerProvider() {} },
    tools: {
      register(t) {
        tools.set(t.name, t)
      },
    },
    get: () => ({ resolve: () => mode && { mode } }),
  }
  apply(ctx)
  return {
    input,
    path,
    writes,
    call: async (name, args = {}, options = {}) =>
      JSON.parse(await tools.get('geneid_' + name).execute(args, options)),
  }
}

test('已构建的 Node worker 读入后仅交付统计和新建文件，重复执行不覆盖并可复现', async () => {
  const { call, path, writes } = service()
  const [a, b] = await Promise.all([call('batch', { path }), call('batch', { path })])
  assert.notEqual(a.path, b.path)
  assert.equal(a.sha256, b.sha256)
  assert.equal(writes.size, 2)
  assert.equal(sum(writes.get(a.path)), a.sha256)
  assert.deepEqual(
    [a.summary.total, a.summary.unique, a.summary.ambiguous, a.summary.blocked, a.summary.unmatched],
    [7, 3, 1, 2, 1],
  )
  assert(!/SYNTHETIC_NOTE_ONLY_|TP53|模拟备注/.test(JSON.stringify(a)))
  const xml = Object.values(unzipSync(writes.get(a.path)))
    .map((v) => strFromU8(v))
    .join('')
  assert(xml.includes('TP53') && xml.includes('HGNC:11998') && xml.includes('Ins2'))
  assert(!/SYNTHETIC_NOTE_ONLY_|模拟备注/.test(xml))
})
test('只读预检和权限边界，模板和报告共用创建限制', async () => {
  const ro = service('read-only')
  const info = await ro.call('inspect', { path: ro.path })
  assert.equal(info.canAutoSelect, true)
  assert(!/SYNTHETIC_NOTE_ONLY_|TP53|模拟备注/.test(JSON.stringify(info)))
  await assert.rejects(ro.call('template'), /只读/)
  await assert.rejects(ro.call('batch', { path: ro.path }), /只读/)
  await assert.rejects(ro.call('inspect', { path: 'away.csv' }), /工作区/)
  await assert.rejects(ro.call('inspect', { path: ro.path }, { host: {} }), /本机/)
  await assert.rejects(service(null).call('template'), /写入权限/)
  assert.equal(ro.writes.size, 0)
  const rw = service()
  const output = await rw.call('template')
  const form = rw.writes.get(output.path)
  assert.equal(output.sha256, sum(form))
  assert.deepEqual(inspect(form, { format: 'xlsx' }).visibleSheets, output.sheets)
})
test('取消中的批量处理不会在后台落盘，后续任务可以正常执行', async () => {
  const { call, path, writes } = service()
  const ctl = new AbortController()
  const job = call('batch', { path }, { signal: ctl.signal })
  setImmediate(() => ctl.abort())
  await assert.rejects(job, /取消|abort/i)
  assert.equal(writes.size, 0)
  assert.equal((await call('inspect', { path })).canAutoSelect, true)
  assert.equal(writes.size, 0)
})
test('聊天工具区分表头与数据，异构体及版本核验结论仅限本次', async () => {
  const ro = service('read-only')
  const info = await ro.call('inspect', { path: ro.path })
  assert.match(info.scope, /尚未判断各行内容/)
  assert(!('rows' in info))
  const task = await ro.call('lookup', { ids: ['P04637-2', 'ENSG00000141510.18', 'HGNC:11998'] })
  assert.match(task.verificationScope, /本次未核验异构体/)
  assert.match(task.rows[0].notes.join(''), /本次未验证异构体/)
  assert.match(task.rows[1].notes.join(''), /本次未核验该版本/)
  assert.equal(task.rows[2].candidates[0].symbol, 'TP53')
  assert(!('verificationScope' in (await ro.call('lookup', { ids: ['TP53'] }))))
  assert.equal(ro.writes.size, 0)
})
