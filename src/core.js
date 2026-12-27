import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { createRuntime } from './engine.js'
export { species, speciesNames, labels, basis } from './engine.js'

export const sum = (data) => createHash('sha256').update(data).digest('hex')
export function createEngine(base) {
  const meta = JSON.parse(readFileSync(new URL('manifest.json', base), 'utf8'))
  return createRuntime(meta, () => {
    const bytes = readFileSync(new URL('identities.tsv.gz', base))
    if (sum(bytes) !== meta.sha256) throw Error('GeneID 索引校验失败，请重新安装完整包。')
    return gunzipSync(bytes, { maxOutputLength: 64 * 1024 * 1024 }).toString('utf8')
  })
}
