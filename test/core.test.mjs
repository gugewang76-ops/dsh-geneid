import test from 'node:test'
import assert from 'node:assert/strict'
import { createEngine } from '../src/core.js'
import { apply } from '../index.js'
const engine = createEngine(new URL('../data/', import.meta.url))
const check = (ids, species = 'human', namespace = 'auto') =>
  engine.resolve(
    ids.map((id, i) => ({ id, row: i + 1 })),
    { species, namespace },
  )
test('HGNC · 五类 ID 及别名均指向同一条记录，保留原行和原值', async () => {
  const ids = [' TP53 ', 'P04637', 'ENSG00000141510.18', 'P53', 'GeneID:7157', 'HGNC:11998', 'tp53']
  const { summary, rows } = await check(ids)
  assert.deepEqual(
    rows.map((r) => r.input),
    ids,
  )
  assert.equal(summary.unique, 7)
  assert.equal(summary.repeatedGenes, 6)
  assert.equal(summary.duplicateInputs, 1)
  assert.equal(rows[6].duplicateOf, 1)
  assert.equal(rows[2].candidates[0].evidence[0].via, 'ensembl')
  assert.match(rows[2].notes.join(''), /版本/)
  for (const row of rows) {
    assert.equal(row.candidates[0].accession, 'HGNC:11998')
    assert.equal(row.candidates[0].homologs[0].accession, 'MGI:98834')
  }
})
test('MGI · 反向检索及版本后缀', async () => {
  const { rows } = await check(
    ['MGI:98834', 'ENSMUSG00000059552.1', 'Trp53', 'p53', 'P02340', '22059'],
    'mouse',
  )
  for (const {
    candidates: [gene],
  } of rows) {
    assert.equal(gene.symbol, 'Trp53')
    assert.deepEqual(gene.ensembl, ['ENSMUSG00000059552'])
    assert.equal(gene.homologs[0].symbol, 'TP53')
  }
})
test('同一别名的不同证据，跨多个同源组的所有关联', async () => {
  const {
    rows: [alias, ins, old],
  } = await check(['ABC1', 'INS', 'MARCH1'])
  assert.equal(alias.status, 'ambiguous')
  assert.deepEqual(alias.candidates.map((c) => c.symbol + ':' + c.evidence[0].via).sort(), [
    'ABCA1:previous',
    'HEATR6:alias',
  ])
  assert.deepEqual(ins.candidates[0].homologs.map((h) => h.symbol).sort(), ['Ins1', 'Ins2'])
  assert.equal(old.candidates[0].symbol, 'MARCHF1')
})
test('物种歧义、不支持的物种、不一致的物种不能自动纠正', async () => {
  assert.deepEqual(
    (await check(['EGFR', 'Egfr', 'p53'], 'auto')).rows.map((r) => r.status),
    ['ambiguous', 'ambiguous', 'ambiguous'],
  )
  const { rows } = await engine.resolve([
    { row: 2, id: 'P04637', species: '小鼠' },
    { row: 3, id: 'EGFR', species: '大鼠' },
    { row: 4, id: 'Egfr', species: '10090' },
    { row: 5, id: 'EGFR', species: '9606' },
  ])
  assert.deepEqual(
    rows.map((r) => r.status),
    ['conflict', 'species', 'unique', 'unique'],
  )
  assert.equal(rows[0].candidates.length, 0)
  assert.equal(rows[0].excluded[0].symbol, 'TP53')
  assert.equal(rows[3].duplicateOf, undefined)
  assert.equal(
    (await engine.resolve([{ row: 1, id: 'TP53', species: '人' }], { species: 'mouse' })).rows[0].status,
    'conflict',
  )
})
test('保守标记日期及公式，对明确指定的纯文本别名单独复核', async () => {
  const { rows } = await check([
    '',
    '1-Mar',
    '=1+2',
    'OCT-4',
    'ZZZ_NO_MATCH_2026',
    'ENST00000269305.9',
    '#REF!',
  ])
  assert.deepEqual(
    rows.map((r) => r.status),
    ['empty', 'date', 'formula', 'date', 'unmatched', 'unmatched', 'error'],
  )
  assert.equal((await check(['OCT-4'], 'human', 'alias')).rows[0].candidates[0].symbol, 'POU5F1')
  assert.equal(
    (await engine.resolve([{ row: 2, id: '45034', issue: 'date' }], { namespace: 'alias' })).rows[0].status,
    'date',
  )
  assert.equal((await check(['ABC1'], 'human', 'official')).rows[0].status, 'unmatched')
})
test('打包入口注册四个工具，拒绝路径穿越、远端、只读写入和超限查询', async () => {
  const tools = new Map()
  const ctx = {
    skills: { registerProvider() {} },
    tools: {
      register(t) {
        tools.set(t.name, t)
      },
    },
    get: () => ({ resolve: () => ({ mode: 'read-only' }) }),
    fs: { resolve: async (path) => path, contains: () => true, stat: () => ({ type: 'file', size: 10 }) },
  }
  apply(ctx)
  const batch = tools.get('geneid_batch'),
    lookup = tools.get('geneid_lookup')
  assert.equal(tools.size, 4)
  for (const path of ['../test.csv', 'bad.exe', '\\\\test\\a.csv', 'file:a.csv'])
    await assert.rejects(batch.execute({ path }))
  await assert.rejects(batch.execute({ path: 'test.csv' }, { host: { id: 'server' } }), /本机/)
  await assert.rejects(batch.execute({ path: 'test.csv' }), /只读/)
  await assert.rejects(lookup.execute({ ids: new Array(21).fill('tp53') }))
})
test('10000 行含多对一与重复输入，末行可回查', async () => {
  const { summary, rows } = await check(Array.from({ length: 10000 }, (_, i) => (i % 2 ? 'P04637' : 'tp53')))
  assert.equal(summary.unique, 10000)
  assert.equal(rows.at(-1).row, 10000)
  assert.equal(rows.at(-1).sameGeneAs, 1)
  assert.equal(rows.at(-1).duplicateOf, 2)
})
