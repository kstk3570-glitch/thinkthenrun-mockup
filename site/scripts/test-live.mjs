import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import ts from 'typescript'

const source = await readFile(new URL('../src/trading/live.ts', import.meta.url), 'utf8')
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText
const live = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'))
// 2027-01-02에 Binance 실시간 연결에서 실제로 받은 알림
const tick = live.parseTick('{"e":"kline","E":1798850544014,"s":"BTCUSDT","k":{"t":1798849800000,"T":1798850699999,"s":"BTCUSDT","i":"15m","o":"46689.14000000","c":"46634.50000000","h":"46818.17000000","l":"46582.61000000","v":"347.59894000","x":false}}')
assert.deepEqual(tick, { time: 1798849800000, open: 46689.14, high: 46818.17, low: 46582.61, close: 46634.5, volume: 347.59894 })
assert.equal(live.parseTick('{"result":null}'), null)
assert.equal(live.parseTick('깨진 값'), null)
const bars = live.parseBars([[1798848900000, '46700', '46750', '46600', '46689.14', '10', 1798849799999]])
const added = live.mergeBar(bars, tick)
assert.equal(added.length, 2)
const moved = live.mergeBar(added, { ...tick, close: 46641.41 })
assert.equal(moved.length, 2)
assert.equal(moved[1].close, 46641.41)
assert.deepEqual(live.mergeBar(moved, { ...tick, time: 1 }), moved)
let many = bars
for (let i = 1; i <= 300; i++) many = live.mergeBar(many, { ...tick, time: tick.time + i * 900000 })
assert.equal(many.length, 150)
assert.throws(() => live.parseBars({ code: -1121 }))
assert.equal(live.streamUrl('BTCUSDT', '15m'), 'wss://stream.binance.com:9443/ws/btcusdt@kline_15m')
console.log('Live chart tests passed')
