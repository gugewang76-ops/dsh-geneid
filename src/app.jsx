import React, { useEffect, useMemo, useRef, useState } from 'react'
import { basis } from './engine.js'
import { I, Modal, ResultLine } from './ui.jsx'
import { CopyIDs } from './identity.jsx'
import { PasteSheet } from './paste.jsx'
import { tableShape } from './paste.js'
import { Overview, RelationMap } from './visuals.jsx'
import { matches, matchSearch, linkKey, states, connections } from './visual-data.js'
import icon from '../assets/icon.svg'
import css from './ui.css'
import manifest from '../data/manifest.json'

const sample = 'TP53\nABC1\nINS\nMARCH1\n1-Mar\nP04637\nTEST_X001'
const initial = { mode: 'text', text: sample, species: 'human', namespace: 'auto', demo: true }
const blank = { mode: 'text', text: '', species: 'auto', namespace: 'auto', demo: false }
const categories = [
  ['total', '全部'],
  ...[...states, ...connections].map((p) => [p.key, p.title]),
  ['duplicate', '重复输入'],
  ['repeated', '同基因重复'],
]
const count = (number) => number.toLocaleString('en-US')
const pageSize = 20
const labelFor = { run: '核对中', inspect: '读取表头', template: '生成模板', export: '导出中' }
function download(bytes, kind) {
  const url = URL.createObjectURL(
    new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
  )
  const a = document.createElement('a')
  a.download =
    'GeneID-' +
    (kind === 'template' ? 'Template-' : '') +
    new Date().toISOString().replace(/\D/g, '').slice(0, 17) +
    '.xlsx'
  a.href = url
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 30000)
}
function columnProblem(job) {
  if (!job.meta) return ''
  if (job.pasted?.headerless && !job.idColumn)
    return '首行是数据。请按列位置选择编号列，混合物种还需选择物种列。'
  if (!job.idColumn)
    return job.meta.idColumns.length > 1
      ? '找到多个可能的编号列，请选一个。'
      : '未识别到标准编号列，请手动选列。'
  if (!job.speciesColumn && job.meta.speciesColumns.length) return '存在多个可能的物种列，请选一个。'
  if (job.idColumn === job.speciesColumn) return '编号列和物种列不能相同，请更换其中一列。'
  if (
    [job.idColumn, job.speciesColumn].some(
      (c) => c && job.meta.headers.filter((h) => h.trim() === c.trim()).length > 1,
    )
  )
    return '所选列有重名，请先将列名改为唯一。'
  return ''
}
function FileInputs({ job, selectFile, inspect, edit, clear, openPaste, busy }) {
  const input = useRef(null)
  const [drag, setDrag] = useState(false)
  const meta = job.meta
  const cols = meta?.headers?.filter((h) => h.trim()) || []
  return (
    <>
      <input
        hidden
        type="file"
        ref={input}
        aria-label="选择本机表格"
        accept=".csv,.tsv,.xlsx"
        onChange={(e) => {
          const f = e.target.files?.[0]
          e.target.value = ''
          if (f) selectFile(f)
        }}
      />
      <button
        className={'gi-file' + (job.file ? ' gi-file-loaded' : '') + (drag ? ' gi-drag' : '')}
        onClick={() => input.current.click()}
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault()
          e.stopPropagation()
          setDrag(false)
          if (e.dataTransfer.files.length) selectFile(e.dataTransfer.files[0])
        }}
      >
        <I n={job.file ? 'table' : 'upload'} size={26} />
        <b>{job.file?.name || '选择或拖入表格'}</b>
        <span>
          {job.file
            ? '点击更换 · ' + count(Math.ceil(job.file.size / 1024)) + ' KB'
            : 'XLSX、CSV、TSV · 最大 12 MiB'}
        </span>
      </button>
      <div className={'gi-file-options' + (job.file ? ' gi-filled' : '')}>
        <button
          className={job.file ? 'gi-link' : 'gi-paste-action'}
          onClick={() => openPaste(job.pasted || { text: '' })}
        >
          <I n={job.pasted ? 'text' : 'copy'} />
          {job.pasted ? '编辑粘贴的表格' : '从 Excel 粘贴多列'}
        </button>
        {job.file && (
          <button className="gi-link" aria-label="移除所选表格" onClick={clear}>
            <I n="close" size={14} />
            移除
          </button>
        )}
      </div>
      {job.file && !meta && !busy && (
        <button className="gi-link" onClick={() => inspect(job.file, job.sheet, job.pasted)}>
          重新读取列信息
        </button>
      )}
      {meta && (
        <>
          {meta.format === 'xlsx' && (
            <label className="gi-field">
              工作表
              <select value={meta.sheet} onChange={(e) => inspect(job.file, e.target.value)}>
                {meta.visibleSheets.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
          )}
          {!!meta.hiddenSheets && <p className="gi-hint">已跳过 {meta.hiddenSheets} 张隐藏表。</p>}
          <label className="gi-field">
            编号列
            <select value={job.idColumn || ''} onChange={(e) => edit({ idColumn: e.target.value })}>
              <option value="">请选择编号列</option>
              {cols.map((h, i) => (
                <option key={i} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </label>
          <label className="gi-field">
            物种列
            <select value={job.speciesColumn || ''} onChange={(e) => edit({ speciesColumn: e.target.value })}>
              {!meta.speciesColumns.length && <option value="">无物种列</option>}
              {meta.speciesColumns.length > 1 && <option value="">请选择物种列</option>}
              {cols.map((h, i) => (
                <option key={i} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </label>
          {columnProblem(job) ? (
            <div role="status" className="gi-column-hint">
              {columnProblem(job)}
            </div>
          ) : (
            job.pasted?.headerless && <small className="gi-hint">首行是数据 · 从第 1 行开始核对</small>
          )}
          {meta.truncated && <small>表头或工作表较多，请核实已选列和表名。</small>}
        </>
      )}
      {!job.file && (
        <p className="gi-hint">
          文件首行放列名，例如“基因编号”和“物种”。粘贴区域可选无表头模式。表格仅在当前面板处理。
        </p>
      )}
    </>
  )
}
function Results({ data, job, busy, exportAll, showSample }) {
  const [filter, setFilter] = useState('total'),
    [term, setTerm] = useState(''),
    [page, setPage] = useState(0)
  const [open, setOpen] = useState(null),
    [map, setMap] = useState(false)
  const start = useRef(null),
    search = useRef(null)
  const filtered = useMemo(
    () => data?.rows.filter((r) => matches(r, filter) && matchSearch(r, term)) || [],
    [filter, term, data],
  )
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const items = filtered.slice(page * pageSize, (page + 1) * pageSize)
  function choose(next, query = term) {
    setFilter(next)
    setTerm(query)
    setPage(0)
    setOpen(null)
  }
  function graph(r) {
    setOpen(
      (
        r ||
        filtered.find((x) => x.row === open) ||
        filtered.find((x) => linkKey(x) === 'multi') ||
        filtered.find((x) => x.candidates.length) ||
        filtered[0]
      )?.row,
    )
    setMap(true)
    if (r) start.current?.scrollIntoView({ block: 'nearest' })
  }
  function list() {
    const pos = open == null && filtered.length ? 0 : filtered.findIndex((r) => r.row === open)
    if (pos >= 0) {
      setOpen(filtered[pos].row)
      setPage(Math.floor(pos / pageSize))
    }
    setMap(false)
    if (pos >= 0)
      requestAnimationFrame(() =>
        start.current?.parentElement
          ?.querySelector('.gi-active>button')
          ?.scrollIntoView({ block: 'nearest' }),
      )
  }
  const visibleFilter = categories.find((x) => x[0] === filter)?.[1] || '全部'
  return (
    <section className="gi-card gi-results">
      <header>
        <div className="gi-title">
          <h2>核对结果</h2>
          {job.demo && <span className="gi-demo">示例数据</span>}
        </div>
        <div className="gi-save-all">
          {data && <CopyIDs rows={filtered} />}
          <button
            className="gi-export"
            disabled={!data || !!busy}
            title="导出全部行和各候选的来源与依据"
            onClick={exportAll}
          >
            <I n="download" />
            {busy === 'export' ? '正在导出' : '导出 Excel'}
          </button>
        </div>
      </header>
      {!data ? (
        <div className="gi-empty" role="status">
          {busy ? (
            <>
              <div className="gi-spin" />
              <h3>{labelFor[busy]}</h3>
              <p>正在本机处理，请稍候。</p>
            </>
          ) : (
            <>
              <div className="gi-empty-icon">
                <I n="search" size={28} />
              </div>
              <h3>等待核对</h3>
              <p>输入编号后开始核对，或用示例查看歧义和同源关系。</p>
              {!job.text && !job.file && (
                <button className="gi-link" onClick={showSample}>
                  试用人类基因示例 <I n="arrow" />
                </button>
              )}
            </>
          )}
        </div>
      ) : (
        <>
          <Overview data={data} filter={filter} select={choose} />
          <div ref={start} className="gi-toolbar">
            <div className="gi-modes" role="group" aria-label="切换结果视图">
              <button aria-pressed={!map} onClick={() => map && list()}>
                <I n="list" />
                逐行结果
              </button>
              <button aria-pressed={map} onClick={() => !map && graph()}>
                <I n="graph" />
                人鼠关系图
              </button>
            </div>
            <div className="gi-find">
              <I n="search" />
              <input
                aria-label="筛选结果"
                ref={search}
                type="search"
                placeholder="搜索编号、符号或同源基因"
                value={term}
                onChange={(e) => choose(filter, e.target.value)}
              />
              {term && (
                <button
                  className="gi-icon"
                  aria-label="清空搜索"
                  onClick={() => {
                    choose(filter, '')
                    search.current?.focus()
                  }}
                >
                  <I n="close" />
                </button>
              )}
            </div>
          </div>
          <div className="gi-filter-status">
            <span role="status">
              {visibleFilter} · 显示 {count(filtered.length)} 行
            </span>
            {filter !== 'total' || term ? (
              <button className="gi-link" onClick={() => choose('total', '')}>
                <I n="close" size={14} />
                清除筛选
              </button>
            ) : (
              <span>{map ? '点选节点查看编号与证据' : '点击图表筛选，展开行查看依据'}</span>
            )}
          </div>
          {!filtered.length ? (
            <div className="gi-none">没有符合筛选条件的行。</div>
          ) : map ? (
            <RelationMap items={filtered} selected={open} setSelected={setOpen} />
          ) : (
            <>
              <div className="gi-gridrow gi-columns">
                <span>行</span>
                <span>原始输入</span>
                <span>判定</span>
                <span>标准符号</span>
                <span>同源候选</span>
                <span />
              </div>
              <ul className="gi-lines">
                {items.map((r) => (
                  <ResultLine
                    key={r.row}
                    row={r}
                    active={open === r.row}
                    toggle={() => setOpen(open === r.row ? null : r.row)}
                    onMap={() => graph(r)}
                  />
                ))}
              </ul>
              {totalPages > 1 && (
                <div className="gi-pagination">
                  <button
                    className="gi-icon"
                    aria-label="上一页"
                    disabled={!page}
                    onClick={() => {
                      setPage(page - 1)
                      setOpen(null)
                      start.current?.scrollIntoView()
                    }}
                  >
                    <I n="left" />
                  </button>
                  <span>
                    {page + 1} / {totalPages}
                  </span>
                  <button
                    className="gi-icon"
                    aria-label="下一页"
                    disabled={page + 1 === totalPages}
                    onClick={() => {
                      setPage(page + 1)
                      setOpen(null)
                      start.current?.scrollIntoView()
                    }}
                  >
                    <I n="right" />
                  </button>
                </div>
              )}
            </>
          )}
          <div className="gi-footer-text">
            <I n="info" size={14} />
            概览与 Excel 包含全部 {count(data.rows.length)} 行，不受筛选影响。
          </div>
        </>
      )}
    </section>
  )
}

export function App({ load }) {
  const [job, setJob] = useState(initial),
    [result, setResult] = useState(null)
  const [busy, setBusy] = useState(''),
    [error, setError] = useState(''),
    [help, setHelp] = useState(false)
  const [notice, setNotice] = useState('')
  const [pasting, openPaste] = useState(null)
  const looksTabular = useMemo(() => job.mode === 'text' && tableShape(job.text), [job.text, job.mode])
  const current = useRef(),
    serial = useRef(0)
  const drafts = useRef({ file: { ...blank, mode: 'file' }, text: blank })
  const previous = useRef(null)
  const rows = job.text ? job.text.trimEnd().split(/\r\n|\r|\n/).length : 0
  function cancel() {
    const request = current.current
    current.current = null
    request?.worker?.terminate()
    setBusy('')
  }
  function replace(next) {
    cancel()
    setResult(null)
    setError('')
    setNotice('')
    setJob(next)
  }
  function edit(fields) {
    if (fields.text?.length > 4 * 1024 * 1024) {
      setError('粘贴内容超过 4,194,304 个字符，未替换原有输入。请拆分后再试。')
      return
    }
    replace({ ...job, ...fields, demo: job.demo && !Object.hasOwn(fields, 'text') && !fields.file })
  }
  function tab(id) {
    if (id === job.mode) return
    drafts.current[job.mode] = job
    const next = drafts.current[id]
    replace(next)
    if (next.file && !next.meta) process('inspect', next)
    if (next.demo) process('run', next)
  }
  async function process(mode, next = job) {
    cancel()
    setError('')
    setNotice('')
    setBusy(mode)
    if (mode === 'run' || mode === 'inspect') setResult(null)
    const request = {}
    current.current = request
    function fail(message) {
      if (current.current === request) {
        cancel()
        setError(message)
      }
    }
    try {
      const options = {
        species: next.species,
        headerless: next.pasted?.headerless === true,
        namespace: next.namespace,
        format: next.format,
        sheet: next.sheet,
        idColumn: next.idColumn,
        speciesColumn: next.speciesColumn,
      }
      const msg = { mode, options }
      if (mode === 'run' || mode === 'inspect') {
        if (next.mode === 'file') {
          if (!next.file) throw Error('请先选择本机表格。')
          msg.source = {
            name: next.file.name,
            pastedTable: !!next.pasted,
            bytes: new Uint8Array(await next.file.arrayBuffer()),
          }
        } else msg.source = { text: next.text, name: '粘贴的编号列表' }
      }
      if (mode === 'run') {
        if (next.mode === 'text' && rows > 10000 && next === job)
          throw Error('每次最多核对 10,000 行，请拆分后再试。')
        msg.index = await load()
      }
      if (mode === 'export') msg.result = result
      if (current.current !== request) return
      const url = URL.createObjectURL(new Blob([__GENEID_WORKER__], { type: 'text/javascript' }))
      try {
        request.worker = new Worker(url)
      } finally {
        URL.revokeObjectURL(url)
      }
      request.worker.onerror = () =>
        fail('本地计算线程未能启动。请重新打开面板，或在 DSH 对话里使用基因身份证。')
      request.worker.onmessage = ({ data }) => {
        if (current.current !== request) return
        if (data.error) return fail(data.error)
        cancel()
        if (data.result) {
          serial.current++
          setResult(data.result)
        } else if (data.metadata) {
          const m = data.metadata
          setJob({
            ...next,
            meta: m,
            sheet: m.sheet,
            idColumn: m.idColumns.length === 1 ? m.idColumns[0].header : '',
            speciesColumn: m.speciesColumns.length === 1 ? m.speciesColumns[0] : '',
          })
        } else if (data.bytes) {
          try {
            download(data.bytes, mode)
            setNotice(mode === 'export' ? '已请求下载全部结果。' : '已请求下载空白模板。')
          } catch {
            setError('下载未能启动，请检查当前窗口的文件下载权限。')
          }
        }
      }
      request.worker.postMessage(msg)
    } catch (e) {
      fail(e.message || '处理失败。')
    }
  }
  function inspect(file, sheet = '', pasted = null) {
    if (!file) return
    replace({ ...blank, mode: 'file' })
    const format = file.name.toLowerCase().split('.').at(-1)
    if (!['xlsx', 'csv', 'tsv'].includes(format)) {
      setError('请选择 XLSX、CSV 或 TSV 表格。')
      return
    }
    if (!file.size || file.size > 12 * 1024 * 1024) {
      setError('文件为空或大于 12 MiB，请拆分后导入。')
      return
    }
    const next = { ...blank, mode: 'file', format, file, sheet, pasted }
    replace(next)
    process('inspect', next)
  }
  function usePastedTable(file, pasted) {
    if (job.mode === 'text') drafts.current.text = job
    openPaste(null)
    inspect(file, '', pasted)
  }
  function showSample() {
    if (!job.demo) {
      if (job.mode === 'file') drafts.current.file = job
      else drafts.current.text = job
      previous.current = job.text || job.file ? job : drafts.current.text?.text ? drafts.current.text : null
    }
    replace(initial)
    process('run', initial)
  }
  function restore() {
    const saved = previous.current
    previous.current = null
    replace(saved)
    if (saved.file && !saved.meta) process('inspect', saved)
  }
  useEffect(() => {
    process('run', initial)
    return () => {
      current.current?.worker?.terminate()
      current.current = null
    }
  }, [])
  const pane = useRef(null)
  useEffect(() => {
    if (!result || job.demo || !pane.current) return
    const node = pane.current,
      target = node.querySelector('.gi-results')
    if (!target) return
    const offset = target.getBoundingClientRect().top - node.getBoundingClientRect().top
    if (offset < -2 || offset > node.clientHeight * 0.4) node.scrollTop += offset - 12
  }, [result, job.demo])
  const ready = job.mode === 'text' ? !!job.text.trim() && !looksTabular : !!job.meta && !columnProblem(job)
  return (
    <div className="geneid" lang="zh-CN" ref={pane}>
      <style>{css}</style>
      <main>
        <header className="gi-heading">
          <div className="gi-brand">
            <img src={icon} alt="" />
            <h1>基因身份证</h1>
            <span>GeneID</span>
          </div>
          <div className="gi-actions">
            <span className="gi-safe">
              <I n="guard" size={16} />
              本机处理
            </span>
            <button disabled={!!busy} onClick={() => process('template')}>
              <I n="template" />
              下载模板
            </button>
            <button
              className="gi-icon"
              title="使用说明与数据来源"
              aria-label="使用说明与数据来源"
              onClick={() => setHelp(true)}
            >
              <I n="help" size={20} />
            </button>
          </div>
        </header>
        <div className="gi-layout">
          <aside className="gi-aside">
            <section className="gi-card gi-source">
              <header>
                <h2>输入基因</h2>
                {job.demo && previous.current ? (
                  <button className="gi-link" onClick={restore}>
                    <I n="undo" size={14} />
                    返回原输入
                  </button>
                ) : (
                  <button className="gi-link" onClick={showSample}>
                    <I n="redo" size={14} />
                    载入示例
                  </button>
                )}
              </header>
              <div className="gi-toggle">
                {[
                  ['text', '粘贴编号', 'text'],
                  ['file', '本地表格', 'table'],
                ].map(([id, title, n]) => (
                  <button key={id} aria-pressed={job.mode === id} onClick={() => tab(id)}>
                    <I n={n} />
                    {title}
                  </button>
                ))}
              </div>
              {job.mode === 'text' ? (
                <>
                  <div className="gi-textbox">
                    <textarea
                      value={job.text}
                      spellCheck={false}
                      aria-label="基因列表"
                      placeholder={'每行一个编号，例如\nTP53\nHGNC:11998\nP04637'}
                      onChange={(e) => edit({ text: e.target.value })}
                      onKeyDown={(e) => {
                        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && ready && !busy) {
                          e.preventDefault()
                          process('run')
                        }
                      }}
                    />
                    <div>
                      <span>{count(rows)} 行 · 每行一个编号</span>
                      <button
                        className="gi-link"
                        disabled={!job.text}
                        onClick={() => {
                          previous.current = null
                          drafts.current.text = blank
                          replace(blank)
                        }}
                      >
                        清空
                      </button>
                    </div>
                  </div>
                  {looksTabular && (
                    <div className="gi-paste-detected">
                      <span>检测到多列，请确认首行是否为表头。</span>
                      <button className="gi-paste-action" onClick={() => openPaste({ text: job.text })}>
                        <I n="table" />
                        按表格选列
                      </button>
                    </div>
                  )}
                  {/[，,;；、\t]/.test(job.text) && (
                    <button
                      className="gi-link gi-split"
                      onClick={() => edit({ text: job.text.replace(/[ \t]*[,，;；、\t][ \t]*/g, '\n') })}
                    >
                      将逗号、分号或制表符拆成多行
                    </button>
                  )}
                </>
              ) : (
                <FileInputs
                  job={job}
                  edit={edit}
                  selectFile={inspect}
                  openPaste={openPaste}
                  busy={busy}
                  inspect={inspect}
                  clear={() => {
                    previous.current = null
                    drafts.current.file = { ...blank, mode: 'file' }
                    replace(drafts.current.file)
                  }}
                />
              )}
              <fieldset>
                <legend>输入物种</legend>
                <div className="gi-toggle gi-spec">
                  {[
                    ['auto', '自动'],
                    ['human', '人'],
                    ['mouse', '小鼠'],
                  ].map(([id, title]) => (
                    <button
                      key={id}
                      aria-pressed={job.species === id}
                      onClick={() => {
                        if (job.species !== id) edit({ species: id })
                      }}
                    >
                      {title}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="gi-field">
                编号类型
                <select value={job.namespace} onChange={(e) => edit({ namespace: e.target.value })}>
                  <option value="auto">自动识别</option>
                  {Object.entries(basis).map(([k, title]) => (
                    <option key={k} value={k}>
                      {title}
                    </option>
                  ))}
                </select>
              </label>
              {busy ? (
                <button className="gi-primary" onClick={cancel}>
                  <I n="pause" />
                  {labelFor[busy]} · 取消
                </button>
              ) : (
                <button
                  className="gi-primary"
                  title={job.mode === 'text' ? 'Ctrl + Enter 开始核对' : '开始核对'}
                  disabled={!ready}
                  onClick={() => process('run')}
                >
                  <I n="search" size={18} />
                  开始核对
                </button>
              )}
              {error && (
                <div className="gi-error" role="alert">
                  {error}
                </div>
              )}
              {notice && (
                <div className="gi-notice" role="status">
                  {notice}
                </div>
              )}
            </section>
            <div className="gi-offline">
              <div>
                <I n="guard" size={17} />
                <b>数据与隐私</b>
              </div>
              <p>面板离线核对，输入不发送给模型。</p>
              <button className="gi-link" onClick={() => setHelp(true)}>
                <I n="disk" size={14} />
                查看快照与来源
                <I n="right" size={13} />
              </button>
            </div>
          </aside>
          <Results
            key={result ? serial.current : 'none'}
            data={result?.data}
            busy={busy}
            job={job}
            exportAll={() => process('export')}
            showSample={showSample}
          />
        </div>
        <footer className="gi-end">
          <span>
            HGNC {manifest.sources[0].date}　·　MGI {manifest.sources[1].date}
          </span>
          <span>GeneID 0.2.1　·　仅供科研</span>
        </footer>
      </main>
      {help && <Modal close={() => setHelp(false)} />}
      {pasting && <PasteSheet seed={pasting} close={() => openPaste(null)} apply={usePastedTable} />}
    </div>
  )
}
