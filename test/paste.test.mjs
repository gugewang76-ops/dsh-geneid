import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tablePlan, tableShape, maxPaste } from '../src/paste.js'
import { sum, createEngine } from '../src/core.js'
import { analyze, inspect } from '../src/jobs.js'
import { readTable } from '../src/table.js'
import { report } from '../src/report.js'
import { strFromU8, unzipSync } from 'fflate'
const utf8 = (s) => new TextEncoder().encode(s)
const tsv =
  '\uFEFF基因编号\t物种\t备注\r\nTP53\t人\tTEST_OTHER\r\nP02340\t小鼠\tIGNORE_THIS\r\nINS\t9606\t"含逗号, 和\n换行"\r\n'
test('表头及多列提示只在符合文本形态时启用', () => {
  assert(tableShape(tsv))
  assert(tableShape('基因,物种\nP02340,mouse'))
  for (const x of ['TP53', 'TP53,INS,ABC1', 'TP53\nINS\nABC1', 'a\tb\n  ', null]) assert(!tableShape(x))
  assert.equal(tablePlan(tsv).format, 'tsv')
  assert.equal(tablePlan(tsv).preview, '基因编号  ·  物种  ·  备注')
  assert.equal(tablePlan('gene,name\tspecies\rTP53\thuman').format, 'tsv')
  assert.equal(tablePlan('gene,species\nTP53,human').format, 'csv')
  assert(!tablePlan(tsv).content.includes('\r'))
})
test('拒绝错误分隔符、空表头、只有表头、单列和过大粘贴', () => {
  for (const x of [
    '',
    null,
    'x',
    '\nTP53\thuman',
    'a,b\n',
    'a\nb',
    'a,b\n\u0000,1',
    'a\tb\n' + 'x'.repeat(maxPaste),
  ])
    assert(tablePlan(x).error)
  for (const fmt of ['csv', 'invalid']) assert(tablePlan(tsv, fmt).error)
})
test('Excel 多列粘贴统一使用表格解析，保留混合物种、原始行号及摘要', async () => {
  const { content, format, name } = tablePlan(tsv)
  const bytes = utf8(content)
  const info = inspect(bytes, { format }, true)
  assert.deepEqual(info.headers, ['基因编号', '物种', '备注'])
  const engine = createEngine(new URL('../data/', import.meta.url))
  const { data, info: origin } = await analyze(
    engine,
    { name, bytes, pastedTable: true },
    { format, namespace: 'auto', species: 'auto' },
    sum(bytes),
  )
  assert.equal(data.summary.total, 3)
  assert.equal(data.summary.unique, 3)
  assert.deepEqual(
    data.rows.map((r) => [r.row, r.candidates[0].symbol]),
    [
      [2, 'TP53'],
      [3, 'Trp53'],
      [4, 'INS'],
    ],
  )
  const contents = Object.values(unzipSync(report(data, engine.meta, origin)))
    .map((x) => strFromU8(x))
    .join('')
  assert(
    contents.includes('粘贴表格') && contents.includes('未读取原始公式') && contents.includes(sum(bytes)),
  )
  assert(!contents.includes('IGNORE_THIS') && !contents.includes('TEST_OTHER'))
})
test('粘贴表格的日期、公式及空行需复核，双引号的逗号不能串列', () => {
  const { format, content } = tablePlan(
    'gene,species,notes\n1-Mar,human,"abc,xyz"\n=3+4,human,extra\n\nINS,human,"a""b"\n',
  )
  const table = readTable(utf8(content), { format })
  assert.deepEqual(
    table.rows.map((r) => [r.id, r.issue]),
    [
      ['1-Mar', 'date'],
      ['=3+4', 'formula'],
      ['', ''],
      ['INS', ''],
    ],
  )
  assert.equal(table.rows.at(-1).row, 5)
})
test('无表头文本按位置选取，首行和中间空行保留原行号，CSV 与 TSV 一致', async () => {
  for (const sep of ['\t', ',']) {
    const txt = 'TP53\t人\n\nP02340\t小鼠\n1-Mar\t人'.replaceAll('\t', sep)
    const { format, name, content, possibleData } = tablePlan(txt, 'auto', true)
    assert(possibleData)
    const bytes = utf8(content)
    const opts = { format, headerless: true, namespace: 'auto', species: 'auto' }
    const m = inspect(bytes, opts, true)
    assert.deepEqual(m.headers, ['第 1 列', '第 2 列'])
    assert(!m.canAutoSelect)
    assert.throws(() => readTable(bytes, opts), /未找到/)
    const engine = createEngine(new URL('../data/', import.meta.url))
    const { data, info } = await analyze(
      engine,
      { name, bytes, pastedTable: true },
      { ...opts, idColumn: m.headers[0], speciesColumn: m.headers[1] },
      sum(bytes),
    )
    assert.deepEqual(
      data.rows.map((x) => [x.row, x.input]),
      [
        [1, 'TP53'],
        [2, ''],
        [3, 'P02340'],
        [4, '1-Mar'],
      ],
    )
    assert.equal(data.summary.unique, 2)
    assert.equal(data.summary.blocked, 2)
    const xml = strFromU8(unzipSync(report(data, engine.meta, info))['xl/worksheets/sheet7.xml'])
    assert(xml.includes('无表头') && xml.includes('第 1 列') && xml.includes('第 2 列'))
  }
})
test('无表头解析同样限制行数与列数，第一行公式也保护', () => {
  const opts = { format: 'tsv', headerless: true, idColumn: '第 1 列', speciesColumn: '第 2 列' }
  const first = tablePlan('=1+1\t人', 'auto', true)
  assert.equal(readTable(utf8(first.content), opts).rows[0].issue, 'formula')
  assert.throws(() => readTable(utf8('TP53\t人\nINS\t人\t不应丢失'), opts), /超出首行/)
  assert.throws(() => readTable(utf8('TP53\t人\n'.repeat(10001)), opts), /10000/)
  assert.equal(readTable(utf8('TP53\t人\n'.repeat(10000)), opts).rows.at(-1).row, 10000)
  assert.throws(() => readTable(utf8('TP53\t人'), { ...opts, format: 'xlsx' }), /无表头/)
})
