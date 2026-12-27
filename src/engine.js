import { normalizeID } from './identifiers.js'
import { issueOf } from './table.js'

const list = (s) => (s ? s.split('|') : [])
const upper = (s) => s.toUpperCase()
const sets = ['authority', 'official', '', '', 'previous', 'alias', 'entrez', 'ensembl', 'uniprot']
const allowed = [0, 1, 4, 5, 6, 7, 8]
export const speciesNames = { auto: '未指定', human: '人', mouse: '小鼠' }
export const labels = {
  unique: '唯一匹配',
  ambiguous: '多个候选',
  unmatched: '未匹配',
  date: '疑似日期',
  formula: '公式待核',
  error: '单元格异常',
  empty: '空值',
  species: '物种不支持',
  conflict: '物种冲突',
  invalid: '输入过长',
  namespace: '编号类型或格式冲突',
  multiple: '疑似多个编号',
  number: '数字格式待核',
}
export const basis = {
  official: '现行符号',
  previous: '曾用符号',
  alias: '别名',
  authority: '权威编号',
  entrez: 'NCBI Gene ID',
  ensembl: 'Ensembl Gene ID',
  uniprot: 'UniProt',
}
export function species(value) {
  const s = String(value ?? '')
    .trim()
    .toLowerCase()
  if (['', 'auto', '自动', '未知', 'unknown'].includes(s)) return 'auto'
  if (['homo sapiens', 'h. sapiens', 'human', 'hsa', '9606', '人', '人类', '人源'].includes(s)) return 'human'
  if (['mus musculus', 'm. musculus', 'mouse', 'mmu', '10090', '小鼠', '小鼠源'].includes(s)) return 'mouse'
  return ''
}
const isHuman = (s) => s.startsWith('HGNC:')
const kind = (s) => (isHuman(s) ? 'human' : 'mouse')
function insert(index, key, row) {
  const prev = index.get(key)
  if (prev === undefined) index.set(key, row)
  else if (typeof prev === 'number') {
    if (prev !== row) index.set(key, [prev, row])
  } else if (prev.at(-1) !== row) prev.push(row)
}
const indices = (value) => (value === undefined ? [] : typeof value === 'number' ? [value] : value)
const pause = () =>
  new Promise((r) => (typeof setImmediate === 'function' ? setImmediate(r) : setTimeout(r, 0)))
