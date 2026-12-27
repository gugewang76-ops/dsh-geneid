import React, { useState } from 'react'
import { I } from './icons.jsx'
import manifest from '../data/manifest.json'
export const credit = 'HGNC · CC0     /     MGI · The Jackson Laboratory · CC BY 4.0'
export const attribution =
  manifest.snapshot +
  ' | HGNC (CC0). Mouse Genome Informatics, The Jackson Laboratory. Filtered and combined identifiers and homology groups. CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · https://www.informatics.jax.org/'
export const font = 'Segoe UI, Microsoft YaHei, PingFang SC, Arial, sans-serif'
export const short = (str, max = 16) => {
  let n = 0,
    out = ''
  for (const c of str) {
    n += c.charCodeAt(0) > 255 ? 1.9 : 1
    if (n > max) return out + '…'
    out += c
  }
  return out
}
function exportFile(blob, name) {
  const href = URL.createObjectURL(blob),
    a = document.createElement('a')
  a.href = href
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(href), 30000)
}
async function saveFigure(el, format, base) {
  const clone = el.cloneNode(true)
  const { width, height } = el.viewBox.baseVal
  clone.setAttribute('width', width)
  clone.setAttribute('height', height)
  clone.removeAttribute('class')
  clone.removeAttribute('style')
  for (const node of clone.querySelectorAll('[tabindex]')) {
    node.removeAttribute('aria-pressed')
    node.removeAttribute('aria-label')
    node.removeAttribute('tabindex')
    node.removeAttribute('role')
    node.removeAttribute('style')
  }
  const svg = new Blob([new XMLSerializer().serializeToString(clone)], {
    type: 'image/svg+xml;charset=utf-8',
  })
  const filename =
    'GeneID-' + base + '-' + new Date().toISOString().replace(/\D/g, '').slice(0, 17) + '.' + format
  if (format === 'svg') return exportFile(svg, filename)
  const scale = Math.min(2.5, 12000 / height)
  if (scale < 1) throw Error('图形较长，请改用 SVG 保存完整关系。')
  const url = URL.createObjectURL(svg)
  try {
    const img = new Image()
    await new Promise((res, rej) => {
      img.onload = res
      img.onerror = () => rej(Error('渲染失败，请使用 SVG。'))
      img.src = url
    })
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(width * scale)
    canvas.height = Math.ceil(height * scale)
    const brush = canvas.getContext('2d')
    brush.fillStyle = 'white'
    brush.fillRect(0, 0, canvas.width, canvas.height)
    brush.drawImage(img, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((res) => canvas.toBlob(res, 'image/png'))
    if (!blob) throw Error('生成图片失败，请改用 SVG。')
    exportFile(blob, filename)
  } finally {
    URL.revokeObjectURL(url)
  }
}
export function ChartExport({ chart, name }) {
  const [error, setError] = useState(''),
    [busy, setBusy] = useState(false)
  async function save(type) {
    setError('')
    setBusy(true)
    try {
      await saveFigure(chart.current, type, name)
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="gi-chart-save">
      {['svg', 'png'].map((t) => (
        <button
          key={t}
          onClick={() => save(t)}
          disabled={busy}
          aria-label={
            '下载' +
            (name === 'Summary' ? '概览' : name.startsWith('Card-') ? '身份卡' : '关系图') +
            ' ' +
            t.toUpperCase()
          }
          title={'下载 ' + t.toUpperCase() + ' 图片'}
        >
          <I n="download" size={14} />
          {t.toUpperCase()}
        </button>
      ))}
      {error && <small role="alert">{error}</small>}
    </div>
  )
}
