import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/backtestCsv.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(code, { exports })
const base = { id: 'a', created: 0, symbol: 'BTCUSDT', start: 0, end: 900000,
  settings: { initial: 1000, allocation: 25, fast: 7, slow: 25 },
  costs: { fee: 0.001, slippage: 0.0005 }, metrics: { return: 2, drawdown: 1, hold: 3, trades: 4 } }
const csv = exports.backtestComparisonCsv([{ ...base, mode: 'history' }, { ...base, id: 'b', mode: 'walk-forward' }])
assert.equal(csv.split('\r\n').length, 4)
assert.ok(csv.includes('"end_exclusive_utc"'))
assert.ok(csv.includes('"1970-01-01T00:00:00.000Z"'))
assert.ok(csv.includes('"overall","2","1","3","4"'))
assert.ok(csv.includes('"fold_mean_return_max_drawdown_sum_trades"'))
assert.ok(exports.backtestComparisonCsv([{ ...base, id: 'a"b', mode: 'history' }]).includes('"a""b"'))
assert.equal(exports.backtestComparisonCsv([]).split('\r\n').length, 2)
console.log('Backtest comparison CSV tests passed')
