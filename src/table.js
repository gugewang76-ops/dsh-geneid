import { SaxesParser } from 'saxes'
import { unzipSync, zipSync, strToU8 } from 'fflate'

const MiB = 1024 * 1024
const maxRows = 10000
const maxColumns = 256
const maxCell = 32767
const fail = (message) => {
  throw Error('GeneID · ' + message)
}
const key = (name) =>
  name
    .trim()
    .toLowerCase()
    .replace(/[\s._-]/g, '')
const geneNames = new Set(
  [
    'id',
    'input',
    'query',
    'identifier',
    'gene',
    'genes',
    'geneid',
    'genename',
    'genesymbol',
    'symbol',
    'approved symbol',
    'official symbol',
    'gene symbol/id',
    'gene identifier',
    'input id',
    'alias',
    'ensembl',
    'ensembl id',
    'ensembl gene id',
    'entrez',
    'entrez id',
    'entrez gene id',
    'ncbi gene id',
    'uniprot',
    'uniprot id',
    'uniprot accession',
    'uniprotkb',
    'hgnc',
    'hgnc id',
    'mgi',
    'mgi id',
    'ncbi gene',
    'ncbi geneid',
    'ncbi id',
    'entrezgene',
    'ensembl gene',
    'entrez编号',
    'uniprot登录号',
    'hgnc编号',
    'mgi编号',
    '基因',
    '基因名',
    '基因名称',
    '基因符号',
    '基因编号',
    '基因id',
    '基因标识符',
    '基因标识',
    '别名',
    '输入',
    '输入id',
    '原始id',
    '原始输入',
    '标识符',
    '编号',
    '目标基因',
    '目标',
    '待查基因',
    '查询值',
  ].map(key),
)
const speciesNames = new Set(
  [
    'species',
    'organism',
    'taxon',
    'taxid',
    'taxon id',
    'taxonomy id',
    'ncbi taxon id',
    'ncbi tax id',
    '物种',
    '物种名',
    '物种名称',
    '物种id',
    '来源物种',
    '物种编号',
  ].map(key),
)

const strictColumns = new Map(
  Object.entries({
    HGNC: ['hgnc', 'hgnc id', 'hgnc编号'],
    MGI: ['mgi', 'mgi id', 'mgi编号'],
    uniprot: ['uniprot', 'uniprot id', 'uniprot accession', 'uniprotkb', 'uniprot登录号'],
    ensembl: ['ensembl', 'ensembl id', 'ensembl gene', 'ensembl gene id'],
    entrez: [
      'entrez',
      'entrez id',
      'entrez gene',
      'entrez gene id',
      'entrez编号',
      'ncbi gene id',
      'ncbi gene',
      'ncbi id',
    ],
  }).flatMap(([kind, headers]) => headers.map((s) => [key(s), kind])),
)
export const columnKindFor = (value) => strictColumns.get(key(value)) || 'auto'

function select(headers, requested, names, label, optional = false) {
  const indices = []
  headers.forEach((value, i) => {
    if (requested ? value.trim() === requested.trim() : names.has(key(value))) indices.push(i)
  })
  if (indices.length > 1) fail(label + '匹配多列，请指定唯一的表头名称或修改重复表头。')
  if (!indices.length && (requested || !optional))
    fail('未找到' + label + '，请在第一行保留表头，指定列名或使用 gene 和 species。')
  return indices[0]
}

const dateText =
  /^(?:(?:\d{4}[-/.年])?\d{1,2}[-/.月]\d{1,2}(?:日|[-/.]\d{2,4})?|(?:\d{1,2}[-/ ])?(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)(?:[-/ ]\d{1,4}){0,2})(?:[ t]\d{1,2}:\d{2}.*)?$/i
