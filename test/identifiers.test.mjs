import assert from 'node:assert/strict'
import test from 'node:test'
import { gunzipSync } from 'node:zlib'
import { readFileSync } from 'node:fs'
import { createEngine } from '../src/core.js'
import { createRuntime } from '../src/engine.js'
import { normalizeID } from '../src/identifiers.js'
import { readTable } from '../src/table.js'

const base = new URL('../data/', import.meta.url)
const db = createEngine(base)
const inputs = (list) => list.map((id, i) => ({ id, row: i + 1 }))
const rows = async (ids, options = {}) => (await db.resolve(inputs(ids), options)).rows
const sample = () =>
  gunzipSync(readFileSync(new URL('identities.tsv.gz', base)))
    .toString('utf8')
    .trimEnd()
    .split('\n')
    .map((l) => l.split('\t'))
const query = async (header, values, opts = {}) => {
  const { rows, columnKind } = readTable(Buffer.from([header, ...values].join('\n')), { format: 'csv' })
  return (await db.resolve(rows, { ...opts, columnKind })).rows
}

test('错误前缀、类型与表头严格约束，禁止跨库兜底', async () => {
  const ids = [
    'UniProt:TP53',
    'Ensembl:7157',
    'GeneID:P04637',
    'HGNC:TP53',
    'MGI:ENSG00000141510',
    'UniProtKB:7157',
    'Ensembl:ENST00000269305.9',
    'NCBI Gene:TP53',
  ]
  const data = await rows(ids)
  assert(data.every((r) => r.status === 'namespace' && r.candidates.length === 0))
  assert.deepEqual(
    data.map((r) => r.input),
    ids,
  )
  assert.equal((await rows(['HGNC:11998'], { namespace: 'alias' }))[0].status, 'namespace')
  assert.equal((await query('Ensembl ID', ['TP53']))[0].status, 'namespace')
  assert.equal((await query('HGNC ID', ['MGI:98834']))[0].status, 'namespace')
  assert.equal((await query('UniProt', ['7157']))[0].status, 'namespace')
  assert.equal((await query('NCBI Gene ID', ['MGI:98834']))[0].status, 'namespace')
  assert.equal((await query('UniProt', ['P02340'], { species: 'human' }))[0].status, 'conflict')
})

test('同一个数字按列或明确选择的编号类型解释，保留原值', async () => {
  const cases = [
    ['HGNC ID', '11998', 'TP53'],
    ['MGI 编号', '98834', 'Trp53'],
    ['基因编号', '11998', 'Avp'],
    ['基因编号', '225', 'ABCD2'],
  ]
  for (const [header, input, symbol] of cases) {
    const [r] = await query(header, [input])
    assert.equal(r.input, input)
    assert.equal(r.status, 'unique')
    assert.equal(r.candidates[0].symbol, symbol)
  }
  const [a] = await rows(['225'], { namespace: 'alias', species: 'human' })
  assert.equal(a.candidates[0].symbol, 'EGR1')
  assert.equal(a.candidates[0].evidence[0].via, 'alias')
  assert.equal((await rows(['4']))[0].status, 'unmatched')
  assert.equal((await rows(['4'], { namespace: 'alias' }))[0].candidates[0].symbol, 'Gng4')
})

test('全量纯数字别名逐项与压缩参考表的 NCBI 列交叉核对', async () => {
  const aliases = new Map(),
    entrez = new Map()
  for (const c of sample()) {
    for (const n of c[5].split('|')) if (/^\d+$/.test(n)) aliases.set(n, (aliases.get(n) || []).concat(c[0]))
    for (const n of c[6].split('|')) if (n) entrez.set(n, (entrez.get(n) || []).concat(c[0]))
  }
  assert(aliases.size >= 30)
  for (const [namespace, entries] of [
    ['auto', entrez],
    ['alias', aliases],
  ]) {
    const result = await rows([...aliases.keys()], { namespace })
    for (const row of result)
      assert.deepEqual(
        row.candidates.map((c) => c.accession).sort(),
        (entries.get(row.input) || []).sort(),
        namespace + ' ' + row.input,
      )
  }
})

test('兼容全角冒号、常见数据库名称、Ensembl 版本及 UniProt 记录格式', async () => {
  const ids = [
    'HGNC：11998',
    'HGNC 11998',
    'NCBI:7157',
    'NCBI Gene ID:7157',
    'Entrez_Gene_ID：7157',
    'GeneID: 7157',
    'UniProtKB:P04637',
    'SWISS-PROT:P04637',
    'Ensembl Gene ID:ENSG00000141510.18',
    'sp|P04637|P53_HUMAN',
    'P04637-2',
    'tr|P04637-2|TEST',
  ]
  const data = await rows(ids)
  for (const r of data) {
    assert.equal(r.status, 'unique', r.input)
    assert.equal(r.candidates[0].accession, 'HGNC:11998', r.input)
  }
  assert.deepEqual(
    data.map((x) => x.input),
    ids,
  )
  assert.match(data[8].notes.join(''), /未核验该版本/)
  assert.match(data[9].notes.join(''), /未核验条目名/)
  assert.match(data.at(-1).notes.join(''), /未验证异构体/)
  for (const id of [
    'P04637-0',
    'P04637-01',
    'UniProt:P04637-02',
    'Ensembl:ENSG00000141510.0',
    'HGNC:000111',
    'NCBI:0',
  ])
    assert.equal(normalizeID(id).status, 'namespace', id)
})

test('单格多编号与科学计数法需回查，保留真实带标点别名', async () => {
  const ids = ['TP53,INS', 'P02340；P04637', 'TP53|INS', 'HGNC:11998、MGI:98834', '1.23E+4', '2E4', '1.01E-2']
  assert.deepEqual(
    (await rows(ids)).map((r) => r.status),
    ['multiple', 'multiple', 'multiple', 'multiple', 'number', 'number', 'number'],
  )
  assert((await rows(['2E4'], { namespace: 'alias' }))[0].candidates.length)
  const names = sample()
    .flatMap((c) => c[5].split('|'))
    .filter((s) => s.includes(',') && s.length <= 160)
  assert(names.length > 10)
  for (const r of await rows(names, { namespace: 'alias' })) {
    assert(r.candidates.length > 0, r.input)
    assert(r.notes.join('').includes('完整名称'))
  }
})

test('并发索引复用、初次加载失败后重试和取消', async () => {
  let loads = 0
  const mini = createRuntime({ human: 1, mouse: 0, snapshot: 'test' }, () => {
    if (++loads === 1) throw Error('offline index unavailable')
    return 'HGNC:11998\tTP53\ttumor protein p53\tgene\t\t\t7157\tENSG00000141510\tP04637\t\n'
  })
  const call = () => mini.resolve(inputs(['TP53']))
  await assert.rejects(call, /offline index unavailable/)
  const results = await Promise.all([call(), call(), call()])
  assert.equal(loads, 2)
  assert(results.every((x) => x.summary.unique === 1))
  const cancelled = AbortSignal.abort()
  await assert.rejects(() => db.resolve(inputs(['TP53']), {}, cancelled), { name: 'AbortError' })
})
