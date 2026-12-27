import type { Candle } from './engine'

export type Symbol = 'BTCUSDT' | 'ETHUSDT'

export async function getCandles(symbol: Symbol, signal: AbortSignal): Promise<Candle[]> {
  const response = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=15m&limit=500`, { signal })
  if (!response.ok) throw new Error(`Binance 시세 응답 오류 (${response.status})`)
  const rows: unknown = await response.json()
  if (!Array.isArray(rows)) throw new Error('시세 형식 오류')
  const candles = rows.flatMap((row: unknown) => {
    if (!Array.isArray(row) || row.length < 7) return []
    const time = Number(row[0]), open = Number(row[1]), close = Number(row[4]), end = Number(row[6])
    return [time, open, close, end].every(Number.isFinite) && open > 0 && close > 0 && end < Date.now()
      ? [{ time, open, close }] : []
  }).sort((a, b) => a.time - b.time)
  if (!candles.length || Date.now() - candles[candles.length - 1].time > 1800000) throw new Error('오래된 시세')
  return candles
}
