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
  // 봉이 바뀌는 순간의 응답 지연과 컴퓨터 시계 오차를 2분까지 봐줍니다.
  if (!candles.length || Date.now() - candles[candles.length - 1].time > 1920000 ||
    candles.some((c,i) => i > 0 && c.time-candles[i-1].time !== 900000)) throw new Error('오래되었거나 누락된 시세')
  return candles
}

/** 지금 거래되는 가격. 손익 표시에만 쓰고 매매 판단에는 쓰지 않습니다. */
export async function getPrice(symbol: Symbol, signal: AbortSignal): Promise<number> {
  const response = await fetch(`https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`, { signal })
  if (!response.ok) throw new Error(`Binance 시세 응답 오류 (${response.status})`)
  const price = Number(((await response.json()) as { price?: unknown }).price)
  if (!(price > 0)) throw new Error('시세 형식 오류')
  return price
}
