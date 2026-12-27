import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/tricore.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(code, { exports })
const candles = Array.from({length: 140}, (_,i) => ({time:i*900000, open:10, close:10, high:11, low:9}))
candles[4].high = 12
candles[5].high = 13
candles[7].high = 14
candles[8].low = 7
const options = {box:3, sell:1, buy:1, r:0}
const p = exports.triCore(candles, 'BTCUSDT', options)
assert.equal(p[3].top, null)
assert.equal(p[4].top, 11)
assert.equal(p[4].up, true)
assert.equal(p[5].up, false)
assert.equal(p[7].up, true)
assert.equal(p[8].down, true)
assert.equal(p[120].ma120, 10)
assert.equal(p[21].rDistance > 0, true)
assert.equal(exports.triCore(candles, 'BTCUSDT')[51].top !== null, true)
assert.equal(exports.triCore(candles, 'ETHUSDT')[41].top !== null, true)
assert.equal(exports.triCore(candles.slice(0, 10), 'BTCUSDT', options)[7].up, p[7].up)
assert.throws(() => exports.triCore(candles, 'BTCUSDT', {...options, box:-1}))
console.log('TriCore indicator tests passed')
