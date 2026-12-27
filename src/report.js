import { labels, speciesNames, basis } from './engine.js'
import { writeWorkbook } from './table.js'
const hints = {
  namespace: '检查编号前缀、列标题和指定的检索类型。请勿把基因符号作为蛋白登录号',
  multiple: '请拆成每行一个标识符，并核对物种列',
  number: '疑似数字格式转换，请以文本形式重新导入原始数据',
  empty: '请补充原始编号',
  ambiguous: '见候选明细，用物种或权威编号核对',
  unmatched: '检查物种、拼写或编号类型。快照未收录也可能未命中',
  date: '请回到原始文件核对日期格式，未猜测基因名',
  formula: '请核对原始内容，需粘贴为值',
  error: '请检查错误值或布尔值',
  species: '仅支持人和小鼠，请补充准确物种',
  conflict: '请核对行内物种、指定物种和原始编号',
  invalid: '请每格填一个标识符',
}
const symbols = (xs) => xs.map((c) => c.symbol).join(' | ')
const ids = (c) => [c.entrez.join(' | '), c.ensembl.join(' | '), c.uniprot.join(' | ')]
const via = (c) => c.evidence.map((e) => basis[e.via] + ' · ' + e.value).join(' / ')
const ancestry = (c) => (c.homologs.length > 1 ? '一对多' : c.homologs.length === 1 ? '单个候选' : '未收录')
export function report(result, meta, info) {
  const audit = [
    [
      '原行号',
      '原始输入',
      '原物种',
      '使用物种',
      '状态',
      '标准符号',
      '权威编号',
      'NCBI Gene ID',
      'Ensembl Gene ID',
      'UniProt',
      '匹配依据',
      '候选数',
      '同源候选符号',
      '同源情况',
      '重复输入首行',
      '同基因首行',
      '备注',
      '快照',
    ],
  ]
  const candidates = [
    [
      '原行号',
      '原始输入',
      '范围',
      '物种',
      '候选符号',
      '权威编号',
      '匹配依据',
      'NCBI Gene ID',
      'Ensembl Gene ID',
      'UniProt',
      '名称',
      '类型',
      '同源候选数',
      '来源详情',
    ],
  ]
  const homologs = [
    [
      '原行号',
      '原始输入',
      '源匹配状态',
      '源符号',
      '源权威编号',
      '对侧物种',
      '同源候选',
      '权威编号',
      'NCBI Gene ID',
      'Ensembl Gene ID',
      'UniProt',
      'MGI 同源组',
      '源到对侧',
      '详情',
    ],
  ]
  const review = [['原行号', '原始输入', '原物种', '需复核项', '相关符号', '建议']]
  const missed = [['原行号', '原始输入', '原物种', '状态', '建议']]
  const duplicates = [['原行号', '原始输入', '原物种', '重复输入首行', '同基因首行', '权威编号', '标准符号']]
  for (const r of result.rows) {
    const lead = [r.row, r.input, r.speciesInput],
      status = labels[r.status],
      valid = r.status === 'unique'
    const gene = valid ? r.candidates[0] : null
    audit.push([
      ...lead,
      speciesNames[r.species] || '待确认',
      status,
      gene?.symbol,
      gene?.accession,
      ...(gene ? ids(gene) : ['', '', '']),
      gene ? via(gene) : '',
      r.candidates.length,
      gene ? symbols(gene.homologs) : '',
      gene ? ancestry(gene) : '',
      r.duplicateOf,
      r.sameGeneAs,
      [...r.notes, hints[r.status]].filter(Boolean).join(' / '),
      meta.snapshot,
    ])
    for (const c of [...r.candidates, ...(r.excluded || [])]) {
      candidates.push([
        r.row,
        r.input,
        r.excluded ? '物种不符，排除' : '范围内',
        speciesNames[c.species],
        c.symbol,
        c.accession,
        via(c),
        ...ids(c),
        c.name,
        c.type,
        c.homologs.length,
        c.url,
      ])
      if (!r.excluded)
        for (const h of c.homologs)
          homologs.push([
            r.row,
            r.input,
            status,
            c.symbol,
            c.accession,
            speciesNames[h.species],
            h.symbol,
            h.accession,
            ...ids(h),
            h.groups.join(' | '),
            ancestry(c),
            h.url,
          ])
    }
    if (gene && r.notes.some((note) => /未验证异构体|未核验条目名|数字形态/.test(note)))
      review.push([...lead, '输入格式待核', gene.symbol, r.notes.join(' / ')])
    if (!valid) review.push([...lead, status, symbols(r.excluded || r.candidates), hints[r.status]])
    if (!valid && !r.candidates.length) missed.push([...lead, status, hints[r.status]])
    if (gene?.homologs.length > 1)
      review.push([...lead, '同源一对多', symbols(gene.homologs), '保留全部关联，请按研究目的复核'])
    if (gene?.evidence.some((e) => ['previous', 'alias'].includes(e.via)))
      review.push([...lead, '曾用名或别名', gene.symbol, '核对来源名称与现行符号'])
    if (r.duplicateOf || r.sameGeneAs)
      duplicates.push([...lead, r.duplicateOf, r.sameGeneAs, gene?.accession, gene?.symbol])
  }
  const s = result.summary
  const sources = [
    ['基因身份证 0.2.1', '本批次', '说明或原始链接', '源文件 SHA-256'],
    [
      info.pastedTable ? '粘贴表格' : '输入文件',
      info.name,
      info.inline
        ? '粘贴的原始输入，摘要按 UTF-8 计算'
        : info.pastedTable
          ? '粘贴的文本表格，换行统一为 LF，摘要按 UTF-8 计算，未读取原始公式和格式'
          : '仅提取基因和物种列，原文件不改写',
      info.hash,
    ],
    [
      '来源工作表',
      info.sheet || '文本表',
      '输入类型 ' +
        (basis[info.namespace] || '混合识别') +
        '，指定物种 ' +
        (speciesNames[info.species] || '未指定'),
    ],
    [
      '编号列',
      info.idColumn || '未提供',
      info.columnKind && info.columnKind !== 'auto'
        ? '按表头限定 ' + (basis[info.columnKind] || info.columnKind)
        : '根据指定类型及编号前缀匹配',
    ],
    [
      '物种列',
      info.speciesColumn || '未指定',
      '行内物种与用户指定相冲突时拦截。未指定物种时不按大小写猜物种',
    ],
    [
      '总行数',
      s.total,
      info.inline
        ? '粘贴列表从第 1 行开始，不含表头'
        : info.headerless
          ? '无表头，粘贴区域第 1 行即为数据。列按位置选取。'
          : '唯一匹配、多个候选、未匹配及拦截之和。行号从表头所在的第 1 行开始',
    ],
    ['唯一匹配', s.unique, '只在唯一时填入标准符号，外部数据库缺号时留空'],
    ['多个候选', s.ambiguous, '按稳定编号保留所有候选，详见候选明细'],
    ['未匹配', s.unmatched, '在指定范围内未找到候选'],
    ['拦截', s.blocked, '日期、公式、错误、空白、物种问题或无效输入'],
    ['重复输入', s.duplicateInputs, '同物种输入忽略首尾空白和大小写，不删行'],
    ['同基因重复', s.repeatedGenes, '唯一命中相同权威编号的后续输入，含重复输入'],
    ['同源一对多', s.multiHomology, '只统计唯一匹配行。按 MGI 同源组双向关联，不能推断功能等价'],
    ['未收录同源', s.noHomology, '只统计唯一匹配行。未收录不等同于不存在'],
    [
      '报告使用',
      '按源行号与原表回连',
      '同源关联来自独立同源组。未匹配不代表基因不存在。复核版本、异构体和日期风险请看逐行备注',
    ],
    [
      '离线快照',
      meta.snapshot,
      '人 ' + meta.human + ' 条，小鼠 ' + meta.mouse + ' 条。索引 SHA-256 见右列',
      meta.sha256,
    ],
    ['人类来源', 'HGNC · CC0', 'https://www.genenames.org/about/license/'],
    [
      '小鼠和同源来源',
      'MGI · The Jackson Laboratory · CC BY 4.0',
      'https://www.informatics.jax.org/mgihome/other/copyright.shtml',
    ],
    ['整理方法', '字段筛选、合并及压缩', 'https://creativecommons.org/licenses/by/4.0/'],
    ...meta.sources.map((t) => [t.file, t.date, t.url, t.sha256]),
  ]
  return writeWorkbook(
    [
      ['逐行结果', audit],
      ['待复核', review],
      ['候选明细', candidates],
      ['人鼠同源', homologs],
      ['未匹配与拦截', missed],
      ['重复记录', duplicates],
      ['统计与来源', sources],
    ].map(([name, rows]) => ({ name, rows })),
  )
}

