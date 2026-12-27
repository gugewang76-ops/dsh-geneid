import { readTable, inspectTable } from './table.js'
import { species } from './engine.js'
export const limit = 10000
export const maxBytes = 12 * 1024 * 1024
export function pasteRows(text) {
  if (typeof text !== 'string' || !text.trim()) throw Error('请先输入基因编号。')
  const lines = text.split(/\r\n|\n|\r/)
  while (lines.length && !lines.at(-1).trim()) lines.pop()
  if (lines.length > limit) throw Error('每次最多 10000 行，请分批核对。')
  if (text.length > 4 * 1024 * 1024 || lines.some((line) => line.length > 32767))
    throw Error('文本过长，请检查输入或分批处理。')
  return lines.map((id, i) => ({ id, row: i + 1 }))
}
export function inspect(bytes, options, includeHeaders = false) {
  if (!includeHeaders) return inspectTable(bytes, options)
  // Local pane only. Column names never pass through the conversational tool.
  return inspectTable(bytes, options, true)
}
export async function analyze(engine, source, options, hash, signal) {
  const { bytes, text, name } = source
  const inline = typeof text === 'string'
  const table = inline
    ? {
        rows: pasteRows(text),
        sheet: '粘贴输入',
        idColumn: '原始输入',
        speciesColumn: '',
        columnKind: 'auto',
      }
    : readTable(bytes, options)
  const data = await engine.resolve(
    table.rows,
    { species: options.species, namespace: options.namespace, columnKind: table.columnKind },
    signal,
  )
  const info = {
    name,
    hash,
    sheet: table.sheet,
    species: species(options.species),
    namespace: options.namespace,
    idColumn: table.idColumn,
    speciesColumn: table.speciesColumn,
    columnKind: table.columnKind,
    inline,
    pastedTable: source.pastedTable === true,
    headerless: options.headerless === true,
  }
  return { data, info }
}
