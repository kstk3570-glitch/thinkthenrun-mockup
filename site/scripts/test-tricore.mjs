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

for (const symbol of ['BTCUSDT', 'ETHUSDT']) {
  const points = exports.triCore(market, symbol)
  const base = { initial: 1000, allocation: 25, fast: 10, slow: symbol === 'BTCUSDT' ? 50 : 40 }
  let kept = 0, dropped = 0
  market.forEach((c, i) => {
    assert.ok(Math.abs(engine.adx14(market, i) - points[i].adx) < 1e-9)
    const plain = engine.signal(market, i, { ...base, strategy: 'tricore' })
    const strong = engine.signal(market, i, { ...base, strategy: 'tricoreAdx' })
    assert.equal(strong, plain === 'buy' && points[i].adx < 25 ? null : plain)
    if (plain === 'buy') strong ? kept++ : dropped++
  })
  assert.ok(kept > 0 && dropped > 0)
}

// 볼린저: 평평하다 급락하면 매수, 평균 위로 돌아오면 매도
const bands = { initial: 1000, allocation: 25, fast: 2, slow: 20, strategy: 'bollinger' }
const bar = (close, i) => ({ time: (i + 1) * 900000, open: close, close, high: close + 1, low: close - 1 })
const dip = [...Array.from({ length: 30 }, (_, i) => 100 + (i % 2)), 90, 95, 102].map(bar)
assert.deepEqual([29, 30, 31, 32].map(i => engine.signal(dip, i, bands)).join(), [dip[29].close > 100.5 ? 'sell' : null, 'buy', null, 'sell'].join())
assert.equal(engine.signal(Array.from({ length: 30 }, () => 100).map(bar), 25, bands), null)

// 슈퍼트렌드: 오름세에서 한 번 사고, 꺾이면 한 번 팔며, 손절선은 추세 안에서 물러서지 않음
const trendRule = { initial: 1000, allocation: 25, fast: 3, slow: 10, strategy: 'supertrend' }
const hill = [...Array.from({ length: 20 }, () => 100), ...Array.from({ length: 30 }, (_, i) => 100 + i * 2), ...Array.from({ length: 30 }, (_, i) => 158 - i * 2)].map(bar)
const sides = hill.map((_, i) => engine.signal(hill, i, trendRule)).filter(Boolean)
assert.equal(sides.join(), 'buy,sell')
const trend = engine.superTrend(market, market.length - 1, trendRule)
for (let i = 12; i < market.length; i++) {
  const now = trend[i], before = trend[i - 1]
  assert.ok(now.up ? market[i].close >= now.line : market[i].close <= now.line)
  if (now.up === before.up) assert.ok(now.up ? now.line >= before.line : now.line <= before.line)
}
// 뒤에 오는 봉이 앞 신호를 바꾸지 않음
for (const strategy of ['bollinger', 'supertrend', 'tricoreAdx']) {
  const rule = { bollinger: bands, supertrend: trendRule, tricoreAdx: { ...trendRule, fast: 10, slow: 50, strategy } }[strategy]
  for (const i of [60, 200, 350]) assert.equal(engine.signal(market, i, rule), engine.signal(market.slice(0, i + 1), i, rule))
  assert.ok(engine.evaluate(market, rule).validation)
}
console.log('TriCore strategy tests passed')
