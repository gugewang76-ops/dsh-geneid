import { parentPort, workerData } from 'node:worker_threads'
import { createEngine, sum } from './core.js'
import { analyze, inspect } from './jobs.js'
import { report } from './report.js'
const { source, options, preview } = workerData
try {
  if (preview) parentPort.postMessage({ table: inspect(source.bytes, options) })
  else {
    const engine = createEngine(new URL('../data/', import.meta.url))
    const { data, info } = await analyze(engine, source, options, sum(source.bytes))
    const content = report(data, engine.meta, info)
    parentPort.postMessage({ content, snapshot: data.snapshot, summary: data.summary }, [content.buffer])
  }
} catch (e) {
  parentPort.postMessage({ error: e.message || 'GeneID 未能处理该文件。' })
}
