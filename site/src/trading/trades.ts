import type { Fill, Portfolio } from './engine'

export type Trade = {
  id: number
  open: boolean
  boughtAt: number
  buyPrice: number
  quantity: number
  /** 수수료를 포함해 들어간 돈 */
  cost: number
  soldAt: number | null
  sellPrice: number | null
  /** 끝난 거래는 확정 손익, 보유 중인 거래는 지금 가격으로 본 손익 */
  profit: number
  percent: number
}

/** 체결 기록(최신이 앞)을 사고판 짝으로 묶습니다. 결과도 최신이 앞입니다. */
export function toTrades(fills: Fill[], price: number | null): Trade[] {
  const trades: Trade[] = []
  for (const fill of [...fills].reverse()) {
    if (fill.side === 'buy') {
      const cost = fill.price * fill.quantity + fill.fee
      const profit = price === null ? 0 : fill.quantity * price - cost
      trades.push({ id: trades.length + 1, open: true, boughtAt: fill.time, buyPrice: fill.price, quantity: fill.quantity, cost,
        soldAt: null, sellPrice: null, profit, percent: profit / cost * 100 })
    } else {
      const last = trades[trades.length - 1]
      if (!last?.open) continue
      Object.assign(last, { open: false, soldAt: fill.time, sellPrice: fill.price, profit: fill.realized, percent: fill.realized / last.cost * 100 })
    }
  }
  return trades.reverse()
}

export function summarize(portfolio: Portfolio, initial: number, price: number | null) {
  const trades = toTrades(portfolio.fills, price)
  const closed = trades.filter((trade) => !trade.open)
  const realized = closed.reduce((sum, trade) => sum + trade.profit, 0)
  const unrealized = trades.find((trade) => trade.open)?.profit ?? 0
  const total = realized + unrealized
  return { trades, closed: closed.length, wins: closed.filter((trade) => trade.profit > 0).length, realized, unrealized, total,
    equity: initial + total, percent: total / initial * 100 }
}
