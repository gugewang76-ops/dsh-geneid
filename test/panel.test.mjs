import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createEngine, sum } from '../src/core.js'
import { readTable, writeWorkbook } from '../src/table.js'
import { pasteRows, analyze, inspect } from '../src/jobs.js'
import { report, template } from '../src/report.js'
import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate'
import {
  collectIDs,
  distribution,
  matchSearch,
  matches,
  linkKey,
  percentage,
  prepareMap,
} from '../src/visual-data.js'
const root = new URL('../', import.meta.url)
const db = createEngine(new URL('data/', root))
const sample = 'TP53\nABC1\nINS\nMARCH1\n1-Mar\nP04637\nTEST_X001'
const value = async (text = sample) =>
  await analyze(db, { name: '粘贴的编号列表', text }, { namespace: 'auto', species: 'human' }, sum(text))
const result = await value()
const { rows, summary } = result.data
const fmt = { format: 'xlsx' }
const marker = 'NEVER_SEND_THIS'
const book = writeWorkbook([
  {
    name: '仅内部',
    rows: [
      ['基因', '物种', '备注'],
      ['INS', '人', marker],
    ],
  },
  {
    name: '公共',
    rows: [
      ['基因', '物种', '研究笔记'],
      ['TP53', '人', marker],
      ['P02340', '小鼠', marker],
    ],
  },
  {
    name: '自选',
    rows: [
      ['ID', 'HGNC', 'Tax ID'],
      ['TP53', '11998', '9606'],
    ],
  },
])
function hide(bytes) {
  const p = unzipSync(bytes),
    k = 'xl/workbook.xml'
  p[k] = strToU8(strFromU8(p[k]).replace('<sheet name="仅内部"', '<sheet state="veryHidden" name="仅内部"'))
  return zipSync(p)
}

test('示例的图例、横条和筛选行一致，歧义不得进入唯一匹配分母', () => {
  const { status, homology } = distribution(summary)
  assert.deepEqual(
    status.map((p) => p.count),
    [4, 1, 1, 1],
  )
  assert.deepEqual(
    homology.map((p) => p.count),
    [3, 1, 0],
  )
  assert.deepEqual(
    homology.map((p) => p.label),
    ['75%', '25%', '0%'],
  )
  for (const p of [...status, ...homology])
    assert.equal(rows.filter((r) => matches(r, p.key)).length, p.count)
  assert.equal(rows.filter((r) => matches(r, 'repeated')).length, 1)
  assert.equal(rows.filter((r) => matches(r, 'duplicate')).length, 0)
  assert.equal(linkKey(rows[1]), null)
  assert.equal(linkKey(rows[2]), 'multi')
})

test('无唯一项、极小比例和零值的分母可解释', async () => {
  const { data } = await value('ABC1\n1-Mar\nZZZX')
  const { status, homology } = distribution(data.summary)
  assert(status.every((p) => Number.isFinite(p.ratio)))
  assert(homology.every((p) => p.ratio === 0 && p.label === '—'))
  assert.equal(percentage(1, 10000), '<0.1%')
  assert.equal(percentage(9999, 10000), '>99.9%')
  assert.equal(percentage(1, 1), '100%')
  assert.equal(percentage(0, 1), '0%')
})

test('跨物种编号查询、筛选、歧义及一对多图中节点完整', () => {
  for (const q of ['Trp53', 'MGI:98834', 'ENSMUSG00000059552', 'P02340', '22059', ' tp53 '])
    assert(matchSearch(rows[0], q), q)
  assert(!matchSearch(rows[0], 'NOT_A_GENE_XX'))
  const a = prepareMap(rows[1]),
    b = prepareMap(rows[2])
  assert.equal(a.branches.length, 2)
  assert.deepEqual(a.branches.map((t) => t.gene.symbol).sort(), ['ABCA1', 'HEATR6'])
  assert.equal(b.branches.length, 1)
  assert.equal(b.links, 2)
  assert.equal(b.center, 0.5)
  assert.deepEqual(b.branches[0].targets.map((t) => t.gene.symbol).sort(), ['Ins1', 'Ins2'])
  assert.equal(prepareMap(rows[4]).links, 0)
})

test('复制始终只采纳唯一源，不包含多义候选或目标。缺号、重复、顺序和空结果可核对', () => {
  assert.deepEqual(collectIDs(rows), {
    ids: ['TP53', 'INS', 'MARCHF1'],
    accepted: 4,
    excluded: 3,
    missing: 0,
    duplicates: 1,
  })
  assert.deepEqual(collectIDs(rows, 'accession', false).ids, [
    'HGNC:11998',
    'HGNC:6081',
    'HGNC:26077',
    'HGNC:11998',
  ])
  assert.deepEqual(
    collectIDs(
      rows.filter((r) => matches(r, 'multi')),
      'entrez',
    ).ids,
    ['3630'],
  )
  const partial = [
    { status: 'unique', candidates: [{ uniprot: [] }] },
    { status: 'unique', candidates: [{ uniprot: ['A', 'B', 'B'] }] },
  ]
  assert.deepEqual(collectIDs(partial, 'uniprot'), {
    ids: ['A', 'B'],
    accepted: 1,
    excluded: 0,
    missing: 1,
    duplicates: 1,
  })
  assert.deepEqual(collectIDs([]).ids, [])
  assert.throws(() => collectIDs(rows, 'unknown'))
})

