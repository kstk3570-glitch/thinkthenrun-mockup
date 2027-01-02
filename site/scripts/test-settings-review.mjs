import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { runInNewContext } from 'node:vm'
const require = createRequire(import.meta.url)
const ts = require('typescript')
const source = readFileSync(new URL('../src/components/SettingsReview.tsx', import.meta.url), 'utf8')
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText
const exports = {}
// 검증 함수만 쓰므로 화면용 모듈은 빈 값으로 둡니다.
runInNewContext(compiled, { exports, require: () => ({}) })
const valid = { symbol: 'BTCUSDT', initial: 1000, allocation: 25, fast: 7, slow: 25, risk_limit: 5 }
assert.equal(exports.validConfiguration(valid), true)
for (const change of [
  { symbol: 'OTHER' }, { initial: 0 }, { initial: Infinity }, { allocation: 101 },
  { allocation: NaN }, { risk_limit: 0 }, { risk_limit: 101 }, { fast: 1 },
  { fast: 25 }, { slow: 101 }, { fast: 2.5 }
]) assert.equal(exports.validConfiguration({ ...valid, ...change }), false)
assert.equal(exports.validConfiguration({ ...valid, symbol: 'ETHUSDT', fast: 2, slow: 100, risk_limit: 100 }), true)
console.log('Settings review validation passed')
