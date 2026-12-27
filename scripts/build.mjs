import { build } from 'esbuild'
import { readFileSync as read, writeFileSync as write, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, dirname } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { createEngine } from '../src/core.js'
const engine = createEngine(new URL('../data/', import.meta.url))
const check = await engine.resolve([{ row: 1, id: 'TP53' }], { species: 'human' })
if (check.rows[0].candidates[0]?.accession !== 'HGNC:11998') throw Error('数据自检失败')
const pkg = JSON.parse(read('package.json', 'utf8'))
for (const f of ['lib', 'build']) mkdirSync(f, { recursive: true })
const get = createRequire(import.meta.url)
const dir = (name, require = get) => dirname(require.resolve(name + '/package.json'))
let credits = read('scripts/credits.md', 'utf8')
for (const name of ['fflate', 'xmlchars', 'react', 'react-dom', 'scheduler']) {
  const root =
    name === 'xmlchars'
      ? dir(name, createRequire(get.resolve('saxes')))
      : name === 'scheduler'
        ? dir(name, createRequire(get.resolve('react-dom')))
        : join('node_modules', name)
  credits +=
    '\n## ' +
    name +
    ' ' +
    JSON.parse(read(join(root, 'package.json'))).version +
    '\n\n' +
    read(join(root, 'LICENSE'), 'utf8').replaceAll('\r', '') +
    '\n'
}
write('THIRD_PARTY.md', credits.trim() + '\n')
const icon = new Resvg(read('assets/icon.svg'), { fitTo: { mode: 'width', value: 256 } }).render().asPng()
write('assets/icon.png', icon)
const node = {
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node22',
  charset: 'utf8',
  legalComments: 'inline',
  alias: { fflate: 'fflate/browser' },
}
await build({ ...node, entryPoints: ['src/main.js'], outfile: 'index.js' })
await build({ ...node, entryPoints: ['src/node-worker.js'], outfile: 'lib/engine.js' })
const config = {
  bundle: true,
  write: false,
  platform: 'browser',
  target: 'es2022',
  format: 'iife',
  charset: 'utf8',
  legalComments: 'inline',
  minify: true,
  loader: { '.css': 'text', '.svg': 'dataurl' },
  define: { 'process.env.NODE_ENV': '"production"' },
}
async function browser(entry, overrides = {}) {
  return (await build({ ...config, entryPoints: ['src/' + entry], ...overrides })).outputFiles[0].text
}
config.define.__GENEID_WORKER__ = JSON.stringify(await browser('browser-worker.js'))
const client = await browser('client.jsx', { format: 'cjs', external: ['react'] })
const data = read('data/identities.tsv.gz').toString('base64')
const header = 'window.__ModuleLoader__.load({id:' + JSON.stringify(pkg.name) + ','
write(
  'lib/client.identities.js',
  header + 'chunk:"client.identities.js",factory:require=>({data:"' + data + '"})});\n',
)
const load = 'const __GENEID_LOAD__=()=>require.async("./client.identities.js").then(m=>m.data);'
write(
  'lib/client.js',
  header +
    'factory:require=>{var module={exports:{}};var exports=module.exports;' +
    load +
    client +
    ';return module.exports},meta:()=>({})});\n',
)
const preview = await browser('preview.jsx')
const esc = (s) => s.replace(/<\/script/gi, '<\\/script')
const security =
  "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; worker-src blob:; img-src data: blob:; base-uri 'none'; connect-src 'none'; form-action 'none'"
const markup = [
  '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
  '<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="' +
    security +
    '">',
  '<title>基因身份证 · GeneID ' +
    pkg.version +
    '</title><link rel="icon" href="data:image/png;base64,' +
    icon.toString('base64') +
    '">',
  '<style>html,body,#root{height:100%;width:100%;margin:0;overflow:hidden}</style></head><body><div id="root"></div>',
  '<script type="text/plain" id="gene-index">' +
    data +
    '</script><script type="text/plain" id="gene-credits">' +
    esc(credits) +
    '</script>',
  '<script>' + esc(preview) + '</script></body></html>',
].join('\n')
write('build/GeneID.html', markup)
console.log('Built ' + pkg.name + ' ' + pkg.version + ' · ' + engine.meta.snapshot)