export function issueOf(value) {
  const t = value.trim()
  if (/^[=+@]|^-\d+\s*[+*/]/.test(t)) return 'formula'
  if (/\d/.test(t) && dateText.test(t)) return 'date'
  if (/^#(?:N\/A|REF!|DIV\/0!|NAME\?|VALUE!|NUM!|NULL!)$/i.test(t)) return 'error'
  return ''
}

function parseDelimited(text, separator, accept) {
  let cells = [],
    field = '',
    quoted = false,
    closed = false,
    row = 1
  function finishCell() {
    if (cells.length === maxColumns || field.length > maxCell)
      fail('列数超过 256 或单元格超过 32767 个字符。')
    cells.push({ value: field })
    field = ''
    closed = false
  }
  function finishRow() {
    finishCell()
    accept(row++, cells)
    cells = []
  }
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (text[i + 1] === '"') {
        field += '"'
        i++
      } else {
        quoted = false
        closed = true
      }
    } else if (c === separator) finishCell()
    else if (c === '\r' || c === '\n') {
      if (c === '\r' && text[i + 1] === '\n') i++
      finishRow()
    } else if (closed || (c === '"' && field.length)) fail('第 ' + row + ' 行的双引号位置有误。')
    else if (c === '"') quoted = true
    else field += c
    if (field.length > maxCell) fail('单元格超过 32767 个字符。')
  }
  if (quoted) fail('文本表格含未闭合的引号。')
  if (field || closed || cells.length) finishRow()
}

function utf8(bytes) {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    fail('无法解码，请另存为 UTF-8 或标准 XLSX。')
  }
}

function parseXml(bytes, open, close, chars) {
  if (!bytes) fail('XLSX 缺少必要的工作簿或工作表。')
  const parser = new SaxesParser()
  let depth = 0
  const local = (name) => name.slice(name.indexOf(':') + 1)
  parser.on('doctype', () => fail('XLSX 不允许 XML 文档类型声明。'))
  parser.on('error', () => fail('XLSX 内部 XML 格式错误。'))
  parser.on('opentag', ({ name, attributes }) => {
    if (++depth > 64) fail('XLSX 内部 XML 嵌套过深。')
    open(local(name), attributes)
  })
  parser.on('closetag', ({ name }) => {
    depth--
    close?.(local(name))
  })
  if (chars) {
    parser.on('text', chars)
    parser.on('cdata', chars)
  }
  parser.write(utf8(bytes)).close()
}

// Do not expand embedded objects, links, pictures, or arbitrary ZIP paths.
function workbookParts(buffer) {
  let total = 0,
    count = 0
  const seen = new Set()
  try {
    return unzipSync(buffer, {
      filter({ name, size, originalSize, compression }) {
        if (++count > 2048) fail('XLSX 压缩包条目过多。')
        if (
          !/^xl\/(?:workbook\.xml|_rels\/workbook\.xml\.rels|styles\.xml|sharedStrings\.xml|worksheets\/[\w.-]+\.xml)$/.test(
            name,
          )
        )
          return false
        total += originalSize
        if (
          total > 48 * MiB ||
          size > buffer.length ||
          (!compression && size !== originalSize) ||
          seen.has(name)
        )
          fail('XLSX 内部文件超过 48 MiB、大小异常或有重名文件。')
        seen.add(name)
        return true
      },
    })
  } catch (e) {
    if (e.message.startsWith('GeneID')) throw e
    fail('无法打开 XLSX，请使用未加密的有效 .xlsx 文件。')
  }
}

const unescapeCell = (s) => s.replace(/_x([\da-f]{4})_/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))

function sharedStrings(bytes) {
  const strings = []
  if (!bytes) return strings
  let value = '',
    text = false,
    phonetic = false
  parseXml(
    bytes,
    (name) => {
      if (name === 'si') value = ''
      if (name === 'rPh') phonetic = true
      if (name === 't' && !phonetic) text = true
    },
    (name) => {
      if (name === 'si') {
        if (strings.length >= 500000 || value.length > maxCell) fail('XLSX 共享字符串超限。')
        strings.push(unescapeCell(value))
      }
      if (name === 'rPh') phonetic = false
      if (name === 't') text = false
    },
    (s) => {
      if (text) value += s
    },
  )
  return strings
}

