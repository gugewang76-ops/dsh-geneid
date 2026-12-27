import { gunzipSync } from 'fflate'
import manifest from '../data/manifest.json'
import { createRuntime } from './engine.js'
import { analyze, inspect } from './jobs.js'
import { report, template } from './report.js'
async function digest(bytes) {
  if (!self.crypto?.subtle)
    throw Error('当前窗口不支持校验离线库，请在 DSH 本机窗口或安全的本地浏览器中打开。')
  const raw = new Uint8Array(await self.crypto.subtle.digest('SHA-256', bytes))
  return Array.from(raw, (c) => c.toString(16).padStart(2, '0')).join('')
}
async function unpack(payload) {
  const raw = atob(payload),
    bytes = new Uint8Array(raw.length)
  for (let i = 0; i < bytes.length; i++) bytes[i] = raw.charCodeAt(i)
  if ((await digest(bytes)) !== manifest.sha256) throw Error('数据快照不完整，请重新安装基因身份证。')
  return new TextDecoder('utf-8', { fatal: true }).decode(gunzipSync(bytes))
}
self.onmessage = async ({ data: request }) => {
  try {
    const { mode, source, options, result } = request
    if (mode === 'template' || mode === 'export') {
      const bytes = mode === 'template' ? template() : report(result.data, manifest, result.info)
      self.postMessage({ bytes }, [bytes.buffer])
    } else if (mode === 'inspect') {
      self.postMessage({ metadata: inspect(source.bytes, options, true) })
    } else if (mode === 'run') {
      const engine = createRuntime(manifest, () => unpack(request.index))
      const hash = await digest(source.bytes ?? new TextEncoder().encode(source.text))
      self.postMessage({ result: await analyze(engine, source, options, hash) })
    } else throw Error('无法识别的操作。')
  } catch (e) {
    self.postMessage({ error: e.message || '处理未完成，请检查文件。' })
  }
}
