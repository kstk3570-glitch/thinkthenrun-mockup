import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const load = async (name) => {
  const source = await readFile(new URL(`../src/trading/${name}.ts`, import.meta.url), 'utf8')
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
}
const engine = await load('engine'), { summarize } = await load('trades')
const settings = { initial: 1000, allocation: 25, fast: 2, slow: 3 }
const closes = [5, 4, 3, 2, 4, 7, 8, 4, 2, 1, 3, 6, 9, 10, 11]
const candles = closes.map((close, i) => ({ time: (i + 1) * 900000, open: close, close }))

assert.deepEqual(summarize(engine.createPortfolio(1000), 1000, 5).trades, [])
let portfolio = engine.createPortfolio(1000), sawOpen = false, sawClosed = false
candles.forEach((c, i) => {
  portfolio = engine.step(portfolio, candles, i, settings)
  const s = summarize(portfolio, 1000, c.close)
  // 거래별 손익의 합은 언제나 평가 자산의 변화와 같아야 합니다.
  assert.ok(Math.abs(s.equity - (portfolio.cash + portfolio.quantity * c.close)) < 1e-9)
  assert.equal(s.trades.some((t) => t.open), portfolio.quantity > 0)
  sawOpen ||= s.trades.some((t) => t.open)
  sawClosed ||= s.closed > 0
})
assert.ok(sawOpen && sawClosed)
const s = summarize(portfolio, 1000, 11)
assert.equal(s.trades.length, 2)
assert.equal(s.trades[0].id, 2)
assert.ok(s.trades[0].open && s.trades[0].profit > 0)
assert.ok(!s.trades[1].open && s.trades[1].profit < 0 && s.wins === 0)
console.log('Trade monitor tests passed')