export function template() {
  return writeWorkbook([
    {
      name: '输入',
      rows: [['基因编号', '物种']],
      widths: [42, 23],
      textColumns: [0, 1],
      speciesDropDown: true,
    },
    {
      name: '填写说明',
      widths: [22, 62],
      rows: [
        ['基因身份证 0.2.1', '如何填写'],
        ['从哪里开始', '请在第一张表「输入」的第二行开始填写，每行一个标识符。不要删除第一行表头。'],
        [
          '编号列',
          '基因符号、别名、旧名或数据库标识均可。混用数字时，请写 HGNC:11998、MGI:98834 或 GeneID:7157。',
        ],
        [
          '文本格式',
          '编号列已设为文本。粘贴时请只粘贴值，核对日期和科学计数法。已转成日期的原文无法自动恢复。',
        ],
        [
          '物种列',
          '按原始基因的物种填写。下拉可选人或小鼠，亦可填 human、mouse、9606 或 10090。留空会按查询指定的物种核对，否则同时查两种。',
        ],
        ['输出', '将表保存至本机 DSH 工作区，在对话中要求用基因身份证核对。报告另存，不会回写本表。'],
        ['歧义', '请检查候选明细与待复核表。不能把多个候选直接合并成一个基因。'],
        ['示例', '第三张表仅供参考。若需试跑示例，请明确指定工作表名为示例。'],
      ],
    },
    {
      name: '示例',
      widths: [38, 18, 50],
      textColumns: [0, 1],
      rows: [
        ['基因编号', '物种', '说明'],
        ['TP53', '人', '现行符号'],
        ['P04637', '人', 'UniProt 登录号'],
        ['ENSMUSG00000059552.1', '小鼠', '保留输入版本，未验证历史版本'],
        ['ABC1', '人', '多个候选'],
        ['INS', '人', '一对多同源'],
        ['MGI:98834', '小鼠', '权威编号'],
        ['1-Mar', '人', '疑似日期，保留原文供复核'],
      ],
    },
  ])
}
