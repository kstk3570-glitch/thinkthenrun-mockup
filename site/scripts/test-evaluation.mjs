import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const source = await readFile(new URL('../src/trading/engine.ts', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText
const engine = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
const settings = { initial: 1000, allocation: 25, fast: 2, slow: 3 }
const candles = Array.from({ length: 30 }, (_, i) => ({
  time: (i+1)*900000, open: 100 + Math.sin(i/2)*10, close: 100 + Math.sin(i/2)*10
}))
const result = engine.evaluate(candles, settings)
assert.ok(result.training && result.validation)
assert.equal(result.training.bars + result.validation.bars, candles.length)
assert.ok(Math.abs(result.overall.strategyReturn - (engine.backtest(candles, settings).equity / 1000 - 1) * 100) < 1e-10)
const split = result.training.bars
const changed = candles.map((c, i) => i < split ? c : { ...c, open: c.open * 2, close: c.close * 2 })
assert.deepEqual(engine.evaluate(changed, settings).training, result.training)
assert.deepEqual(engine.evaluateWindow(changed, settings, 0, split), result.training)
const flat = Array.from({ length: 20 }, (_, i) => ({ time: (i+1)*900000, open: 100, close: 100 }))
const benchmark = engine.evaluate(flat, settings).overall
const expected = (750 + 250 / (100 * (1 + engine.slippage) * (1 + engine.feeRate)) * 100) / 1000
assert.ok(Math.abs(benchmark.holdReturn - (expected - 1) * 100) < 1e-10)
assert.equal(benchmark.strategyReturn, 0)
assert.equal(engine.evaluate(candles.slice(0, 6), settings).validation, null)
assert.throws(() => engine.evaluateWindow(candles, settings, 5, 5))
assert.throws(() => engine.evaluate(candles.filter((_, i) => i !== 10), settings))
assert.throws(() => engine.evaluate(candles, { ...settings, allocation: 101 }))
console.log('Backtest evaluation tests passed')
