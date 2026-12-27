import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/backtestReport.ts', import.meta.url), 'utf8')
const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(code, { exports })
const record = { id: 'child', parent_id: 'parent', version: 1, settings: { fast: 7, slow: 25 },
  costs: { fee: 0.001, slippage: 0.0005 }, result: { folds: [{ training: { trades: 2 }, validation: { trades: 1 } }] } }
const json = exports.backtestReportJson(record)
assert.deepEqual(JSON.parse(json), record)
assert.ok(json.endsWith('\n'))
assert.equal(record.parent_id, 'parent')
console.log('Backtest report JSON tests passed')
