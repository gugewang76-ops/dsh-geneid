// A stated database is a constraint. Never turn a prefixed identifier into
// a free-text lookup, even when the same token exists in another column.
const protein = /^(?:[OPQ]\d[A-Z0-9]{3}\d|[A-NR-Z]\d(?:[A-Z][A-Z0-9]{2}\d){1,2})$/
const gene = /^(ENSG\d{11}|ENSMUSG\d{11})(?:\.([1-9]\d*))?$/
const ent =
  /^(?:GENE[\s_-]*ID|ENTREZ(?:[\s_-]*GENE)?(?:[\s_-]*ID)?|NCBI(?:[\s_-]*GENE)?(?:[\s_-]*ID)?)\s*[:：]\s*(.*)$/
const uni = /^(?:UNIPROT(?:KB)?|SWISS[- ]?PROT)\s*[:：]\s*(.*)$/
const ens = /^ENSEMBL(?:[\s_-]*GENE)?(?:[\s_-]*ID)?\s*[:：]\s*(.*)$/
const auth = /^(HGNC|MGI)(?:\s*[:：]\s*|\s+(?=\d+\b))(.*)$/
const name = { HGNC: 'HGNC', MGI: 'MGI', uniprot: 'UniProt', ensembl: 'Ensembl', entrez: 'NCBI Gene' }
const types = { HGNC: 'authority', MGI: 'authority' }
const bad = (status, note) => ({ status, notes: [note] })
export function normalizeID(text, namespace = 'auto', columnKind = 'auto', known = false) {
  const input = text.toUpperCase()
  let key = input,
    explicit = '',
    prefix = false,
    m
  const notes = []
  if ((m = auth.exec(input))) {
    explicit = m[1]
    key = m[2]
    prefix = true
  } else if ((m = ent.exec(input))) {
    explicit = 'entrez'
    key = m[1]
    prefix = true
  } else if ((m = uni.exec(input))) {
    explicit = 'uniprot'
    key = m[1]
    prefix = true
  } else if ((m = ens.exec(input))) {
    explicit = 'ensembl'
    key = m[1]
    prefix = true
  }
  if ((m = /^(?:SP|TR)\|([^|]+)\|([A-Z0-9_.-]+)$/.exec(key)) && (!explicit || explicit === 'uniprot')) {
    explicit = 'uniprot'
    key = m[1]
    notes.push('仅按 UniProt 登录号核对基因，本次未核验条目名和审核状态')
  }
  if (/[\n\r\t,;，；、|]/.test(key)) {
    if (!known || explicit || columnKind !== 'auto')
      return bad('multiple', '一个单元格中可能有多个编号，请拆成独立行并核对物种')
    notes.push('按数据库收录的完整名称检索，未按标点拆分')
  }
  if (/^[+-]?\d+(?:\.\d+)?E[+-]?\d+$|^\d+\.\d+$/.test(key)) {
    if (!known || !['alias', 'previous'].includes(namespace))
      return bad('number', '数字可能被电子表格改写，请从原始数据按文本重新导入')
    notes.push('数字形态的名称仅按明确指定的类型核对，请核实原文')
  }
  if (columnKind !== 'auto' && !Object.hasOwn(name, columnKind))
    return bad('namespace', '无法识别列的数据库类型')
  if (columnKind !== 'auto' && explicit && columnKind !== explicit)
    return bad('namespace', '数据库前缀与所选编号列不符')
  if (!explicit && columnKind !== 'auto') {
    explicit = columnKind
    notes.push('按列标题限定为 ' + name[columnKind])
  }
  const iso = /^([A-Z0-9]{6}|[A-Z0-9]{10})-([1-9]\d*)$/.exec(key)
  if (!explicit && iso && protein.test(iso[1])) explicit = 'uniprot'
  const ensId = gene.exec(key)
  if (!explicit && ensId?.[2]) explicit = 'ensembl'
  if (!explicit && namespace === 'auto' && /^\d+$/.test(key)) {
    // MGI/HGNC include entirely numeric aliases. Avoid mistaking one for an Entrez ID.
    explicit = 'entrez'
    notes.push('无前缀的纯数字按 NCBI Gene ID 核对，若为 HGNC 或 MGI 请补充前缀')
  }
  const requested = explicit ? types[explicit] || explicit : namespace
  if (explicit && namespace !== 'auto' && namespace !== requested)
    return bad('namespace', '编号所指数据库与指定的检索类型不符')
  const malformed = () =>
    bad(
      'namespace',
      '请核对 ' + (name[explicit] || name[requested] || 'HGNC / MGI') + ' 编号格式，未跨数据库尝试匹配',
    )
  if (requested === 'authority') {
    if (!['HGNC', 'MGI'].includes(explicit) || !/^[1-9]\d*$/.test(key)) return malformed()
    key = explicit + ':' + key
    if (key !== input) notes.push('已按 ' + explicit + ' 权威编号格式检索')
  } else if (requested === 'entrez') {
    if (!/^[1-9]\d*$/.test(key)) return malformed()
  } else if (requested === 'uniprot') {
    if (iso && protein.test(iso[1])) {
      key = iso[1]
      notes.push(
        '仅按 UniProt 主登录号 ' +
          key +
          ' 核对基因。GeneID 本次未验证异构体 ' +
          iso[2] +
          ' 的存在性或功能，不能判断其他来源是否验证过该异构体',
      )
    } else if (!protein.test(key)) return malformed()
  } else if (requested === 'ensembl') {
    if (!ensId) return malformed()
    key = ensId[1]
    if (ensId[2]) notes.push('去除 Ensembl 版本后缀 .' + ensId[2] + ' 检索，GeneID 本次未核验该版本的有效性')
  } else if (
    namespace === 'auto' &&
    /^([A-Z0-9]{6}|[A-Z0-9]{10})-\d+$/.test(key) &&
    protein.test(key.split('-')[0])
  ) {
    return bad('namespace', 'UniProt 异构体后缀应为不含前导零的正整数')
  } else if (namespace === 'auto' && /^(?:ENS(?:MUS)?[TPER]\d{11}|[NX][MRP]_\d+)(?:\.\d+)?$/.test(input)) {
    notes.push('当前版本不做转录本、蛋白稳定编号或 RefSeq 到基因的转换，请使用基因级编号')
  }
  if (prefix && requested !== 'authority') notes.unshift('按 ' + name[explicit] + ' 前缀限定检索')
  return { key, namespace: requested, notes }
}
