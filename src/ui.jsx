import React, { useEffect, useRef } from 'react'
import manifest from '../data/manifest.json'
import { speciesNames, basis, labels } from './engine.js'

import { I } from './icons.jsx'
import { IdentityCard } from './identity.jsx'
export { I }
export function Modal({ close }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="gi-dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <section className="gi-help">
        <header>
          <h2 id="gi-dialog-title">使用说明与数据来源</h2>
          <button className="gi-icon" aria-label="关闭说明" onClick={close} autoFocus>
            <I n="close" size={20} />
          </button>
        </header>
        <h3>如何核对</h3>
        <p>
          粘贴列表时每行放一个编号。混合物种建议用本地表格，首行为表头，每行用人、小鼠、9606 或 10090
          指明输入物种。物种留空时按上方选择核对，自动模式保留可能的人和小鼠结果。
        </p>
        <p>
          本地表格支持直接粘贴 Excel 多列区域或 CSV
          文本。可选择首行为列名或数据。无表头时按位置选择编号列和物种列。粘贴方式只识别文本，原始日期或公式格式需选择
          XLSX 文件复核。
        </p>
        <p>
          可用 TP53、HGNC:11998、MGI:98834、GeneID:7157、ENSG00000141510.18 或 P04637。纯数字默认按 NCBI Gene
          ID 查找，HGNC 或 MGI 专用列例外。Ensembl 版本、UniProt 异构体和条目名只保留输入，不验证其有效性。
        </p>
        <h3>结果怎么用</h3>
        <p>
          点选环形图、图例或横条筛选行，再用搜索框查源基因与同源编号。关系图可切换原始行，点选节点查看编号和证据。导出概览图始终统计全部输入，导出关系图只含当前行的全部候选。图中可能包含原始输入，分享前请核对。
        </p>
        <p>
          在候选详情中点“身份卡”，可单独保存 PNG 或
          SVG。“复制编号”仅采纳当前筛选内唯一匹配的源基因，可选择编号类型和去重方式。只有按下复制按钮才会写入剪贴板。
        </p>
        <p>
          只有唯一匹配才给出标准符号。多候选请按权威编号复核。日期、公式和疑似科学计数法需要回查原文。标记为未匹配只表示当前快照未命中。同源候选取自
          MGI 同源组，不能据此推断功能等价或作临床判断。
        </p>
        <p>
          工作表导入支持 UTF-8 CSV、TSV 或 XLSX，每次最多 12 MiB、10,000 行、256
          列。导出的七张表保留全部行与匹配依据，不受当前筛选影响。编号列和物种列外的原始列不会写入报告。
        </p>
        <h3>内置离线快照</h3>
        <ul>
          <li>
            人类　{manifest.human.toLocaleString('en-US')} 条 · HGNC {manifest.sources[0].date} ·{' '}
            <a href="https://www.genenames.org/about/license/" target="_blank" rel="noreferrer">
              CC0
            </a>
          </li>
          <li>
            小鼠　{manifest.mouse.toLocaleString('en-US')} 条 · MGI {manifest.sources[1].date} ·{' '}
            <a
              href="https://www.informatics.jax.org/mgihome/other/copyright.shtml"
              target="_blank"
              rel="noreferrer"
            >
              CC BY 4.0
            </a>
          </li>
          <li>
            {manifest.groups.toLocaleString('en-US')} 个人鼠同源组，含{' '}
            {manifest.multiGroups.toLocaleString('en-US')} 个多成员组。
          </li>
        </ul>
        <p>
          数据来自 HUGO Gene Nomenclature Committee 及 Mouse Genome Informatics, The Jackson
          Laboratory，经筛选、合并和压缩。
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            署名许可
          </a>
          。处理过程在当前窗口本地完成，不向模型传送输入。点击数据库链接时会打开相应外部站点。离开前请先导出。
        </p>
        <small>GeneID 0.2.1 · 仅供科研核对</small>
      </section>
    </dialog>
  )
}
const join = (xs) => (xs?.length ? xs.join(' · ') : '—')
export const group = (r) => (['unique', 'ambiguous', 'unmatched'].includes(r.status) ? r.status : 'blocked')
export function RowDetail({ row, onMap }) {
  const items = row.candidates
  return (
    <section className="gi-detail" aria-label={'原行 ' + row.row + ' 详情'}>
      <div className="gi-notices">
        <strong>原行 {row.row}</strong>
        {!!items.length && (
          <button className="gi-link" onClick={onMap}>
            <I n="graph" size={15} />
            查看关系图
          </button>
        )}
        {row.duplicateOf && <span>与第 {row.duplicateOf} 行输入相同</span>}
        {row.sameGeneAs && <span>与第 {row.sameGeneAs} 行为同一基因</span>}
        {row.notes.map((n, i) => (
          <span key={i}>{n}</span>
        ))}
        {!items.length && (
          <span>
            {{
              date: '请核查日期格式与原始文件，不能从日期推断基因。',
              formula: '请先在原表核实公式，再粘贴值。',
              empty: '请补全这一行。',
              error: '请更正错误单元格。',
              unmatched: '当前快照未收录，建议检查拼写、物种和输入类型。',
              species: '只支持人和小鼠。',
              conflict: '请核对指定物种、行内物种与编号。',
              invalid: '单个标识符不得超过 160 个字符。',
            }[row.status] || ''}
          </span>
        )}
      </div>
      {items.map((g) => (
        <article className="gi-identity" key={g.accession}>
          <header>
            <span className="gi-species">{speciesNames[g.species]}</span>
            <b>{g.symbol}</b>
            <IdentityCard gene={g} ambiguous={row.status === 'ambiguous'} />
            <a href={g.url} target="_blank" rel="noreferrer">
              {g.accession} <I n="link" size={13} />
            </a>
          </header>
          <div className="gi-name">
            {g.name} · {g.type}
          </div>
          <dl>
            {[
              ['匹配依据', g.evidence.map((x) => basis[x.via] + ' · ' + x.value).join(' / ')],
              ['NCBI Gene', join(g.entrez)],
              ['Ensembl', join(g.ensembl)],
              ['UniProt', join(g.uniprot)],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="gi-homologs">
            <span>{g.species === 'human' ? '小鼠' : '人类'}同源候选</span>
            {!g.homologs.length && <em>快照未收录</em>}
            {g.homologs.map((x) => (
              <a
                rel="noreferrer"
                target="_blank"
                title={'MGI 同源组 ' + x.groups.join(' / ')}
                key={x.accession}
                href={x.url}
              >
                <b>{x.symbol}</b> {x.accession}
                <I n="link" size={12} />
              </a>
            ))}
          </div>
        </article>
      ))}
      {row.excluded?.length > 0 && (
        <small>
          已排除物种不符的候选　{row.excluded.map((c) => c.symbol + ' · ' + c.accession).join(' / ')}
        </small>
      )}
    </section>
  )
}
export function ResultLine({ row, active, toggle, onMap }) {
  const c = row.candidates[0]
  const status = group(row)
  const target = status === 'unique' ? c.homologs.map((h) => h.symbol) : []
  return (
    <li className={active ? 'gi-active' : ''}>
      <button onClick={toggle} className="gi-gridrow" aria-expanded={active}>
        <span className="gi-number">{row.row}</span>
        <span className="gi-inputvalue" title={row.input}>
          {row.input || '（空）'}
        </span>
        <span>
          <span className={'gi-chip gi-' + status}>
            {{
              unique: '唯一',
              ambiguous: '多候选',
              unmatched: '未匹配',
              namespace: '类型冲突',
              multiple: '多编号',
              number: '数字待核',
            }[row.status] || labels[row.status]}
          </span>
        </span>
        <span className="gi-match">
          {status === 'unique' ? (
            <>
              <b>{c.symbol}</b>
              <small>{c.accession}</small>
            </>
          ) : status === 'ambiguous' ? (
            <span className="gi-candidates">{row.candidates.length} 个候选</span>
          ) : (
            '—'
          )}
        </span>
        <span className="gi-target" title={target.join('、')}>
          {target.length
            ? target.slice(0, 2).join('、') + (target.length > 2 ? ' 等 ' + target.length + ' 个' : '')
            : status === 'unique'
              ? '未收录'
              : '—'}
        </span>
        <I n={active ? 'down' : 'right'} />
      </button>
      {active && <RowDetail row={row} onMap={onMap} />}
    </li>
  )
}
