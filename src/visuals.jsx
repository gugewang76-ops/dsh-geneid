import React, { useMemo, useRef, useState } from 'react'
import { I } from './ui.jsx'
import { labels, speciesNames, basis } from './engine.js'
import { distribution, prepareMap } from './visual-data.js'
import manifest from '../data/manifest.json'
const fmt = (n) => n.toLocaleString('en-US')
import { credit, attribution, font, short, ChartExport } from './figures.jsx'
import { IdentityCard } from './identity.jsx'
const stop = (e) => {
  e.stopPropagation()
  e.preventDefault()
}
function Ring({ parts, total, active = 'total', over, enter, choose }) {
  const selected = parts.find((p) => p.key === (over || active))
  const number = selected ? selected.count : total
  return (
    <svg viewBox="0 0 140 140" width="140" height="140" fontFamily={font} aria-hidden="true">
      <circle cx="70" cy="70" r="56" stroke="#ecf3fc" strokeWidth="14" fill="none" />
      {parts
        .filter((p) => p.count)
        .map((p) => {
          const gap = p.ratio < 1 ? Math.min(0.008, p.ratio * 0.23) : 0
          const length = Math.max(0.000001, p.ratio - gap)
          return (
            <circle
              key={p.key}
              cx="70"
              cy="70"
              r="56"
              fill="none"
              stroke={p.color}
              strokeWidth={selected?.key === p.key ? 19 : 14}
              opacity={selected && p.key !== selected.key ? 0.43 : 1}
              transform="rotate(-90 70 70)"
              strokeDasharray={length * Math.PI * 112 + ' ' + (1 - length) * Math.PI * 112}
              strokeDashoffset={(-p.start - gap / 2) * Math.PI * 112}
              style={choose ? { cursor: 'pointer' } : undefined}
              onClick={() => choose?.(p.key)}
              onMouseEnter={() => enter?.(p.key)}
              onMouseLeave={() => enter?.('')}
            >
              <title>{p.title + ' ' + fmt(p.count) + ' 行 · ' + p.label}</title>
            </circle>
          )
        })}
      <g onClick={() => choose?.('total')} style={choose ? { cursor: 'pointer' } : undefined}>
        <circle cx="70" cy="70" r="44" fill="white" />
        <text
          x="70"
          y="69"
          textAnchor="middle"
          fontSize={number > 999 ? 23 : 31}
          fill={selected?.color || '#17365f'}
          fontWeight="700"
        >
          {fmt(number)}
        </text>
        <text x="70" y="90" textAnchor="middle" fontSize="12" fill="#567092">
          {selected?.title || '总行数'}
        </text>
      </g>
    </svg>
  )
}

function Figure({ chart, status, homology, summary }) {
  return (
    <svg
      ref={chart}
      viewBox="0 0 870 360"
      fontFamily={font}
      fill="#173555"
      role="img"
      aria-label="基因核对分类与同源候选分布"
    >
      <desc>{attribution}</desc>
      <rect width="870" height="360" fill="white" />
      <text x="32" y="38" fontWeight="700" fontSize="21">
        基因身份证 · 核对概览
      </text>
      <text x="838" y="38" fontWeight="600" fontSize="15" fill="#336add" textAnchor="end">
        GeneID
      </text>
      <path d="M32 57H838M32 294H838M465 80V270" stroke="#dfebfc" />
      <text x="34" y="91" fontSize="16" fontWeight="650">
        核对分类
      </text>
      <text x="490" y="91" fontSize="16" fontWeight="650">
        同源分布
      </text>
      <text x="838" y="91" fontSize="13" textAnchor="end" fill="#536e96">
        仅统计 {summary.unique} 行唯一匹配
      </text>
      <g transform="translate(23 108) scale(1.19)">
        <Ring parts={status} total={summary.total} />
      </g>
      {status.map((p, i) => (
        <g key={p.key} transform={'translate(209 ' + (131 + i * 39) + ')'}>
          <circle cy="-5" r="5" fill={p.color} />
          <text x="16" fontSize="15">
            {p.title}
          </text>
          <text x="147" textAnchor="end" fontSize="16" fontWeight="640">
            {fmt(p.count)}
          </text>
          <text x="225" textAnchor="end" fontSize="14" fill="#556d91">
            {p.label}
          </text>
        </g>
      ))}
      {homology.map((p, i) => (
        <g key={p.key} transform={'translate(490 ' + (134 + i * 53) + ')'}>
          <text fontSize="15">{p.title}</text>
          <text x="348" fontSize="15" fontWeight="600" textAnchor="end">
            {fmt(p.count)}　{p.label}
          </text>
          <rect y="11" width="348" height="9" fill="#e9f1fc" rx="4" />
          <rect y="11" width={348 * p.ratio} height="9" rx="4" fill={p.color} />
        </g>
      ))}
      <text x="32" y="321" fill="#466386" fontSize="13">
        {manifest.snapshot}
      </text>
      <text x="32" y="343" fill="#587291" fontSize="12">
        {credit} · 标识筛选与合并
      </text>
    </svg>
  )
}

