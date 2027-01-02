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

// 매매전략 TriCore는 표시기의 화살표와 같은 봉에서 매수해야 합니다.
const engineCode = ts.transpileModule(readFileSync(new URL('../src/trading/engine.ts', import.meta.url), 'utf8'),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const engine = {}
runInNewContext(engineCode, { exports: engine })
let seed = 7
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
let price = 100
const market = Array.from({ length: 500 }, (_, i) => {
  const open = price
  price += Math.sin(i / 17) * 0.4 + (random() - 0.5) * 2
  return { time: (i + 1) * 900000, open, close: price, high: Math.max(open, price) + random(), low: Math.min(open, price) - random() }
})
for (const [symbol, slow] of [['BTCUSDT', 50], ['ETHUSDT', 40]]) {
  const settings = { initial: 1000, allocation: 25, fast: 10, slow, strategy: 'tricore' }
  const points = exports.triCore(market, symbol)
  let buys = 0
  market.forEach((c, i) => {
    const point = points[i], side = engine.signal(market, i, settings)
    const stop = point.buyTrail !== null && c.low < point.buyTrail
    assert.equal(side, stop ? 'sell' : point.up ? 'buy' : null)
    if (side === 'buy') buys++
  })
  assert.ok(buys > 0)
  const { portfolio } = engine.backtest(market, settings)
  assert.ok(portfolio.fills.some(f => f.side === 'sell'))
  for (const fill of portfolio.fills) {
    // 신호 다음 봉 시가에 체결
    const i = market.findIndex(c => c.time === fill.time)
    assert.equal(engine.signal(market, i - 1, settings), fill.side)
  }
  assert.ok(engine.evaluate(market, settings).validation)
  assert.throws(() => engine.evaluate(market.map(({ time, open, close }) => ({ time, open, close })), settings))
}
console.log('TriCore strategy tests passed')
