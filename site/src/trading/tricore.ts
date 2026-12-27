export type ChartCandle = { time: number; open: number; high: number; low: number; close: number }
export type TriCoreOptions = { box: number; sell: number; buy: number; r: number }
export const triCoreDefaults: TriCoreOptions = { box: 0, sell: 15, buy: 10, r: 0 }
export type TriCorePoint = {
  top: number | null; bottom: number | null; sellTrail: number | null; buyTrail: number | null
  up: boolean; down: boolean; adx: number; rDistance: number | null
  bbTop: number | null; bbBottom: number | null; openTop: number | null; openBottom: number | null
  ma4: number | null; ma20: number | null; ma60: number | null; ma120: number | null
}

export function triCore(candles: ChartCandle[], symbol: string, options: TriCoreOptions = triCoreDefaults): TriCorePoint[] {
  if (!Number.isInteger(options.box) || options.box < 0 || options.box > 1000 ||
      !Number.isInteger(options.sell) || options.sell < 1 || options.sell > 1000 ||
      !Number.isInteger(options.buy) || options.buy < 1 || options.buy > 1000 ||
      !Number.isFinite(options.r) || options.r < 0) throw new Error('Invalid indicator settings')
  const ticker = symbol.toUpperCase()
  const btc = ticker.includes('BTC')
  const nas = /NAS|US100|USTEC|NDX|MNQ|NQ/.test(ticker)
  const box = options.box || (btc ? 50 : 40), mult = options.r || (nas ? 4.5 : 3.5)
  const range = (i: number, n: number, field: 'high' | 'low', max: boolean) => {
    const values = candles.slice(i-n, i).map(c => c[field])
    return max ? Math.max(...values) : Math.min(...values)
  }
  const mean = (i: number, n: number, field: 'open' | 'close') =>
    i+1 < n ? null : candles.slice(i-n+1, i+1).reduce((a,c) => a+c[field], 0)/n
  const bands = (i: number, n: number, field: 'open' | 'close', width: number) => {
    const avg = mean(i, n, field)
    if (avg === null) return [null, null] as const
    const variance = candles.slice(i-n+1, i+1).reduce((a,c) => a+(c[field]-avg)**2, 0)/n
    return [avg+width*Math.sqrt(variance), avg-width*Math.sqrt(variance)] as const
  }
  let plus = 0, minus = 0, adx = 0, prevUp = false, prevDown = false
  const tr: number[] = []
  return candles.map((c, i) => {
    const prev = candles[i-1]
    const trueRange = prev ? Math.max(c.high-c.low, Math.abs(c.high-prev.close), Math.abs(c.low-prev.close)) : 0
    tr.push(trueRange)
    const upMove = prev ? c.high-prev.high : 0, downMove = prev ? prev.low-c.low : 0
    const p = upMove > downMove && upMove > 0 && trueRange > 0 ? 100*upMove/trueRange : 0
    const m = downMove > upMove && downMove > 0 && trueRange > 0 ? 100*downMove/trueRange : 0
    const alpha = 2/15
    plus = i ? alpha*p+(1-alpha)*plus : p
    minus = i ? alpha*m+(1-alpha)*minus : m
    const dx = plus+minus > 0 ? 100*Math.abs(plus-minus)/(plus+minus) : 0
    adx = i ? alpha*dx+(1-alpha)*adx : dx
    const ready = i >= Math.max(box, options.sell, options.buy)+1
    const top = ready ? range(i, box, 'high', true) : null
    const bottom = ready ? range(i, box, 'low', false) : null
    const above = top !== null && c.high > top, below = bottom !== null && c.low < bottom
    const up = above && !prevUp, down = below && !prevDown
    prevUp = above; prevDown = below
    const [bbTop, bbBottom] = bands(i, 20, 'close', 2)
    const [openTop, openBottom] = bands(i, 4, 'open', 4)
    return { top, bottom, sellTrail: ready ? range(i, options.sell, 'high', true) : null,
      buyTrail: ready ? range(i, options.buy, 'low', false) : null, up, down, adx,
      rDistance: i >= 21 ? tr.slice(i-20, i).reduce((a,b) => a+b, 0)/20*mult : null,
      bbTop, bbBottom, openTop, openBottom, ma4: mean(i,4,'close'), ma20: mean(i,20,'close'),
      ma60: mean(i,60,'close'), ma120: mean(i,120,'close') }
  })
}
