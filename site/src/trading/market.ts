import type { Candle } from './engine'
import type { ChartCandle } from './tricore'

export type Symbol = 'BTCUSDT' | 'ETHUSDT'

export async function getChartCandles(symbol: Symbol, signal: AbortSignal): Promise<ChartCandle[]> {
  const response = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=15m&limit=500`, { signal })
  if (!response.ok) throw new Error(`Binance 시세 응답 오류 (${response.status})`)
  const rows: unknown = await response.json()
  if (!Array.isArray(rows)) throw new Error('시세 형식 오류')
  const candles = rows.flatMap((row: unknown) => {
    if (!Array.isArray(row) || row.length < 7) return []
    const time = Number(row[0]), open = Number(row[1]), high = Number(row[2]), low = Number(row[3]), close = Number(row[4]), end = Number(row[6])
    return [time, open, high, low, close, end].every(Number.isFinite) && low > 0 &&
      high >= Math.max(open,close) && low <= Math.min(open,close) && end < Date.now()
      ? [{ time, open, high, low, close }] : []
  }).sort((a, b) => a.time - b.time)
  if (!candles.length || Date.now() - candles[candles.length - 1].time > 1800000 ||
    candles.some((c,i) => i > 0 && c.time-candles[i-1].time !== 900000)) throw new Error('오래되었거나 누락된 시세')
  return candles
}

export async function getCandles(symbol: Symbol, signal: AbortSignal): Promise<Candle[]> {
  return (await getChartCandles(symbol, signal)).map(({time,open,close}) => ({time,open,close}))
}
