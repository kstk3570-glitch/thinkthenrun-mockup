import { backtest, type Candle, type Settings } from '../trading/engine'
import type { CandleRun } from '../motion/candles'

const BAR = 900000

/** 소개 화면용으로 지어낸 시세입니다. 실제 시장 가격이 아닙니다. */
const sampleCandles: Candle[] = (() => {
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const out: Candle[] = []
  let price = 100
  for (let i = 0; i < 96; i++) {
    const open = price
    price += Math.sin(i * 0.19) * 0.95 + Math.sin(i * 0.071 + 1) * 0.55 + (random() - 0.5) * 2.4
    out.push({ time: (i + 1) * BAR, open, close: price })
  }
  return out
})()

const average = (end: number, period: number) => {
  let sum = 0
  for (let i = end - period + 1; i <= end; i++) sum += sampleCandles[i].close
  return sum / period
}

/** 실험실과 같은 계산 코드로 이동평균 교차를 돌립니다. */
export function trySample(fast: number, slow: number) {
  const settings: Settings = { initial: 1000, allocation: 100, fast, slow, strategy: 'sma' }
  const { portfolio, equity } = backtest(sampleCandles, settings)
  const hold = sampleCandles[sampleCandles.length - 1].close / sampleCandles[0].open - 1
  const run: CandleRun = {
    candles: sampleCandles,
    fills: portfolio.fills,
    lines: [fast, slow].map((period) => sampleCandles.map((_, i) => average(i, Math.min(period, i + 1))))
  }
  return { ...run, fast, slow, result: equity / 1000 - 1, hold }
}
