// Only choose the delimiter and show the raw first line here. The worker's
// CSV/TSV reader is the only parser, including for quoted values and embedded newlines.
export const maxPaste = 4 * 1024 * 1024
export function tableShape(text) {
  if (typeof text !== 'string') return false
  const line = text.search(/[\r\n]/)
  if (line < 1 || !/\S/.test(text.slice(line + 1))) return false
  return /[,\t]/.test(text.slice(0, line))
}
export function tablePlan(text, chosen = 'auto', headerless = false) {
  if (typeof text !== 'string' || !text.trim()) return { error: '请粘贴 Excel 区域或 CSV 文本。' }
  if (text.length > maxPaste) return { error: '粘贴内容过长，请拆分或选择本地文件。' }
  if (!['auto', 'csv', 'tsv'].includes(chosen)) return { error: '请重新选择分隔符。' }
  if (text.includes('\0')) return { error: '请粘贴纯文本，或直接选择原表格。' }
  const clean = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
  const end = clean.indexOf('\n')
  if (!headerless && (end < 0 || !clean.slice(end + 1).trim()))
    return { error: '还需要至少一行数据，首行用于列名。' }
  const header = end < 0 ? clean : clean.slice(0, end)
  if (!header.trim()) return { error: '首行为空，请检查复制的区域。' }
  const format = chosen === 'auto' ? (header.includes('\t') ? 'tsv' : 'csv') : chosen
  const tab = format === 'tsv'
  if (!header.includes(tab ? '\t' : ','))
    return { error: '首行未检测到相应分隔符。单列编号请使用“粘贴编号”。' }
  const preview = header.replaceAll('\t', '  ·  ').slice(0, 160) + (header.length > 160 ? '…' : '')
  const possibleData = header
    .split(tab ? '\t' : ',')
    .some((s) =>
      /^(?:人类?|小鼠|mouse|human|9606|10090|HGNC:\d+|MGI:\d+|ENS(?:MUS)?G\d+(?:\.\d+)?)$/i.test(
        s.trim().replace(/^"|"$/g, ''),
      ),
    )
  return { format, preview, content: clean, name: '粘贴的表格.' + format, possibleData }
}