function dateStyles(bytes) {
  const formats = new Map(),
    date = []
  if (!bytes) return date
  let cellXfs = false
  parseXml(
    bytes,
    (name, a) => {
      if (name === 'numFmt') {
        if (a.formatCode?.length > 1024) fail('XLSX 单元格格式过长。')
        const fmt = (a.formatCode || '').replace(/"[^"]*"|\\.|\[[^\]]*\]/g, '')
        formats.set(+a.numFmtId, /[ymdhs]/i.test(fmt) || /\[[hms]+\]/i.test(a.formatCode || ''))
      }
      if (name === 'cellXfs') cellXfs = true
      if (cellXfs && name === 'xf') {
        const n = +a.numFmtId
        date.push(
          formats.get(n) ??
            ((n >= 14 && n <= 22) || (n >= 27 && n <= 36) || (n >= 45 && n <= 47) || (n >= 50 && n <= 58)),
        )
      }
    },
    (name) => {
      if (name === 'cellXfs') cellXfs = false
    },
  )
  return date
}

function parseWorkbook(buffer, requested, accept, onSheets) {
  const parts = workbookParts(buffer)
  const sheets = [],
    paths = new Map()
  parseXml(parts['xl/workbook.xml'], (name, a) => {
    if (name === 'sheet')
      sheets.push({
        name: a.name,
        hidden: ['hidden', 'veryHidden'].includes(a.state),
        rel: a['r:id'] ?? a[Object.keys(a).find((k) => k.endsWith(':id'))],
      })
  })
  const visible = sheets.filter((s) => !s.hidden)
  if (
    !visible.length ||
    visible.some((s) => !s.name || s.name.length > 31) ||
    new Set(visible.map((s) => s.name.toLowerCase())).size !== visible.length
  )
    fail('需要名称有效且唯一的可见工作表。')
  const sheet = requested ? visible.find((s) => s.name === requested) : visible[0]
  onSheets?.(
    visible.map((s) => s.name),
    sheets.length - visible.length,
    sheet?.name,
  )
  if (!sheet) fail('未找到所选工作表，请核对表名。')
  parseXml(parts['xl/_rels/workbook.xml.rels'], (name, a) => {
    if (
      name === 'Relationship' &&
      a.TargetMode !== 'External' &&
      a.Target &&
      a.Type?.endsWith('/worksheet')
    ) {
      if (paths.has(a.Id)) fail('工作表引用重复。')
      paths.set(a.Id, a.Target.startsWith('/') ? a.Target.slice(1) : 'xl/' + a.Target.replace(/^\.\//, ''))
    }
  })
  if (!/^xl\/worksheets\/[\w.-]+\.xml$/.test(paths.get(sheet.rel))) fail('所选页面不是可读取的工作表。')
  const strings = sharedStrings(parts['xl/sharedStrings.xml']),
    dates = dateStyles(parts['xl/styles.xml'])
  let n = 0,
    row,
    index,
    cell,
    accumulating,
    phonetic = false
  parseXml(
    parts[paths.get(sheet.rel)],
    (name, a) => {
      if (name === 'row') {
        const next = a.r === undefined ? n + 1 : +a.r
        if (!Number.isInteger(next) || next <= n || row) fail('工作表行号重复或无效。')
        n = next
        row = []
      } else if (name === 'c' && row) {
        index = row.length
        if (a.r) {
          const ref = /^([A-Z]{1,3})(\d+)$/.exec(a.r)
          if (!ref || +ref[2] !== n) fail('单元格地址无效。')
          index = 0
          for (const c of ref[1]) index = index * 26 + c.charCodeAt(0) - 64
          index--
        }
        if (index >= maxColumns || row[index]) fail('工作表列数超过 256 或存在重复单元格。')
        cell = { type: a.t || 'n', style: +a.s || 0, value: '' }
      } else if (cell) {
        if (name === 'rPh') phonetic = true
        if (name === 'f') {
          cell.formula = ''
          accumulating = 'formula'
        }
        if (name === 'v' || (name === 't' && !phonetic)) accumulating = 'value'
      }
    },
    (name) => {
      if (name === 'row' && row) {
        accept(n, row)
        row = null
      }
      if (name === 'rPh') phonetic = false
      if (['t', 'v', 'f'].includes(name)) accumulating = undefined
      if (name !== 'c' || !cell) return
      let { value, type, style, formula } = cell,
        issue = ''
      if (formula !== undefined) {
        issue = 'formula'
        value = '=' + formula
      } else if (type === 's') {
        if (!/^\d+$/.test(value) || strings[+value] === undefined) fail('共享字符串索引无效。')
        value = strings[+value]
      } else if (type === 'inlineStr' || type === 'str') value = unescapeCell(value)
      else if (!['n', 'd'].includes(type)) issue = 'error'
      else if (value && (type === 'd' || dates[style])) issue = 'date'
      else if (value && style !== 0 && dates[style] === undefined) issue = 'error'
      if (value.length > maxCell) fail('单元格超过 32767 个字符。')
      row[index] = { value, issue }
      cell = undefined
    },
    (s) => {
      if (accumulating && cell) cell[accumulating] += s
    },
  )
  return sheet.name
}

function parseTable(
  buffer,
  { format, sheet, idColumn, speciesColumn, namespace, headerless = false } = {},
  preview = false,
) {
  if (headerless && !['tsv', 'csv'].includes(format)) fail('无表头模式仅用于粘贴的文本表格。')
  const firstRow = headerless ? 1 : 2
  if (!(buffer instanceof Uint8Array) || !buffer.length || buffer.length > 12 * MiB)
    fail('请选择 12 MiB 以内的非空表格。')
  for (const opt of [idColumn, speciesColumn, sheet])
    if (opt != null && typeof opt !== 'string') fail('工作表与列名须使用文本。')
  const rows = [],
    stop = Symbol('header read')
  let visibleSheets = [],
    hiddenSheets = 0
  let headers,
    idIndex,
    speciesIndex,
    sheetName = '',
    selectedChars = 0
  function accept(n, cells) {
    if (n > maxRows + firstRow - 1) fail('每次最多处理 10000 行数据，请拆分表格。')
    if (!headers) {
      if (headerless) {
        if (n !== 1 || !cells.some((c) => c?.value?.trim() || c?.issue)) fail('请将首条数据放在第一行。')
        headers = Array.from(cells, (_, i) => '第 ' + (i + 1) + ' 列')
      } else {
        if (n !== 1 || cells.some((c) => c.issue || /^[=+@]/.test(c.value.trim())))
          fail('第一行需为纯文本表头。')
        headers = Array.from(cells, (c) => c?.value ?? '')
      }
      if (preview) throw stop
      idIndex = select(headers, idColumn, geneNames, '基因列')
      speciesIndex = select(headers, speciesColumn, speciesNames, '物种列', true)
      if (idIndex === speciesIndex) fail('基因列与物种列不能相同。')
      if (!headerless) return
    }
    if (!cells.some((c) => c.value || c.issue)) return
    if (cells.length > headers.length && cells.slice(headers.length).some((c) => c.value || c.issue))
      fail(
        '第 ' +
          n +
          (headerless
            ? ' 行存在超出首行的非空列，请核对制表符和字段数。'
            : ' 行存在超出表头的非空列，请检查分隔符或为每列补齐表头。'),
      )
    while (rows.length < n - firstRow)
      rows.push({ row: rows.length + firstRow, id: '', species: '', issue: '' })
    const gene = cells[idIndex],
      source = cells[speciesIndex]
    const id = gene?.value ?? '',
      species = source?.value ?? ''
    // Repeated references to a single shared string must not inflate the report without bound.
    selectedChars += id.length + species.length
    if (selectedChars > 4 * MiB) fail('基因和物种两列的文本过长，请拆分表格。')
    const asAlias = ['alias', 'previous'].includes(namespace) && issueOf(id) === 'date'
    rows.push({
      row: n,
      id,
      species,
      issue: gene?.issue || source?.issue || issueOf(species) || (asAlias ? '' : issueOf(id)),
    })
  }
  try {
    if (format === 'xlsx')
      sheetName = parseWorkbook(buffer, sheet, accept, (names, count, name) => {
        visibleSheets = names
        hiddenSheets = count
        sheetName = name
      })
    else if (format === 'csv' || format === 'tsv') {
      if (sheet) fail('仅 XLSX 可指定工作表。')
      parseDelimited(utf8(buffer), format === 'csv' ? ',' : '\t', accept)
    } else fail('仅支持 csv、tsv 和 xlsx 格式。')
  } catch (e) {
    if (e !== stop) throw e
  }
  if (!headers || (!preview && !rows.length)) fail('表格缺少表头或数据行。')
  if (preview) {
    const matches = (names) => headers.filter((h) => h.length <= 80 && names.has(key(h)))
    const ids = matches(geneNames),
      species = matches(speciesNames)
    return {
      format,
      sheet: sheetName,
      ...(preview === 'local' ? { headers: headers.map((h) => (h.length <= 160 ? h : '')) } : {}),
      visibleSheets: preview === 'local' ? visibleSheets : visibleSheets.slice(0, 40),
      visibleSheetCount: visibleSheets.length,
      hiddenSheets,
      columnCount: headers.length,
      idColumns: ids.slice(0, 25).map((header) => ({ header, kind: columnKindFor(header) })),
      speciesColumns: species.slice(0, 25),
      canAutoSelect: ids.length === 1 && species.length <= 1,
      truncated:
        (preview !== 'local' && visibleSheets.length > 40) ||
        ids.length > 25 ||
        species.length > 25 ||
        (preview === 'local' && headers.some((h) => h.length > 160)),
    }
  }
  return {
    sheet: sheetName,
    headers,
    rows,
    idColumn: headers[idIndex],
    speciesColumn: headers[speciesIndex] || '',
    columnKind: columnKindFor(headers[idIndex]),
  }
}
export function readTable(buffer, options) {
  return parseTable(buffer, options)
}
export function inspectTable(buffer, options, local = false) {
  return parseTable(buffer, options, local ? 'local' : true)
}

const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.'
const xml = (body) => strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + body)
const attr = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const relationships = (entries) =>
  xml(
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      entries
        .map(
          ([kind, target], i) =>
            '<Relationship Id="rId' + (i + 1) + '" Type="' + rel + '/' + kind + '" Target="' + target + '"/>',
        )
        .join('') +
      '</Relationships>',
  )
const styleXml =
  '<styleSheet xmlns="' +
  main +
  '">' +
  '<fonts count="3">' +
  ['FF17375E', 'FFFFFFFF', 'FF244D92']
    .map(
      (color, i) =>
        '<font>' +
        (i ? '<b/>' : '') +
        '<sz val="11"/><color rgb="' +
        color +
        '"/><name val="Microsoft YaHei"/></font>',
    )
    .join('') +
  '</fonts>' +
  '<fills count="7"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
  ['FF2967C6', 'FFF2F7FF', 'FFDAEBFF', 'FFFFEBC9', 'FFFFDEDF']
    .map(
      (c) =>
        '<fill><patternFill patternType="solid"><fgColor rgb="' +
        c +
        '"/><bgColor indexed="64"/></patternFill></fill>',
    )
    .join('') +
  '</fills>' +
  '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
  '<cellXfs count="7">' +
  [0, 2, 3, 4, 5, 6, 0]
    .map(
      (fill, i) =>
        '<xf numFmtId="' +
        (i === 6 ? 49 : 0) +
        '" fontId="' +
        (i === 1 ? 1 : i >= 3 && i <= 5 ? 2 : 0) +
        '" fillId="' +
        fill +
        '" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1">' +
        '<alignment vertical="center" wrapText="1"/></xf>',
    )
    .join('') +
  '</cellXfs>' +
  '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'

function column(index) {
  let text = ''
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26))
    text = String.fromCharCode(65 + ((n - 1) % 26)) + text
  return text
}

