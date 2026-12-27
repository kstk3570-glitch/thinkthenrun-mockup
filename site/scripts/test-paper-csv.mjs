import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const ts = createRequire(import.meta.url)('typescript')
const source = readFileSync(new URL('../src/trading/paperCsv.ts', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText
const exports = {}
runInNewContext(compiled, { exports })
const fills = [
  { time: 900000, side: 'sell', quantity: 0.01, price: 100, fee: 0.001, realized: 2 },
  { time: 0, side: 'buy', quantity: 0.01, price: 90, fee: 0.0009 }
]
const csv = exports.paperFillsCsv('BTCUSDT', fills)
assert.ok(csv.includes('"1970-01-01T00:00:00.000Z","buy","0.01","90","0.0009",""'))
assert.ok(csv.indexOf('"buy"') < csv.indexOf('"sell"'))
assert.equal(fills[0].side, 'sell')
assert.ok(csv.endsWith('\r\n'))
assert.equal(exports.paperFillsCsv('BTCUSDT', []).split('\r\n').length, 2)
assert.ok(exports.paperFillsCsv('A"B', fills).includes('"A""B"'))
console.log('Paper CSV tests passed')
