import React, { useMemo, useState } from 'react'
import { Popover } from './identity.jsx'
import { I } from './icons.jsx'
import { tablePlan, maxPaste } from './paste.js'

export function PasteSheet({ seed, close, apply }) {
  const [text, setText] = useState(seed.text),
    [chosen, choose] = useState(seed.format || 'auto')
  const [overflow, warn] = useState(false)
  const [headerless, firstIsData] = useState(!!seed.headerless)
  const plan = useMemo(() => tablePlan(text, chosen, headerless), [text, chosen, headerless])
  function accept() {
    if (overflow || plan.error) return
    apply(
      new File([plan.content], plan.name, {
        type: plan.format === 'tsv' ? 'text/tab-separated-values' : 'text/csv',
      }),
      { text: plan.content, format: chosen, headerless },
    )
  }
  return (
    <Popover title="粘贴表格区域" close={close} focusInput>
      <p>从 Excel 复制多列区域，或粘贴 CSV 文本。请确认第一行是列名还是数据。</p>
      <textarea
        className="gi-grid-text"
        aria-label="带表头的表格内容"
        spellCheck={false}
        wrap="off"
        placeholder={'基因编号\t物种\nTP53\t人\nP02340\t小鼠'}
        value={text}
        onChange={(event) => {
          const value = event.target.value
          warn(value.length > maxPaste)
          if (value.length <= maxPaste) setText(value)
        }}
      />
      <div className="gi-grid-actions">
        <div className="gi-toggle" role="group" aria-label="首行用途">
          <button aria-pressed={!headerless} onClick={() => firstIsData(false)}>
            首行是列名
          </button>
          <button aria-pressed={headerless} onClick={() => firstIsData(true)}>
            首行是数据
          </button>
        </div>
        <div className="gi-toggle" role="group" aria-label="表格分隔符">
          {[
            ['auto', '自动'],
            ['tsv', '制表符'],
            ['csv', '逗号'],
          ].map(([kind, title]) => (
            <button key={kind} aria-pressed={chosen === kind} onClick={() => choose(kind)}>
              {title}
            </button>
          ))}
        </div>
        {text || overflow ? (
          <button
            className="gi-link"
            onClick={() => {
              setText('')
              warn(false)
            }}
          >
            清空内容
          </button>
        ) : (
          <button
            className="gi-link"
            onClick={() => {
              choose('auto')
              firstIsData(false)
              setText('基因编号\t物种\nTP53\t人\nP02340\t小鼠\nINS\t人')
            }}
          >
            试用人鼠示例
          </button>
        )}
      </div>
      <div
        role="status"
        className={
          'gi-grid-hint' +
          ((text && plan.error) || overflow || (!headerless && plan.possibleData) ? ' gi-grid-warning' : '')
        }
      >
        <I n={plan.error || overflow || (!headerless && plan.possibleData) ? 'info' : 'check'} />
        {overflow
          ? '本次粘贴超过 4,194,304 个字符。已保留之前的内容，请拆分或选择原文件。'
          : plan.error || (
              <span>
                {headerless
                  ? '第 1 行将参与核对'
                  : plan.possibleData
                    ? '首行看起来像数据，当前将跳过此行，请确认'
                    : '首行表头 · 数据从第 2 行开始'}{' '}
                · {plan.format === 'tsv' ? '制表符' : '逗号'}
                <b>{plan.preview}</b>
              </span>
            )}
      </div>
      <p>只处理粘贴后可见的文本。若要识别原始公式或日期单元格，请直接选择 XLSX 文件。</p>
      <footer>
        <button className="gi-link" onClick={close}>
          取消
        </button>
        <button className="gi-copy" disabled={!!plan.error || overflow} onClick={accept}>
          {headerless ? '按列位置选择' : '识别表头并选列'} <I n="arrow" />
        </button>
      </footer>
    </Popover>
  )
}
