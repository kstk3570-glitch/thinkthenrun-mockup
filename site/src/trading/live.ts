import type { Symbol } from './market'

export type LiveBar = { time: number; open: number; high: number; low: number; close: number; volume: number }
export type Interval = '1m' | '15m' | '1h' | '1d'

const valid = (b: LiveBar) => Object.values(b).every(Number.isFinite) && b.low > 0 && b.high >= b.low && b.volume >= 0

/** 아직 마감되지 않은 봉까지 포함해 가져옵니다. */
export async function getLiveBars(symbol: Symbol, interval: Interval, signal: AbortSignal): Promise<LiveBar[]> {
  const response = await fetch(`https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=150`, { signal })
  if (!response.ok) throw new Error(`Binance 시세 응답 오류 (${response.status})`)
  return parseBars(await response.json())
}

export function parseBars(rows: unknown): LiveBar[] {
  if (!Array.isArray(rows)) throw new Error('시세 형식 오류')
  const bars = rows.flatMap((row: unknown) => {
    if (!Array.isArray(row)) return []
    const [time, open, high, low, close, volume] = row.slice(0, 6).map(Number)
    const bar = { time, open, high, low, close, volume }
    return valid(bar) ? [bar] : []
  })
  if (!bars.length) throw new Error('시세 형식 오류')
  return bars
}

export const streamUrl = (symbol: Symbol, interval: Interval) =>
  `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${interval}`

/** 실시간 연결이 보내는 봉 하나. 다른 알림이나 깨진 값이면 null입니다. */
export function parseTick(data: unknown): LiveBar | null {
  try {
    const k = JSON.parse(String(data))?.k
    if (!k) return null
    const bar = { time: Number(k.t), open: Number(k.o), high: Number(k.h), low: Number(k.l), close: Number(k.c), volume: Number(k.v) }
    return valid(bar) ? bar : null
  } catch { return null }
}

/** 같은 봉이면 바꾸고 새 봉이면 뒤에 붙입니다. 지난 봉이 늦게 와도 순서는 그대로입니다. */
export function mergeBar(bars: LiveBar[], bar: LiveBar): LiveBar[] {
  const last = bars[bars.length - 1]
  if (!last || bar.time > last.time) return [...bars.slice(-149), bar]
  return bars.map((old) => (old.time === bar.time ? bar : old))
}
