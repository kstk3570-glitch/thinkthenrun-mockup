import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/paperApi.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
const calls = []
runInNewContext(code, { exports, Date, fetch: (url, options) => { calls.push({ url, options }); return Promise.resolve({}) } })
await exports.fetchPaperLive('/paper-api/state')
await exports.fetchPaperLive('/paper-api/monitor?view=full', { signal: 'test' })
assert.match(calls[0].url, /^\/paper-api\/state\?_ts=\d+$/)
assert.match(calls[1].url, /&_ts=\d+$/)
assert.equal(calls[0].options.cache, 'no-store')
assert.equal(calls[1].options.signal, 'test')
console.log('Live paper polling tests passed')
