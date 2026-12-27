import { readFileSync } from 'node:fs'
import { basename, extname } from 'node:path'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { Worker } from 'node:worker_threads'
import { createEngine, sum, basis } from './core.js'
import { template } from './report.js'
export const name = 'geneid'
export const inject = ['skills', 'tools', 'fs', 'workingDirectory']
const provider = 'dsh-geneid'
const options = {
  species: {
    type: 'string',
    enum: ['human', 'mouse', 'auto'],
    description: '输入的物种。人鼠混合表、有物种列或物种未指明时用 auto。',
  },
  namespace: {
    type: 'string',
    enum: ['auto', ...Object.keys(basis)],
    description: '默认 auto 混合检索。仅在用户明确限制输入类型时指定，official 只查现行符号。',
  },
}
const output = { schema: { type: 'string' }, render: (_args, value) => [{ type: 'text', text: value }] }
const schema = (props, required) => ({
  type: 'object',
  properties: { ...props, ...options },
  required,
  additionalProperties: false,
})
let active = 0
async function processTable(workerData, signal) {
  signal?.throwIfAborted()
  if (active >= 2) throw Error('另有两次表格处理正在进行，请稍后重试。')
  const worker = new Worker(new URL('./lib/engine.js', import.meta.url), {
    workerData,
    execArgv: [],
    resourceLimits: { maxOldGenerationSizeMb: 960 },
  })
  active++
  let cancel, timer
  try {
    return await new Promise((resolve, reject) => {
      cancel = () => reject(Error('已取消 GeneID 表格处理。'))
      timer = setTimeout(() => reject(Error('处理超时，请将数据拆分后重试。')), 120000)
      signal?.addEventListener('abort', cancel, { once: true })
      worker.once('error', reject)
      worker.once('exit', () => reject(Error('表格处理提前结束，请检查文件大小。')))
      worker.once('message', (v) => (v.error ? reject(Error(v.error)) : resolve(v)))
    })
  } finally {
    active--
    clearTimeout(timer)
    signal?.removeEventListener('abort', cancel)
    await worker.terminate()
  }
}
export function apply(ctx) {
  const file = new URL('./skills/geneid/SKILL.md', import.meta.url)
  const source = readFileSync(file, 'utf8').replaceAll('\r', '')
  const meta = {
    name,
    provider,
    source: 'bundled',
    description: source.match(/^description: (.+)$/m)[1],
    invocation: { userInvocable: true, modelInvocable: true },
    resourceBase: { kind: 'directory', path: fileURLToPath(new URL('.', file)).replaceAll('\\', '/') },
  }
  ctx.skills.registerProvider(() => ({
    name: provider,
    async list() {
      return { complete: true, candidates: [{ ...meta, rank: 610, locator: fileURLToPath(file) }] }
    },
    async get(c) {
      if (c.name === name) return { ...meta, content: source.split('\n---\n')[1] }
    },
  }))
  const engine = createEngine(new URL('./data/', import.meta.url))
  ctx.tools.register({
    name: 'geneid_lookup',
    description:
      '基因身份证。离线核对 1–20 个人或小鼠基因符号、别名、曾用名、Ensembl 基因号、UniProt 主登录号、NCBI Gene、HGNC 或 MGI 编号，返回全部同源候选和出处。文件请用 geneid_batch。',
    parameters: schema(
      {
        ids: {
          type: 'array',
          items: { type: 'string', maxLength: 160 },
          minItems: 1,
          maxItems: 20,
          description: '一个元素一个原始编号，数字也用字符串。',
        },
      },
      ['ids'],
    ),
    output,
    async execute(args, exec = {}) {
      if (
        !Array.isArray(args.ids) ||
        !args.ids.length ||
        args.ids.length > 20 ||
        args.ids.some((x) => typeof x !== 'string' || x.length > 160)
      )
        throw Error('请给出 1–20 个编号，每个不超过 160 个字符。')
      const data = await engine.resolve(
        args.ids.map((id, i) => ({ id, row: i + 1 })),
        args,
        exec.signal,
      )
      if (data.rows.some((r) => r.notes.some((note) => note.includes('本次未')))) {
        data.verificationScope =
          '只核对基因层面的编号对应关系。请逐条区分本次工具的核验范围与外部证据。带异构体号时仅按主登录号查基因，本次未核验异构体，外部是否验证过未知。版本号、条目名或审核状态也未独立核实。'
      }
      let str = JSON.stringify(data)
      if (str.length > 48000) {
        data.detail = '结果过长，仅列候选权威编号、符号、匹配依据和同源组。按需减少输入获取其它编号。'
        for (const row of data.rows)
          for (const field of ['candidates', 'excluded'])
            if (row[field]) {
              row[field] = row[field].map(({ symbol, species, accession, evidence, homologs }) => ({
                symbol,
                species,
                accession,
                evidence,
                homologs: homologs.map(({ symbol, accession, groups }) => ({ symbol, accession, groups })),
              }))
            }
        str = JSON.stringify(data)
      }
      if (str.length > 48000) throw Error('完整候选太多，请减少单次查询量或改用 geneid_batch 导出明细。')
      return str
    },
  })
  const pathFields = {
    path: { type: 'string', maxLength: 1024, description: '用户指定的本机工作区文件，例如 genes.xlsx。' },
    sheet: { type: 'string', maxLength: 31, description: '指定工作表名称，默认第一张可见表。' },
  }
  const params = (properties, required = []) => ({
    type: 'object',
    properties,
    required,
    additionalProperties: false,
  })
  async function workspace(exec, write) {
    const { signal } = exec
    signal?.throwIfAborted()
    if (exec.host) throw Error('请在本机工作区使用 GeneID。')
    const cwd = exec.agent ? await ctx.workingDirectory.ensure(exec.agent, signal) : process.cwd()
    if (!cwd) throw Error('请先选择本机工作区。')
    const fs = ctx.fs,
      opts = { cwd, signal }
    const root = await fs.resolve(cwd, opts)
    const policy = ctx.get('sandboxPolicy')?.resolve(exec.agent ? { session: exec.agent.session } : {})
    if (write && policy?.mode === 'read-only')
      throw Error('当前工作区只读，无法创建 GeneID 报告。可以使用 geneid_inspect 检查表头。')
    if (write && fs.sandboxMode !== undefined && !policy) throw Error('暂时无法确认工作区写入权限。')
    return { fs, opts, root, signal, policy }
  }
  async function readSheet(args, exec, inspect) {
    const path = args.path
    if (
      typeof path !== 'string' ||
      !path.trim() ||
      path.length > 1024 ||
      /[\x00-\x1f]|^[\\/]{2}|(^|[\\/])\.\.([\\/]|$)/.test(path) ||
      path.replace(/^[a-z]:[\\/]/i, '').includes(':')
    )
      throw Error('请指定当前工作区内的本地表格。')
    const format = extname(path).slice(1).toLowerCase()
    if (!['csv', 'tsv', 'xlsx'].includes(format)) throw Error('仅支持 CSV、TSV、XLSX。')
    const env = await workspace(exec, !inspect)
    const { fs, opts, root, signal } = env
    const file = await fs.resolve(path, opts)
    if (!fs.contains(root, file)) throw Error('请将输入表放在当前工作区内再运行。')
    const info = await fs.stat(file, signal)
    if (!info || info.type !== 'file' || info.size > 12 * 1024 * 1024)
      throw Error('未找到可读表格或文件大于 12 MiB。')
    const bytes = await fs.readBytes(file, signal, 12 * 1024 * 1024)
    signal?.throwIfAborted()
    const { sheet, idColumn, speciesColumn, species, namespace } = args
    const result = await processTable(
      {
        source: { name: basename(path), bytes },
        options: { format, sheet, idColumn, speciesColumn, species, namespace },
        preview: inspect,
      },
      signal,
    )
    return { ...result, env }
  }
  async function save(env, content, prefix) {
    const { fs, opts, root, signal, policy } = env
    const outputName =
      prefix +
      '-' +
      new Date().toISOString().replace(/\D/g, '').slice(0, 14) +
      '-' +
      randomUUID().slice(0, 8) +
      '.xlsx'
    const target = await fs.resolve(outputName, opts)
    if (!fs.contains(root, target)) throw Error('结果路径超出工作区。')
    signal?.throwIfAborted()
    await fs.writeBytes(target, content, { kind: 'createIfAbsent' }, signal, policy)
    return { path: fs.processPath(target), sha256: sum(content) }
  }
  ctx.tools.register({
    name: 'geneid_inspect',
    description:
      '基因身份证表格预检。用户需确认工作表或选择列时，仅读取本机当前工作区的 CSV、TSV 或 XLSX 结构，返回可见工作表名、可识别的编号及物种列、列数和能否自动选列。不返回数据行，不生成文件。已明确要求直接处理时用 geneid_batch 即可。',
    parameters: params(pathFields, ['path']),
    output,
    async execute(args, exec = {}) {
      const { table } = await readSheet(args, exec, true)
      return JSON.stringify({
        ...table,
        scope:
          '仅核对可见工作表与表头。列名和 kind 代表候选选列规则，auto 表示留待逐行识别。尚未判断各行内容、格式、有效性、物种分布或是否已填满，不能根据表头作此推断。',
      })
    },
  })
  ctx.tools.register({
    name: 'geneid_template',
    description:
      '仅在用户要空白基因编号模板时，在本机工作区新建 Excel。输入页为空白文本列，含物种下拉，另附说明和示例。无需给路径。',
    parameters: params({}),
    output,
    async execute(_args, exec = {}) {
      const env = await workspace(exec, true)
      return JSON.stringify({
        ...(await save(env, template(), 'GeneID-Template')),
        sheets: ['输入', '填写说明', '示例'],
      })
    },
  })
  ctx.tools.register({
    name: 'geneid_batch',
    description:
      '基因身份证。直接传用户指定的 CSV、TSV、XLSX 本地路径即可，自动选列。无需另用命令或 Office 读取。逐行核对人类或小鼠基因，在同一工作区新建七表 Excel 报告。仅返回统计、路径、快照和摘要。多列不明时先用 geneid_inspect。',
    parameters: schema(
      {
        ...pathFields,
        idColumn: { type: 'string', description: '编号列的精确表头。' },
        speciesColumn: { type: 'string', description: '输入物种列的精确表头。' },
      },
      ['path'],
    ),
    output,
    async execute(args, exec = {}) {
      const { env, content, snapshot, summary } = await readSheet(args, exec, false)
      return JSON.stringify({ ...(await save(env, content, 'GeneID')), snapshot, summary })
    },
  })
}
