'use strict'

// Run from the test workspace with the installed DeepSeek Harness executable
// in ELECTRON_RUN_AS_NODE=1 mode. Pass an absolute path to the 100-row fixture.
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readFile } = require('node:fs/promises')
const { homedir } = require('node:os')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const load = (file) => import(pathToFileURL(file).href)
const sha256 = (data) => createHash('sha256').update(data).digest('hex')
const metadata = async (root) => JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))

async function main() {
  const input = process.argv[2]
  assert(
    input && path.isAbsolute(input) && /\.(csv|xlsx)$/i.test(input),
    '请传入 100 行 CSV 或 XLSX 的绝对路径',
  )
  assert(process.versions.electron, '请用本机 DeepSeek Harness 的 Electron 运行本测试')
  const host = path.join(
    path.dirname(process.execPath),
    'resources',
    'app.asar',
    'dsh',
    'node_modules',
    '@deepseek-ai',
  )
  const profile = process.argv[3] || 'desktop'
  assert(/^(desktop|geneid-[a-z0-9-]+)$/.test(profile), '请使用 GeneID 测试配置或桌面配置')
  const installed = path.join(homedir(), '.dsh', 'profiles', profile, 'node_modules', 'dsh-geneid')
  const mod = (name) => load(path.join(host, name, 'lib', 'index.js'))
  const plugin = await metadata(installed)
  assert.equal(plugin.name, 'dsh-geneid')
  const hostVersion = (await metadata(path.join(host, 'dsh'))).version
  const inputSHA256 = sha256(await readFile(input))
  const ctx = new (await mod('cordis')).Context()
  try {
    // Load the desktop app's own services and the installed package, with no
    // substitute skill provider, tool registry, or model.
    for (const name of [
      'session-data',
      'session-projection',
      'system-prompt',
      'skill',
      'tools',
      'agent',
      'fs-local',
      'working-directory',
    ]) {
      const service = await mod('dsh-' + name)
      ctx.plugin(service.default ?? service.SessionDataService)
    }
    ctx.plugin(await mod('dsh-tool-registry-native'))
    ctx.plugin(await mod('dsh-tool-skill'))
    ctx.plugin(await load(path.join(installed, 'index.js')))
    const signal = AbortSignal.timeout(120000)
    const tools = ['skill', 'geneid_lookup', 'geneid_batch', 'geneid_inspect', 'geneid_template']
    for (let attempt = 0; attempt < 100; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 25))
      if (tools.every((name) => ctx.tools?.get(name))) break
    }
    for (const name of tools) assert(ctx.tools.get(name), 'DSH 未注册工具 ' + name)
    const skill = await ctx.tools.get('skill').execute({ name: 'geneid' }, { signal })
    assert.equal(skill.name, 'geneid')
    assert.equal(skill.provider, plugin.name)
    assert(skill.content.trim(), '技能指令为空')
    assert.equal(skill.content, (await ctx.skills.get('geneid')).content)

    const probe = {
      ids: ['TP53', 'P04637', 'ENSG00000141510.18', 'P53', 'ZZZ_TEST_12345678'],
      species: 'human',
    }
    const raw = await ctx.tools.get('geneid_lookup').execute(probe, { signal })
    const lookup = JSON.parse(raw)
    assert.match(raw, /HGNC:11998/)
    assert.match(raw, /Trp53/)
    const hint = JSON.parse(await ctx.tools.get('geneid_inspect').execute({ path: input }, { signal }))
    assert.equal(hint.canAutoSelect, true)
    assert(!/模拟备注|SYNTHETIC_NOTE_ONLY_|TP53/.test(JSON.stringify(hint)))
    const form = JSON.parse(await ctx.tools.get('geneid_template').execute({}, { signal }))
    assert.equal(form.sheets[0], '输入')
    assert.equal(form.sha256, sha256(await readFile(form.path)))
    const extra = JSON.parse(
      await ctx.tools
        .get('geneid_lookup')
        .execute({ ids: ['UniProt:TP53', 'Ensembl:7157', '225', 'HGNC:11998'] }, { signal }),
    )
    assert.deepEqual(
      extra.rows.map((r) => r.status),
      ['namespace', 'namespace', 'unique', 'unique'],
    )
    assert.equal(extra.rows[2].candidates[0].symbol, 'ABCD2')
    const batch = JSON.parse(await ctx.tools.get('geneid_batch').execute({ path: input }, { signal }))
    assert.equal(batch.summary?.total, 100, JSON.stringify(batch.summary))
    assert(path.isAbsolute(batch.path) && /\.xlsx$/i.test(batch.path), '批量结果需要返回 XLSX 绝对路径')
    assert.notEqual(path.resolve(input).toLowerCase(), path.resolve(batch.path).toLowerCase())
    assert.equal(sha256(await readFile(input)), inputSHA256, '输入文件被修改')
    const output = await readFile(batch.path)
    assert.equal(output.subarray(0, 4).toString('hex'), '504b0304', '输出文件缺少 ZIP 文件头')
    return {
      hostVersion,
      profile,
      plugin: plugin.name,
      version: plugin.version,
      installed,
      cwd: process.cwd(),
      skill,
      probe,
      lookup,
      tools,
      hint,
      form,
      extra,
      input,
      inputSHA256,
      batch,
      outputSHA256: sha256(output),
      outputBytes: output.length,
    }
  } finally {
    await ctx.fiber.dispose()
  }
}

main()
  .then((result) => process.stdout.write(JSON.stringify(result, null, 2) + '\n'))
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
