import test from 'node:test'
import assert from 'node:assert/strict'
import { unzipSync, zipSync, strToU8, strFromU8 } from 'fflate'
import { readTable, writeWorkbook } from '../src/table.js'

const csv = (text, options) => readTable(Buffer.from(text), { format: 'csv', ...options })
const xlsx = (buffer, options) => readTable(buffer, { format: 'xlsx', ...options })
const input = () =>
  writeWorkbook([
    { name: '基因清单', rows: [['gene', 'species'], ['TP53', '人'], [], ['Trp53', '鼠']] },
    { name: 'B & C', rows: [['ID'], ['=1+2'], ['A & B <C>'], ['_x000D_'], [' \r\n '], [7157]] },
  ])

test('CSV 识别 BOM、转义双引号、嵌入换行、中间空白与原始行号，仅留指定数据', () => {
  const { headers, rows } = csv(
    '\uFEFF备注,Gene Symbol,物种\r\n"X,\r\nY","  p""53",human\r\n\r\n私密字段,,mouse\r\n',
  )
  assert.deepEqual(headers, ['备注', 'Gene Symbol', '物种'])
  assert.deepEqual(rows, [
    { row: 2, id: '  p"53', species: 'human', issue: '' },
    { row: 3, id: '', species: '', issue: '' },
    { row: 4, id: '', species: 'mouse', issue: '' },
  ])
  assert.equal(
    csv('Ensembl_Gene_ID\tTaxID\nENSG00000141510.17\t9606', { format: 'tsv' }).rows[0].species,
    '9606',
  )
})

test('表头不明确时中止，允许显式指定，保留原输入拼写', () => {
  assert.throws(() => csv('TP53\nEGFR'), /表头/)
  assert.throws(() => csv('id,symbol\n1,BRCA1'), /多列/)
  assert.throws(() => csv('gene,gene\n1,BRCA1', { idColumn: 'gene' }), /多列/)
  assert.throws(() => csv('gene,物种,species\nTP53,人,mouse'), /物种列/)
  assert.throws(() => csv('gene\nTP53', { speciesColumn: 'gene' }), /不能相同/)
  assert.equal(csv('检测项\n00123', { idColumn: '检测项' }).rows[0].id, '00123')
  assert.equal(csv('id,symbol\n1,BRCA1', { idColumn: 'symbol' }).rows[0].id, 'BRCA1')
  assert.throws(() => csv('gene\n"open'), /引号/)
  assert.throws(() => csv('gene\n"abc"x'), /引号/)
  assert.throws(() => csv(Buffer.from([0xff, 0xfe, 0xaa])), /UTF-8/)
})

test('文本日期和公式进入复核，不能把连续数字编号或真实旧名当日期', () => {
  assert.deepEqual(
    csv('gene\n3-Mar\n2024-03-01\n3月1日\n=2+3\n#N/A\nMARCH1\nSEPT2\n7157').rows.map((r) => r.issue),
    ['date', 'date', 'date', 'formula', 'error', '', '', ''],
  )
})

test('两张工作表回读、冻结表头、自动筛选和纯文本防公式注入', () => {
  const b = input()
  assert.equal(xlsx(b).sheet, '基因清单')
  assert.deepEqual(
    xlsx(b).rows.map((r) => r.id),
    ['TP53', '', 'Trp53'],
  )
  assert.deepEqual(
    xlsx(b, { sheet: 'B & C' }).rows.map((r) => r.id),
    ['=1+2', 'A & B <C>', '_x000D_', ' \r\n ', '7157'],
  )
  assert.throws(() => xlsx(b, { sheet: '不存在' }), /表名/)
  const xml = strFromU8(unzipSync(b)['xl/worksheets/sheet2.xml'])
  assert.match(xml, /state="frozen"/)
  assert.match(xml, /<autoFilter ref="A1:A6"/)
  assert.doesNotMatch(xml, /<f[ >]/)
  assert.match(xml, /t="inlineStr"><is><t xml:space="preserve">=1\+2/)
})

test('Excel 共享富文本、样式日期、公式缓存、错误、缺行、列间空白与数值字段', () => {
  const files = unzipSync(input())
  files['xl/sharedStrings.xml'] = strToU8(
    '<sst><si><r><t>T</t></r><rPh><t>拼音</t></rPh><r><t>P53</t></r></si></sst>',
  )
  files['xl/styles.xml'] = strToU8(
    '<styleSheet><numFmts><numFmt numFmtId="164" formatCode="yyyy-mm-dd"/></numFmts><cellXfs><xf numFmtId="0"/><xf numFmtId="164"/><xf numFmtId="14"/></cellXfs></styleSheet>',
  )
  files['xl/worksheets/sheet1.xml'] = strToU8(
    '<worksheet><sheetData>' +
      '<row r="1"><c r="A1" t="inlineStr"><is><t>symbol</t></is></c><c r="C1" t="str"><v>species</v></c></row>' +
      '<row r="2"><c r="A2" t="s"><v>0</v></c><c r="C2"><v>9606</v></c></row>' +
      '<row r="4"><c r="A4" s="1"><v>44485</v></c></row>' +
      '<row r="5"><c r="A5"><f>SUM(B2:C3)</f><v>7157</v></c></row>' +
      '<row r="6"><c r="A6" t="e"><v>#REF!</v></c></row>' +
      '<row r="7"><c r="A7" s="2"><v>12345</v></c></row>' +
      '<row r="8"><c r="A8" t="d"><v>2025-01-28</v></c></row>' +
      '</sheetData></worksheet>',
  )
  const { rows } = xlsx(zipSync(files))
  assert.equal(rows[0].species, '9606')
  assert.deepEqual(
    rows.map((r) => r.id),
    ['TP53', '', '44485', '=SUM(B2:C3)', '#REF!', '12345', '2025-01-28'],
  )
  assert.deepEqual(
    rows.map((r) => r.issue),
    ['', '', 'date', 'formula', 'error', 'date', 'date'],
  )
})

test('拒绝恶意 XML、非工作簿、超限数据及非法输出', () => {
  const files = unzipSync(input())
  files['xl/sharedStrings.xml'] = strToU8('<sst><si><t>' + 'A'.repeat(32767) + '</t></si></sst>')
  files['xl/worksheets/sheet1.xml'] = strToU8(
    '<worksheet><sheetData><row><c t="str"><v>id</v></c></row>' +
      '<row><c t="s"><v>0</v></c></row>'.repeat(130) +
      '</sheetData></worksheet>',
  )
  assert.throws(() => xlsx(zipSync(files)), /文本过长/)
  files['xl/workbook.xml'] = strToU8('<!DOCTYPE workbook [<!ENTITY XX "bad">]><workbook>&XX;</workbook>')
  assert.throws(() => xlsx(zipSync(files)), /文档类型/)
  assert.throws(() => xlsx(Buffer.from('oops')), /XLSX/)
  assert.throws(() => xlsx(Buffer.alloc(12 * 1024 ** 2 + 1)), /12 MiB/)
  assert.equal(csv('gene\n' + 'A\n'.repeat(10000)).rows.length, 10000)
  assert.throws(() => csv('gene\n' + 'A\n'.repeat(10001)), /10000/)
  assert.throws(() => writeWorkbook([{ name: 'bad/name', rows: [['gene']] }]), /名称/)
  assert.throws(() => writeWorkbook([{ name: 'A', rows: [['gene'], ['A'.repeat(32768)]] }]), /32767/)
})