export function Overview({ data, filter, select }) {
  const [over, enter] = useState('')
  const { status, homology } = useMemo(() => distribution(data.summary), [data])
  const chart = useRef(null)
  const toggle = (k) => select(k === filter ? 'total' : k)
  return (
    <>
      <div className="gi-viz">
        <div className="gi-breakdown">
          <div className="gi-ring" title="点击扇区筛选，点击中心显示全部行">
            <Ring
              parts={status}
              total={data.summary.total}
              active={filter}
              over={over}
              enter={enter}
              choose={toggle}
            />
          </div>
          <div className="gi-slices" aria-label="按核对分类筛选">
            {status.map((p) => (
              <button
                key={p.key}
                className={over === p.key ? 'gi-over' : ''}
                aria-pressed={filter === p.key}
                aria-label={p.title + ' ' + p.count}
                onMouseEnter={() => enter(p.key)}
                onMouseLeave={() => enter('')}
                onFocus={() => enter(p.key)}
                onBlur={() => enter('')}
                title={p.title + ' · 占全部输入的 ' + p.label}
                onClick={() => toggle(p.key)}
              >
                <i style={{ background: p.color }} />
                <span>{p.title}</span>
                <b>{fmt(p.count)}</b>
                <small>{p.label}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="gi-links">
          <div>
            <strong>同源候选</strong>
            <span>按 {fmt(data.summary.unique)} 条唯一匹配统计</span>
          </div>
          {homology.map((p) => (
            <button
              aria-pressed={filter === p.key}
              key={p.key}
              title={p.title + ' · ' + p.label}
              onClick={() => toggle(p.key)}
              disabled={!data.summary.unique}
            >
              <span>{p.title}</span>
              <i>
                <i style={{ background: p.color, width: p.ratio * 100 + '%' }} />
              </i>
              <b>{fmt(p.count)}</b>
            </button>
          ))}
        </div>
      </div>
      <div className="gi-flags">
        <div className="gi-switches">
          <button className="gi-all" aria-pressed={filter === 'total'} onClick={() => select('total')}>
            全部 {fmt(data.summary.total)}
          </button>
          <button
            aria-pressed={filter === 'duplicate'}
            onClick={() => toggle('duplicate')}
            title="同物种内，去除首尾空格、忽略大小写后重复的后续行"
          >
            重复输入 {fmt(data.summary.duplicateInputs)}
          </button>
          <button
            aria-pressed={filter === 'repeated'}
            onClick={() => toggle('repeated')}
            title="多个输入唯一指向同一权威编号，保留首条后的重复行"
          >
            同基因重复 {fmt(data.summary.repeatedGenes)}
          </button>
        </div>
        <ChartExport chart={chart} name="Summary" />
        <div hidden>
          <Figure chart={chart} status={status} homology={homology} summary={data.summary} />
        </div>
      </div>
    </>
  )
}

function LinkNode({ x, y, width, title, id, desc, active, choose, tone = 'blue', hint }) {
  const accent = tone === 'blue' ? '#266ae3' : tone === 'purple' ? '#6a61d5' : '#237ba8'
  const fill = tone === 'blue' ? '#e5f1ff' : tone === 'purple' ? '#efeefe' : '#e8f6ff'
  return (
    <g
      tabIndex={choose ? 0 : undefined}
      role={choose ? 'button' : undefined}
      aria-label={choose ? title + ' ' + id : undefined}
      aria-pressed={choose ? active : undefined}
      onClick={choose}
      onKeyDown={(e) => {
        if (choose && (e.key === 'Enter' || e.key === ' ')) {
          stop(e)
          choose()
        }
      }}
      transform={'translate(' + x + ' ' + (y - 32) + ')'}
      style={choose ? { cursor: 'pointer' } : undefined}
    >
      <title>{hint || [title, id, desc].join(' · ')}</title>
      <rect
        x="0"
        y="0"
        width={width}
        height="64"
        rx="11"
        fill={active ? fill : '#fff'}
        stroke={active ? accent : '#c6daf1'}
        strokeWidth={active ? 1.8 : 1.15}
      />
      <rect x="10" y="13" width="3" height="38" rx="1.5" fill={accent} />
      <text x="21" y="22" fontSize={title.length > 12 ? 12 : 15} fill="#143264" fontWeight="700">
        {short(title, width < 180 ? 14 : 16)}
      </text>
      <text x="21" y="39" fontSize="11.8" fill="#345682">
        {short(id, 20)}
      </text>
      <text x="21" y="54" fontSize="10.8" fill="#587598">
        {short(desc, 19)}
      </text>
    </g>
  )
}
function Curve({ from, to, y1, y2, active, other }) {
  const dx = (to - from) * 0.48
  return (
    <path
      d={
        'M' +
        from +
        ' ' +
        y1 +
        'C' +
        (from + dx) +
        ' ' +
        y1 +
        ',' +
        (to - dx) +
        ' ' +
        y2 +
        ',' +
        to +
        ' ' +
        y2
      }
      fill="none"
      strokeLinecap="round"
      stroke={active ? (other ? '#8378df' : '#428af4') : '#c3d8f4'}
      strokeWidth={active ? 3 : 1.7}
    />
  )
}

function NarrowMap({ row, branches, chosen, choose }) {
  const button = (gene, source, target, desc) => (
    <button
      key={gene.accession}
      aria-pressed={chosen.source === source && chosen.target === target}
      onClick={() => choose({ source, target })}
    >
      <b>{gene.symbol}</b>
      <span>{gene.accession}</span>
      <small>
        {speciesNames[gene.species]} · {desc}
      </small>
    </button>
  )
  return (
    <div className="gi-narrow-map" role="group" aria-label={'第 ' + row.row + ' 行基因与同源关系图'}>
      <strong>{short(row.input, 44)}</strong>
      <small>
        原行 {row.row} · {labels[row.status]}
      </small>
      {branches.map((b, i) => (
        <div key={b.gene.accession} className="gi-branch">
          <div>{branches.length > 1 ? '源候选 ' + (i + 1) : '标准基因'}</div>
          {button(b.gene, i, -1, b.evidence)}
          <div className="gi-twigs">
            <div>{b.other}同源候选</div>
            {b.targets.map((t, j) => button(t.gene, i, j, 'MGI 同源组 ' + t.gene.groups.join(', ')))}
            {!b.targets.length && <small>当前快照未收录</small>}
          </div>
        </div>
      ))}
    </div>
  )
}
function MapRow({ row }) {
  const { branches, positions, center, links } = useMemo(() => prepareMap(row), [row])
  const [chosen, choose] = useState({ source: row.status === 'unique' ? 0 : -1, target: -1 })
  const [wide, setWide] = useState(false)
  const figure = useRef(null)
  if (!branches.length)
    return (
      <div className="gi-no-map" role="status">
        <I n="info" size={20} />
        <div>
          <b>
            第 {row.row} 行 · {labels[row.status]}
          </b>
          <p>{row.notes.join('。') || '本行没有可采用的源基因候选。请核实原始输入或更换行号。'}</p>
        </div>
      </div>
    )
  const selected = branches[chosen.source],
    target = selected?.targets[chosen.target]?.gene,
    gene = target || selected?.gene
  const height = 208 + Math.max(0, positions - 1) * 90
  const y = (n) => 96 + n * 90
  const unique = row.status === 'unique'
  return (
    <>
      <div className="gi-graph-top">
        <span>
          {unique ? '1 个源基因' : branches.length + ' 个源候选，待复核'}　·　{links} 条同源关联
        </span>
        <div>
          <button className="gi-link" aria-pressed={wide} onClick={() => setWide(!wide)}>
            {wide ? '适应宽度' : '放大'}
          </button>
          <ChartExport chart={figure} name={'Row-' + row.row} />
        </div>
      </div>
      {!wide && <NarrowMap row={row} branches={branches} chosen={chosen} choose={choose} />}
      <div className={'gi-map-scroll' + (wide ? ' gi-zoom' : '')}>
        <svg
          ref={figure}
          className="gi-map"
          fontFamily={font}
          viewBox={'0 0 702 ' + height}
          role="group"
          aria-label={'第 ' + row.row + ' 行基因与同源关系图'}
        >
          <title>{row.input + ' · 匹配与人鼠关系'}</title>
          <desc>{attribution}</desc>
          <rect width="702" height={height} fill="#f6faff" rx="12" />
          {['原始输入', unique ? '标准基因' : '源基因候选', '对侧同源候选'].map((t, i) => (
            <text key={i} x={[20, 256, 494][i]} y="29" fontSize="13" fontWeight="650" fill="#405f8f">
              {t}
            </text>
          ))}
          <path d="M19 42H682" stroke="#dbe8fc" />
          {branches.map((b, i) => (
            <g key={b.gene.accession}>
              <Curve from={188} to={256} y1={y(center)} y2={y(b.y)} active={chosen.source === i} />
              {b.targets.map((t, j) => (
                <Curve
                  key={j}
                  from={440}
                  to={494}
                  y1={y(b.y)}
                  y2={y(t.y)}
                  active={chosen.source === i && (chosen.target === -1 || chosen.target === j)}
                  other
                />
              ))}
            </g>
          ))}
          <LinkNode
            x={20}
            y={y(center)}
            width={168}
            title={row.input}
            id={'原行 ' + row.row + ' · ' + (speciesNames[row.species] || '未指定')}
            desc={labels[row.status]}
            tone="cyan"
            active
            hint={row.input}
          />
          {branches.map((b, i) => (
            <g key={b.gene.accession}>
              <LinkNode
                x={256}
                y={y(b.y)}
                width={184}
                title={b.gene.symbol}
                id={b.gene.accession}
                desc={b.species + ' · ' + b.evidence}
                active={chosen.source === i}
                choose={() => choose({ source: i, target: -1 })}
              />
              {!b.targets.length && (
                <text x="510" y={y(b.y) + 4} fontSize="13" fill="#657d9e">
                  当前快照未收录
                </text>
              )}
              {b.targets.map((t, j) => (
                <LinkNode
                  key={t.gene.accession}
                  x={494}
                  width={188}
                  y={y(t.y)}
                  title={t.gene.symbol}
                  id={t.gene.accession}
                  desc={b.other + ' · 组 ' + t.gene.groups.join(', ')}
                  active={chosen.source === i && chosen.target === j}
                  tone="purple"
                  choose={() => choose({ source: i, target: j })}
                />
              ))}
            </g>
          ))}
          <path d={'M19 ' + (height - 56) + 'H682'} stroke="#dbe8fc" />
          <text x="20" y={height - 34} fontSize="11.5" fill="#436489">
            {manifest.snapshot}　·　{unique ? '同源组关联不代表功能等价' : '多候选未消歧，请核对权威编号'}
          </text>
          <text x="20" y={height - 15} fontSize="10.6" fill="#526d93">
            {credit} · 标识筛选与合并
          </text>
        </svg>
      </div>
      <article className="gi-profile" aria-live="polite">
        {!gene ? (
          <>
            <h3>请核对源基因候选</h3>
            <p>原始输入有 {branches.length} 个候选。点击节点可以对照证据，结果仍保留所有候选。</p>
          </>
        ) : (
          <>
            <header>
              <div>
                <small>
                  {target ? '同源候选' : unique ? '输入侧' : '待核候选'} · {speciesNames[gene.species]}
                </small>
                <h3>{gene.symbol}</h3>
                <IdentityCard gene={gene} ambiguous={!unique} from={target ? selected.gene : null} />
                <a href={gene.url} target="_blank" rel="noreferrer">
                  {gene.accession}
                  <I n="link" size={13} />
                </a>
              </div>
            </header>
            <p>{gene.name}</p>
            <dl>
              {[
                ['NCBI Gene', gene.entrez],
                ['Ensembl', gene.ensembl],
                ['UniProt', gene.uniprot],
                target
                  ? ['MGI 同源组', target.groups]
                  : ['匹配依据', gene.evidence.map((e) => basis[e.via] + ' · ' + e.value)],
              ].map(([key, vals]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{vals.length ? vals.join(' / ') : '未收录'}</dd>
                </div>
              ))}
            </dl>
            <small>
              {target
                ? '源基因 ' +
                  selected.gene.symbol +
                  ' · ' +
                  selected.gene.accession +
                  '。同源关系不代表功能等价。'
                : '点选图中基因查看对应编号。'}
              {row.notes.length ? ' ' + row.notes.join('。') : ''}
            </small>
          </>
        )}
      </article>
    </>
  )
}

export function RelationMap({ items, selected, setSelected }) {
  let pos = items.findIndex((x) => x.row === selected)
  if (pos < 0) pos = 0
  const row = items[pos]
  const options = items.length <= 300 ? items : items.slice(Math.max(0, pos - 100), pos + 101)
  function go(i) {
    if (items[i]) setSelected(items[i].row)
  }
  return (
    <div className="gi-map-pane">
      <div className="gi-map-control">
        <button className="gi-icon" aria-label="上一条输入" disabled={!pos} onClick={() => go(pos - 1)}>
          <I n="left" />
        </button>
        <select
          title={items.length > 300 ? '下拉显示附近的行，可输入序号跳转' : '选择要查看的原始行'}
          aria-label="选择原始行"
          value={row.row}
          onChange={(e) => setSelected(+e.target.value)}
        >
          {options.map((r) => (
            <option key={r.row} value={r.row}>
              第 {r.row} 行　{short(r.input || '（空值）', 34)} · {labels[r.status]}
            </option>
          ))}
        </select>
        <button
          className="gi-icon"
          aria-label="下一条输入"
          disabled={pos >= items.length - 1}
          onClick={() => go(pos + 1)}
        >
          <I n="right" />
        </button>
        <span>
          {fmt(pos + 1)} / {fmt(items.length)}
        </span>
        {items.length > 300 && (
          <label className="gi-jump">
            跳至第{' '}
            <input
              key={pos}
              aria-label="跳至当前筛选中的第几条"
              type="number"
              min="1"
              max={items.length}
              defaultValue={pos + 1}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  e.target.blur()
                }
              }}
              onBlur={(e) => {
                const n = Number(e.target.value)
                if (Number.isInteger(n) && n >= 1 && n <= items.length) go(n - 1)
                else e.target.value = pos + 1
              }}
            />{' '}
            条
          </label>
        )}
      </div>
      <MapRow key={row.row} row={row} />
    </div>
  )
}