test('粘贴行保留行号、空行、行内空格，超过上限时中止', () => {
  assert.deepEqual(
    pasteRows(' TP53 \r\n\r\nINS\n\n').map((x) => x.id),
    [' TP53 ', '', 'INS'],
  )
  assert.equal(pasteRows('INS\n'.repeat(10000)).at(-1).row, 10000)
  assert.throws(() => pasteRows('A\n'.repeat(10001)), /10000/)
  assert.throws(() => pasteRows(' '.repeat(500)), /编号/)
  assert.throws(() => pasteRows('a'.repeat(32768)), /过长/)
})

test('检查工作表时隐藏表跳过，聊天工具只返回可识别的列标签', () => {
  const bytes = hide(book)
  const info = inspect(bytes, fmt)
  assert.deepEqual(info.visibleSheets, ['公共', '自选'])
  assert.equal(info.sheet, '公共')
  assert.equal(info.hiddenSheets, 1)
  assert.equal(info.canAutoSelect, true)
  assert.equal(info.columnCount, 3)
  assert(!/NEVER_SEND_THIS|研究笔记|TP53|P02340|仅内部/.test(JSON.stringify(info)))
  assert.equal(readTable(bytes, fmt).rows[1].id, 'P02340')
  assert.deepEqual(inspect(bytes, fmt, true).headers, ['基因', '物种', '研究笔记'])
  assert.throws(() => inspect(bytes, { ...fmt, sheet: '仅内部' }), /工作表/)
  const other = inspect(bytes, { ...fmt, sheet: '自选' })
  assert.equal(other.canAutoSelect, false)
  assert.deepEqual(
    other.idColumns.map((x) => x.kind),
    ['auto', 'HGNC'],
  )
  assert.deepEqual(other.speciesColumns, ['Tax ID'])
  assert.equal(readTable(bytes, { ...fmt, sheet: '自选', idColumn: 'HGNC' }).columnKind, 'HGNC')
  assert.throws(() => readTable(bytes, { ...fmt, sheet: '自选' }), /多列/)
})

test('对话 CSV 预检不返回正文或未识别表头，重复标题无静默选择', () => {
  const bytes = strToU8('Symbol,Symbol,Species,private note\nINS,TP53,mouse,NEVER_SEND_THIS')
  const info = inspect(bytes, { format: 'csv' })
  assert.equal(info.canAutoSelect, false)
  assert(!/NEVER_SEND_THIS|private note|TP53|mouse/.test(JSON.stringify(info)))
  assert.throws(() => readTable(bytes, { format: 'csv', idColumn: 'Symbol' }), /重复/)
})

test('空白模板只在示例页含数据，输入列文本与下拉项正确，可回读七条示例', async () => {
  const bytes = template(),
    meta = inspect(bytes, fmt)
  assert.equal(meta.sheet, '输入')
  assert.deepEqual(meta.visibleSheets, ['输入', '填写说明', '示例'])
  assert.throws(() => readTable(bytes, fmt), /数据行/)
  const xml = strFromU8(unzipSync(bytes)['xl/worksheets/sheet1.xml'])
  assert.match(xml, /B2:B10001/)
  assert.match(xml, /9606,10090/)
  assert(!xml.includes('TP53'))
  const test = await analyze(db, { name: 'Template.xlsx', bytes }, { ...fmt, sheet: '示例' }, sum(bytes))
  assert.equal(test.data.summary.total, 7)
  assert.equal(test.data.summary.multiHomology, 1)
  assert.equal(test.data.summary.ambiguous, 1)
  assert.equal(test.data.summary.blocked, 1)
  assert.equal(test.data.summary.unique, 5)
})

test('同一结果可逐字节复现，未选列不写入 Excel，公式样式输入只保存文本', async () => {
  const bytes = hide(book),
    x = await analyze(db, { name: 'example.xlsx', bytes }, fmt, sum(bytes))
  const a = report(x.data, db.meta, x.info)
  assert.deepEqual(a, report(x.data, db.meta, x.info))
  const zip = unzipSync(a)
  assert.equal(Object.keys(zip).filter((k) => k.startsWith('xl/worksheets/')).length, 7)
  for (const f of Object.values(zip)) assert(!/NEVER_SEND_THIS|研究笔记|<f[ >]/.test(strFromU8(f)))
  const risk = await value('=3+4\nTEST_X1\n1-Mar')
  const xml = strFromU8(unzipSync(report(risk.data, db.meta, risk.info))['xl/worksheets/sheet1.xml'])
  assert(xml.includes('=3+4') && !xml.includes('<f>'))
  assert(!xml.includes('undefined'))
})

test('单文件版不需要网络，插件清单可加载独立资源且版本一致', () => {
  const read = (f) => readFileSync(new URL(f, root), 'utf8')
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.name, 'dsh-geneid')
  assert.equal(pkg.dsh.bundle.patch, './cordis.patch.yml')
  for (const f of [
    'index.js',
    'lib/engine.js',
    'lib/client.js',
    'lib/client.identities.js',
    'assets/icon.png',
    'skills/geneid/SKILL.md',
  ])
    assert(readFileSync(new URL(f, root)).length > 100)
  for (const n of ['lookup', 'batch', 'inspect', 'template'])
    assert(read('skills/geneid/SKILL.md').includes('geneid_' + n))
  const packed = read('lib/client.identities.js').match(/data:"([A-Za-z0-9+/=]+)"/)[1]
  assert.equal(sum(Buffer.from(packed, 'base64')), db.meta.sha256)
  const html = read('build/GeneID.html')
  assert(html.includes(packed))
  assert(html.includes("connect-src 'none'") && html.includes('worker-src blob:'))
  assert(!/<script\s+[^>]*src=/i.test(html))
  assert(html.includes('GeneID ' + pkg.version))
  assert(!read('lib/client.js').includes(packed.slice(0, 512)))
})
