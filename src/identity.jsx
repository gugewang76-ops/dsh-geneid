import React, { useEffect, useMemo, useRef, useState } from 'react'
import { I } from './icons.jsx'
import { font, credit, attribution, ChartExport } from './figures.jsx'
import { fields, collectIDs } from './visual-data.js'
import { speciesNames } from './engine.js'
import manifest from '../data/manifest.json'

export function Popover({ title, close, children, focusInput = false }) {
  const dialog = useRef()
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    if (focusInput) node.querySelector('textarea')?.focus()
    return () => node.close()
  }, [])
  return (
    <dialog
      className="gi-popover"
      ref={dialog}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <section>
        <header>
          <h2>{title}</h2>
          <button className="gi-icon" autoFocus={!focusInput} aria-label="关闭" onClick={close}>
            <I n="close" size={19} />
          </button>
        </header>
        {children}
      </section>
    </dialog>
  )
}
function CopyButton({ text, title, manual }) {
  const [status, setStatus] = useState('')
  const active = useRef(0)
  useEffect(() => {
    setStatus('')
    return () => {
      active.current++
    }
  }, [text])
  async function copy() {
    const request = ++active.current
    const select = () => {
      if (active.current !== request) return
      manual?.current?.focus()
      manual?.current?.select()
      setStatus('已选中，请手动复制')
    }
    if (!navigator.clipboard?.writeText || !document.hasFocus()) {
      select()
      return
    }
    setStatus('复制中…')
    let timer
    try {
      await Promise.race([
        navigator.clipboard.writeText(text),
        new Promise((_, reject) => {
          timer = setTimeout(reject, 1800)
        }),
      ])
      if (active.current === request) setStatus('已复制')
    } catch {
      select()
    } finally {
      clearTimeout(timer)
    }
  }
  return (
    <button className="gi-copy" disabled={!text || status === '复制中…'} onClick={copy} aria-live="polite">
      <I n={status === '已复制' ? 'check' : 'copy'} size={15} />
      {status || title}
    </button>
  )
}
export function CopyIDs({ rows }) {
  const [show, setShow] = useState(false),
    [key, setKey] = useState('symbol'),
    [dedupe, setDedupe] = useState(true)
  const area = useRef(null)
  const result = useMemo(() => (show ? collectIDs(rows, key, dedupe) : null), [rows, key, dedupe, show])
  const text = result?.ids.join('\n') || ''
  return (
    <>
      <button
        className="gi-link"
        disabled={!rows.some((r) => r.status === 'unique')}
        title="当前筛选内唯一匹配的源基因，可选编号类型和去重"
        onClick={() => setShow(true)}
      >
        <I n="copy" size={15} />
        复制编号
      </button>
      {show && (
        <Popover title="复制唯一匹配的编号" close={() => setShow(false)}>
          <p>仅包括当前筛选内的源基因。按原行顺序每个编号一行，同一基因的多个编号分别列出。</p>
          <div className="gi-copy-options">
            <label className="gi-field">
              输出类型
              <select value={key} onChange={(e) => setKey(e.target.value)}>
                {Object.entries(fields).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <input type="checkbox" checked={dedupe} onChange={(e) => setDedupe(e.target.checked)} />{' '}
              去除重复编号
            </label>
          </div>
          <div className="gi-copy-count" role="status">
            当前 {rows.length} 行 · 采用 {result.accepted} 行 · 非唯一匹配 {result.excluded} 行 · 缺编号{' '}
            {result.missing} 行
          </div>
          <textarea
            ref={area}
            aria-label="待复制的编号"
            readOnly
            value={text}
            placeholder="这些行没有可复制的编号。"
          />
          <footer>
            <small>{dedupe ? '已去除 ' + result.duplicates + ' 个重复编号' : '保留重复编号'}</small>
            <CopyButton text={text} title={'复制 ' + result.ids.length + ' 个编号'} manual={area} />
          </footer>
        </Popover>
      )}
    </>
  )
}
function wrap(text, cap) {
  let line = '',
    size = 0
  const lines = []
  for (const ch of text) {
    const next = ch.charCodeAt(0) > 255 ? 1.9 : /[MW@%]/.test(ch) ? 1.5 : 1
    if (line && size + next > cap) {
      lines.push(line.trim())
      line = ''
      size = 0
    }
    line += ch
    size += next
  }
  if (line) lines.push(line.trim())
  return lines.length ? lines : ['未收录']
}
function Badge({ gene, figure, context }) {
  let y = 120
  const symbols = wrap(gene.symbol, 26)
  const names = wrap(gene.name || '名称未收录', 68)
  const titles = symbols.map((line, i) => {
    const at = y
    y += 42
    return (
      <text key={i} x="36" y={at} fontWeight="730" fontSize="36" fill="#14386b">
        {line}
      </text>
    )
  })
  y -= 11
  const detail = names.map((line, i) => {
    const at = y
    y += 23
    return (
      <text key={i} x="36" y={at} fontSize="16" fill="#49668e">
        {line}
      </text>
    )
  })
  y += 8
  const values = [
    ['权威编号', [gene.accession]],
    ['NCBI Gene ID', gene.entrez],
    ['Ensembl', gene.ensembl],
    ['UniProt', gene.uniprot],
  ]
  if (gene.groups?.length) values.push(['MGI 同源组', gene.groups])
  const body = values.map(([label, data]) => {
    const lines = wrap(data.join('  ·  '), 45)
    const top = y
    y += 24 * lines.length + 20
    return (
      <g key={label}>
        <path d={'M36 ' + top + 'H664'} stroke="#d3e3f9" />
        <text x="36" y={top + 27} fill="#4d6890" fontSize="15">
          {label}
        </text>
        {lines.map((line, i) => (
          <text
            key={i}
            x="207"
            y={top + 27 + i * 24}
            fontSize="16"
            fontWeight="610"
            fill={data.length ? '#173968' : '#7284a0'}
          >
            {line}
          </text>
        ))}
      </g>
    )
  })
  const special = wrap(context, 70)
  const end = y + special.length * 20 + 85
  const grad = React.useId().replace(/[^\da-zA-Z]/g, '') + 'card'
  return (
    <svg
      ref={figure}
      viewBox={'0 0 700 ' + end}
      fontFamily={font}
      role="img"
      aria-label={gene.symbol + ' 身份卡'}
    >
      <title>{gene.symbol + ' · ' + gene.accession}</title>
      <desc>{attribution}</desc>
      <defs>
        <linearGradient id={grad}>
          <stop stopColor="#2466dd" />
          <stop offset="1" stopColor="#4a9cf8" />
        </linearGradient>
      </defs>
      <rect width="700" height={end} fill="#f4f9ff" />
      <rect width="700" height="67" fill={'url(#' + grad + ')'} />
      <g stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M37 20C37 34 54 34 54 47M54 20C54 34 37 34 37 47M39 24H52M39 43H52" />
      </g>
      <text x="69" y="41" fontSize="20" fontWeight="680" fill="white">
        基因身份证　GeneID
      </text>
      <text x="663" y="40" fill="white" textAnchor="end" fontSize="17">
        {gene.species === 'human' ? '人　Homo sapiens' : '小鼠　Mus musculus'}
      </text>
      {titles}
      {detail}
      {body}
      <path d={'M36 ' + y + 'H664'} stroke="#d3e3f9" />
      {special.map((line, i) => (
        <text key={i} x="36" y={y + 28 + 20 * i} fill="#235bb1" fontSize="14" fontWeight="600">
          {line}
        </text>
      ))}
      <text x="36" y={end - 38} fontSize="12.5" fill="#4b6486">
        {manifest.snapshot}　·　仅供科研核对
      </text>
      <text x="36" y={end - 17} fontSize="12" fill="#4b6486">
        {credit} · 标识筛选与合并
      </text>
    </svg>
  )
}
export function IdentityCard({ gene, ambiguous, from }) {
  const [show, setShow] = useState(false)
  const figure = useRef(null)
  const text = gene.accession
  const context =
    (from ? '同源候选，来源 ' + from.symbol + '（' + from.accession + '），关联不代表功能等价。' : '') +
    (ambiguous
      ? '输入命中多个源基因，本图仅展示其中一个候选分支。'
      : from
        ? ''
        : '唯一匹配的源基因。编号按所列离线快照核对。')
  const key = gene.accession.replace(':', '-')
  return (
    <>
      <button
        className="gi-link"
        aria-label={'查看 ' + gene.symbol + ' 身份卡'}
        onClick={() => setShow(true)}
      >
        <I n="card" size={16} />
        身份卡
      </button>
      {show && (
        <Popover title={speciesNames[gene.species] + ' · 基因身份证'} close={() => setShow(false)}>
          <div className="gi-badge">
            <Badge figure={figure} gene={gene} context={context} />
          </div>
          <p>下载的卡片保留快照日期和来源，不包含原始文件名。</p>
          <footer>
            <a href={gene.url} target="_blank" rel="noreferrer">
              {text} <I n="link" size={13} />
            </a>
            <ChartExport chart={figure} name={'Card-' + key} />
          </footer>
        </Popover>
      )}
    </>
  )
}