async function build(load, meta) {
  const lines = (await load()).replace(/\n$/, '').split('\n')
  const index = new Map(),
    groups = new Map()
  for (let i = 0; i < lines.length; i++) {
    const row = lines[i].split('\t')
    for (const col of allowed) for (const item of list(row[col])) insert(index, upper(item), i)
    for (const g of list(row[9])) insert(groups, g, i)
    if (i % 8192 === 0) await pause()
  }
  if (lines.length !== meta.human + meta.mouse) throw Error('GeneID 条目计数异常。')
  return { lines, index, groups }
}
function card(cols) {
  const [accession, symbol, name, type, , , entrez, ensembl, uniprot] = cols
  const source = kind(accession)
  return {
    species: source,
    accession,
    symbol,
    name,
    type,
    entrez: list(entrez),
    ensembl: list(ensembl),
    uniprot: list(uniprot),
    url:
      source === 'human'
        ? 'https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/' + accession
        : 'https://www.informatics.jax.org/marker/' + accession,
  }
}
function match(db, key, filter) {
  const matches = []
  for (const i of indices(db.index.get(key))) {
    const r = db.lines[i].split('\t'),
      evidence = []
    for (const col of allowed) {
      if (filter !== 'auto' && filter !== sets[col]) continue
      for (const val of list(r[col])) if (upper(val) === key) evidence.push({ via: sets[col], value: val })
    }
    if (!evidence.length) continue
    const homologs = new Map()
    for (const group of list(r[9]))
      for (const other of indices(db.groups.get(group))) {
        if (isHuman(db.lines[other]) === isHuman(r[0])) continue
        if (!homologs.has(other)) homologs.set(other, { ...card(db.lines[other].split('\t')), groups: [] })
        homologs.get(other).groups.push(group)
      }
    matches.push({ ...card(r), evidence, homologs: [...homologs.values()] })
  }
  return matches
}
export function createRuntime(meta, load) {
  let pending, expiry
  async function resolve(inputs, options = {}, signal) {
    signal?.throwIfAborted()
    const standard = species(options.species),
      filter = options.namespace ?? 'auto'
    if (!standard || !['auto', ...Object.keys(basis)].includes(filter))
      throw Error('请核对物种及输入类型。仅支持人和小鼠。')
    clearTimeout(expiry)
    pending ??= build(load, meta)
    let db
    try {
      db = await pending
    } catch (error) {
      pending = undefined
      throw error
    }
    expiry = setTimeout(() => {
      pending = undefined
    }, 180000)
    expiry.unref?.()
    const seen = new Map(),
      genes = new Map(),
      cache = new Map(),
      rows = []
    const summary = {
      total: inputs.length,
      unique: 0,
      ambiguous: 0,
      unmatched: 0,
      blocked: 0,
      duplicateInputs: 0,
      repeatedGenes: 0,
      multiHomology: 0,
      noHomology: 0,
    }
    let detailCount = 0
    for (const input of inputs) {
      if (rows.length && rows.length % 500 === 0) await pause()
      signal?.throwIfAborted()
      const raw = input.id,
        text = raw.trim(),
        source = species(input.species)
      const requested = source === 'auto' ? standard : source
      const result = {
        row: input.row,
        input: raw,
        speciesInput: input.species || '',
        species: requested,
        notes: [],
        candidates: [],
      }
      rows.push(result)
      const rawDate = issueOf(text) === 'date' && ['alias', 'previous'].includes(filter)
      const problem = input.issue || (rawDate ? '' : issueOf(text))
      if (rawDate && !problem) result.notes.push('文本形似日期，仅按明确指定的名称类型查找，请核实原值')
      if (problem) result.status = problem
      else if (!text) result.status = 'empty'
      else if (!source) result.status = 'species'
      else if (source !== 'auto' && standard !== 'auto' && source !== standard) result.status = 'conflict'
      else if (text.length > 160) result.status = 'invalid'
      if (result.status) {
        summary.blocked++
        continue
      }
      if (text !== raw) result.notes.push('已忽略首尾空白')
      const ident = normalizeID(text, filter, options.columnKind, db.index.has(upper(text)))
      result.notes.push(...ident.notes)
      if (ident.status) {
        result.status = ident.status
        summary.blocked++
        continue
      }
      const norm = ident.key
      const fingerprint = requested + ':' + upper(text)
      if (seen.has(fingerprint)) {
        result.duplicateOf = seen.get(fingerprint)
        summary.duplicateInputs++
      } else seen.set(fingerprint, input.row)
      const cacheKey = ident.namespace + '\0' + norm
      if (!cache.has(cacheKey)) cache.set(cacheKey, match(db, norm, ident.namespace))
      const all = cache.get(cacheKey)
      const selected = all.filter((c) => requested === 'auto' || requested === c.species)
      detailCount += selected.length ? selected.reduce((n, c) => n + 1 + c.homologs.length, 0) : all.length
      if (detailCount > 60000) throw Error('候选和同源关系超过 60000 行，请拆分输入后重试。')
      if (!selected.length && all.length) {
        result.status = 'conflict'
        result.notes.push('只在其他物种命中，未采纳')
        result.excluded = all
        summary.blocked++
        continue
      }
      result.candidates = selected
      result.status = selected.length === 0 ? 'unmatched' : selected.length === 1 ? 'unique' : 'ambiguous'
      summary[result.status]++
      if (selected.length === 1) {
        const gene = selected[0]
        if (genes.has(gene.accession)) {
          result.sameGeneAs = genes.get(gene.accession)
          summary.repeatedGenes++
        } else genes.set(gene.accession, input.row)
        if (!gene.homologs.length) summary.noHomology++
        if (gene.homologs.length > 1) summary.multiHomology++
        if (!gene.evidence.some((e) => e.value === text) && norm === upper(text))
          result.notes.push('忽略大小写后匹配')
        if (gene.evidence.some((e) => ['alias', 'previous'].includes(e.via)))
          result.notes.push('请核对别名或曾用名')
      }
      if (selected.length > 1)
        result.notes.push(
          requested === 'auto' ? '保留全部候选，需指定物种或稳定编号' : '保留全部候选，请用权威编号复核',
        )
    }
    signal?.throwIfAborted()
    return { snapshot: meta.snapshot, summary, rows }
  }
  return { meta, resolve }
}