function renderSheet(rows, options = {}) {
  const count = rows[0]?.length
  if (!count || count > 16384 || rows.length > 1048576) fail('工作表缺少表头或超出 Excel 行列限制。')
  const range = 'A1:' + column(count - 1) + rows.length
  const widths = Array.from({ length: count }, (_, i) => options.widths?.[i] || 13),
    data = []
  const statusColumns = rows[0].map((h) => ['状态', '源匹配状态', '需复核项', '同源情况'].includes(h))
  for (const [r, row] of rows.entries()) {
    if (row.length > count) fail('输出列数超过表头列数。')
    let line = '<row r="' + (r + 1) + '"' + (r === 0 ? ' ht="28" customHeight="1"' : '') + '>'
    for (let i = 0; i < count; i++) {
      const value = row[i] ?? '',
        s = String(value)
      if (s.length > maxCell) fail('单元格超过 32767 个字符，请拆分后导出。')
      if (r < 500)
        widths[i] = Math.max(widths[i], Math.min(68, s.replace(/[^\x00-\x7f]/g, 'xx').length + (r ? 3 : 6)))
      let style = r ? (r % 2 ? 0 : 2) : 1
      if (r && statusColumns[i] && s) {
        if (s === '唯一匹配') style = 3
        else if (
          ['多个候选', '曾用名或别名', '同源一对多', '一对多', '未收录', '输入格式待核', '未匹配'].includes(s)
        )
          style = 4
        else if (s !== '单个候选') style = 5
      }
      line += '<c r="' + column(i) + (r + 1) + '" s="' + style + '"'
      if (Number.isFinite(value)) line += '><v>' + value + '</v></c>'
      else {
        // All incoming strings, including =, @, +, - and URLs, stay literal text.
        const literal = s
          .replace(/_x([\da-f]{4})_/gi, '_x005F_x$1_')
          .replace(
            /[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,
            (c) => '_x' + c.charCodeAt(0).toString(16).padStart(4, '0') + '_',
          )
        line +=
          ' t="inlineStr"><is><t xml:space="preserve">' +
          attr(literal).replaceAll('\r', '&#13;') +
          '</t></is></c>'
      }
    }
    data.push(line + '</row>')
  }
  return xml(
    '<worksheet xmlns="' +
      main +
      '"><dimension ref="' +
      range +
      '"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>' +
      '</sheetView></sheetViews><sheetFormatPr defaultRowHeight="25"/><cols>' +
      widths
        .map(
          (w, i) =>
            '<col min="' +
            (i + 1) +
            '" max="' +
            (i + 1) +
            '" width="' +
            w +
            '" customWidth="1"' +
            (options.textColumns?.includes(i) ? ' style="6"' : '') +
            '/>',
        )
        .join('') +
      '</cols><sheetData>' +
      data.join('') +
      '</sheetData><autoFilter ref="' +
      range +
      '"/>' +
      (options.speciesDropDown
        ? '<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" errorTitle="请核对物种" error="请从下拉列表中选择或留空" sqref="B2:B10001"><formula1>"人,小鼠,human,mouse,9606,10090"</formula1></dataValidation></dataValidations>'
        : '') +
      '</worksheet>',
  )
}

export function writeWorkbook(sheets) {
  if (!sheets.length) fail('缺少输出工作表。')
  const files = {
    '_rels/.rels': relationships([['officeDocument', 'xl/workbook.xml']]),
    'xl/styles.xml': xml(styleXml),
  }
  const names = new Set(),
    tags = [],
    links = [],
    types = []
  for (const [index, { name, rows }] of sheets.entries()) {
    if (!name || name.length > 31 || /[:\\/?*[\]\x00-\x1f]|^'|'$/.test(name) || names.has(name.toLowerCase()))
      fail('工作表名称重复或无效。')
    names.add(name.toLowerCase())
    const id = index + 1,
      target = 'worksheets/sheet' + id + '.xml'
    tags.push('<sheet name="' + attr(name) + '" sheetId="' + id + '" r:id="rId' + id + '"/>')
    links.push(['worksheet', target])
    types.push('<Override PartName="/xl/' + target + '" ContentType="' + mime + 'worksheet+xml"/>')
    files['xl/' + target] = renderSheet(rows, sheets[index])
  }
  files['xl/workbook.xml'] = xml(
    '<workbook xmlns="' +
      main +
      '" xmlns:r="' +
      rel +
      '"><bookViews><workbookView/></bookViews><sheets>' +
      tags.join('') +
      '</sheets></workbook>',
  )
  files['xl/_rels/workbook.xml.rels'] = relationships([...links, ['styles', 'styles.xml']])
  files['[Content_Types].xml'] = xml(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="' +
      mime +
      'sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="' +
      mime +
      'styles+xml"/>' +
      types.join('') +
      '</Types>',
  )
  // ZIP entries use local DOS time. A constant local date makes identical reports reproducible across time zones.
  const packed = zipSync(files, { level: 4, mtime: new Date(2000, 0, 1) })
  return typeof Buffer === 'undefined'
    ? packed
    : Buffer.from(packed.buffer, packed.byteOffset, packed.byteLength)
}
