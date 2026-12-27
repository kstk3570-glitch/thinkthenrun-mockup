import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/backtestComparison.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(code, { exports })
const a = { overall: { strategyReturn: 2, strategyDrawdown: 3, holdReturn: 1, trades: 4 } }
const b = { folds: [
  { validation: { strategyReturn: 4, strategyDrawdown: 2, holdReturn: 2, trades: 2 } },
  { validation: { strategyReturn: 2, strategyDrawdown: 5, holdReturn: 4, trades: 3 } }
] }
const diff = exports.metricDifferences(a, b)
assert.equal(diff.return, 1)
assert.equal(diff.drawdown, 2)
assert.equal(diff.hold, 2)
assert.equal(diff.trades, 1)
assert.throws(() => exports.resultMetrics({ folds: [] }))
console.log('Backtest difference tests passed')
