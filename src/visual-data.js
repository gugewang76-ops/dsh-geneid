import { basis, speciesNames } from './engine.js'
export const states = [
  { key: 'unique', title: '唯一匹配', color: '#2a77ed' },
  { key: 'ambiguous', title: '多候选', color: '#ef9b27' },
  { key: 'unmatched', title: '未匹配', color: '#8498bb' },
  { key: 'blocked', title: '已拦截', color: '#e65d79' },
]
export const connections = [
  { key: 'single', title: '单个候选', color: '#448cf4' },
  { key: 'multi', title: '一对多', color: '#6f67de' },
  { key: 'none', title: '未收录', color: '#91abce' },
]
export const stateKey = (r) =>
  ['unique', 'ambiguous', 'unmatched'].includes(r.status) ? r.status : 'blocked'
export const linkKey = (r) =>
  r.status !== 'unique'
    ? null
    : r.candidates[0].homologs.length > 1
      ? 'multi'
      : r.candidates[0].homologs.length === 1
        ? 'single'
        : 'none'
export const matches = (r, f) =>
  f === 'total' ||
  f === stateKey(r) ||
  f === linkKey(r) ||
  (f === 'duplicate' && !!r.duplicateOf) ||
  (f === 'repeated' && !!r.sameGeneAs)
export const percentage = (n, d) => {
  if (!d) return '—'
  if (n && n * 1000 < d) return '<0.1%'
  if (n < d && n * 2000 > d * 1999) return '>99.9%'
  return Number(((100 * n) / d).toFixed(1)) + '%'
}
export function distribution(summary) {
  const { total, unique, multiHomology: multi, noHomology: none } = summary
  const bins = { ...summary, multi, none, single: unique - multi - none }
  let start = 0
  const status = states.map((item) => {
    const ratio = total ? bins[item.key] / total : 0
    const part = { ...item, count: bins[item.key], start, ratio, label: percentage(bins[item.key], total) }
    start += ratio
    return part
  })
  const homology = connections.map((item) => ({
    ...item,
    count: bins[item.key],
    ratio: unique ? bins[item.key] / unique : 0,
    label: percentage(bins[item.key], unique),
  }))
  return { status, homology }
}

export function prepareMap(row) {
  const branches = []
  let offset = 0
  for (const gene of row.candidates) {
    const count = Math.max(1, gene.homologs.length)
    const targets = gene.homologs.map((target, i) => ({ gene: target, y: offset + i }))
    const evidence = gene.evidence.map((e) => basis[e.via]).join('、')
    branches.push({
      gene,
      targets,
      y: offset + (count - 1) / 2,
      evidence,
      species: speciesNames[gene.species],
      other: gene.species === 'human' ? '小鼠' : '人',
    })
    offset += count
  }
  return {
    branches,
    positions: offset,
    center: (offset - 1) / 2,
    links: branches.reduce((n, b) => n + b.targets.length, 0),
  }
}
export function matchSearch(r, term) {
  const q = term.trim().toUpperCase()
  return (
    !q ||
    r.input.toUpperCase().includes(q) ||
    r.candidates.some((c) => {
      const has = (g) =>
        [g.symbol, g.accession, ...g.entrez, ...g.ensembl, ...g.uniprot].some((s) =>
          s.toUpperCase().includes(q),
        )
      return has(c) || c.homologs.some(has)
    })
  )
}
export const fields = {
  symbol: '标准符号',
  accession: '权威编号',
  entrez: 'NCBI Gene ID',
  ensembl: 'Ensembl Gene ID',
  uniprot: 'UniProt',
}
export function collectIDs(rows, field = 'symbol', distinct = true) {
  if (!Object.hasOwn(fields, field)) throw Error('请选择有效的编号类型。')
  let excluded = 0,
    missing = 0
  const values = []
  for (const row of rows) {
    if (row.status !== 'unique') {
      excluded++
      continue
    }
    const found = row.candidates[0][field]
    const ids = Array.isArray(found) ? found : [found]
    if (!ids.length) missing++
    values.push(...ids)
  }
  const selected = distinct ? [...new Set(values)] : values
  return {
    ids: selected,
    excluded,
    missing,
    accepted: rows.length - excluded - missing,
    duplicates: values.length - selected.length,
  }
}
