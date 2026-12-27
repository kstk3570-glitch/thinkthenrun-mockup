import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const source = await readFile(new URL('../src/trading/engine.ts', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText
const engine = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
const settings = { initial: 1000, allocation: 25, fast: 2, slow: 3 }
const candles = [5, 4, 3, 2, 4, 7, 8, 4, 2, 1].map((close, i) => ({ time: (i + 1) * 900000, open: close, close }))
let portfolio = engine.createPortfolio(settings.initial)
for (let i = 0; i < candles.length; i++) portfolio = engine.step(portfolio, candles, i, settings)
assert.equal(portfolio.fills.length, 2)
assert.equal(portfolio.fills[0].side, 'sell')
assert.equal(portfolio.quantity, 0)
assert.ok(portfolio.fills.every(f => f.fee > 0))
assert.equal(engine.step(portfolio, candles, candles.length - 1, settings), portfolio)
const result = engine.backtest(candles, settings)
assert.equal(result.equity, portfolio.cash)
assert.ok(result.drawdown >= 0)
assert.equal(engine.backtest([], settings).equity, settings.initial)
console.log('Trading engine tests passed')
