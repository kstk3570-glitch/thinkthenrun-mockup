import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/backtestImport.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(code, { exports })
const window = { strategyReturn: 2, strategyDrawdown: 1, holdReturn: 3, trades: 4 }
const base = { id: 'a', version: 1, created: 0, start: 0, end: 900000, symbol: 'BTCUSDT',
  mode: 'history', settings: { initial: 1000, allocation: 25, fast: 7, slow: 25 },
  costs: { fee: 0.001, slippage: 0.0005 }, result: { overall: window } }
const parse = value => exports.parseBacktestReport(JSON.stringify(value))
assert.equal(parse(base).id, 'a')
assert.equal(parse({ ...base, mode: 'walk-forward', result: { folds: [{ validation: window }] } }).mode, 'walk-forward')
for (const change of [{ version: 2 }, { mode: ['history'] }, { end: 0 }, { settings: null },
  { result: {} }, { mode: 'walk-forward', result: { folds: [] } }, { costs: {} }]) {
  assert.throws(() => parse({ ...base, ...change }))
}
assert.throws(() => exports.parseBacktestReport('{'))
console.log('Backtest report preview tests passed')

assert.equal(exports.sameReportConditions(base, { ...base, id: 'b' }), true)
assert.equal(exports.sameReportConditions(base, { ...base, symbol: 'ETHUSDT' }), false)
assert.equal(exports.sameReportConditions(base, { ...base, settings: { ...base.settings, fast: 8 } }), false)
assert.equal(exports.sameReportConditions(base, { ...base, costs: { ...base.costs, fee: 0.002 } }), false)
