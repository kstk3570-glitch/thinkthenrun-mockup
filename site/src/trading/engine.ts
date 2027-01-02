/** high·low는 TriCore처럼 고가와 저가로 판단하는 전략에만 필요합니다. */
export type Candle = { time: number; open: number; close: number; high?: number; low?: number }
export type Fill = { time: number; side: 'buy' | 'sell'; price: number; quantity: number; fee: number; realized: number }
export type Portfolio = { cash: number; quantity: number; cost: number; lastTime: number; fills: Fill[] }
export type Strategy = 'sma' | 'ema' | 'rsi' | 'channel' | 'momentum' | 'tricore' | 'bollinger' | 'supertrend' | 'tricoreAdx'
export type Settings = { initial: number; allocation: number; fast: number; slow: number; strategy?: Strategy }
export const defaults: Settings = { initial: 1000, allocation: 25, fast: 7, slow: 25, strategy: 'sma' }
export const feeRate = 0.001
export const slippage = 0.0005

export function createPortfolio(initial: number): Portfolio {
  return { cash: initial, quantity: 0, cost: 0, lastTime: 0, fills: [] }
}

/** TriCore 표시기와 같은 계산: 직전 slow봉 박스 위로 처음 나가면 매수, 직전 fast봉 저가 아래로 내려가면 매도 */
function triCoreSignal(candles: Candle[], index: number, { fast, slow }: Settings): 'buy' | 'sell' | null {
  if (index < slow + 1) return null
  const high = (i: number) => candles[i].high ?? NaN
  const low = (i: number) => candles[i].low ?? NaN
  const above = (i: number) => {
    let top = -Infinity
    for (let j = i - slow; j < i; j++) top = Math.max(top, high(j))
    return high(i) > top
  }
  let floor = Infinity
  for (let j = index - fast; j < index; j++) floor = Math.min(floor, low(j))
  // 한 봉이 양쪽을 모두 건드리면 손절선을 먼저 따릅니다.
  if (low(index) < floor) return 'sell'
  return above(index) && !(index > slow + 1 && above(index - 1)) ? 'buy' : null
}

const trueRange = (candles: Candle[], i: number) => {
  const high = candles[i].high ?? NaN, low = candles[i].low ?? NaN, close = candles[i - 1].close
  return Math.max(high - low, Math.abs(high - close), Math.abs(low - close))
}

/** TriCore 표시기에 나오는 ADX(14)와 같은 계산 */
export const adxLimit = 25
export function adx14(candles: Candle[], index: number): number {
  const alpha = 2 / 15
  let plus = 0, minus = 0, adx = 0
  for (let i = 1; i <= index; i++) {
    const range = trueRange(candles, i)
    const rise = (candles[i].high ?? NaN) - (candles[i - 1].high ?? NaN), fall = (candles[i - 1].low ?? NaN) - (candles[i].low ?? NaN)
    plus += alpha * ((rise > fall && rise > 0 && range > 0 ? 100 * rise / range : 0) - plus)
    minus += alpha * ((fall > rise && fall > 0 && range > 0 ? 100 * fall / range : 0) - minus)
    adx += alpha * ((plus + minus > 0 ? 100 * Math.abs(plus - minus) / (plus + minus) : 0) - adx)
  }
  return adx
}

/** 슈퍼트렌드: slow봉 ATR의 fast배만큼 떨어져 따라오는 손절선. 선을 종가가 넘으면 방향이 바뀝니다. */
export function superTrend(candles: Candle[], index: number, { fast, slow }: Settings): { line: number; up: boolean }[] {
  const out: { line: number; up: boolean }[] = []
  let atr = 0, upper = Infinity, lower = -Infinity, up = false
  for (let i = 1; i <= index; i++) {
    const range = trueRange(candles, i)
    atr = i <= slow ? atr + range / slow : atr + (range - atr) / slow
    if (i < slow) continue
    const middle = ((candles[i].high ?? NaN) + (candles[i].low ?? NaN)) / 2, before = candles[i - 1].close
    const nextUpper = middle + fast * atr, nextLower = middle - fast * atr
    // 선은 가격을 따라 좁혀지기만 하고, 직전 종가가 선을 넘었을 때만 새로 잡습니다.
    upper = nextUpper < upper || before > upper ? nextUpper : upper
    lower = nextLower > lower || before < lower ? nextLower : lower
    if (i > slow) up = up ? candles[i].close >= lower : candles[i].close > upper
    out[i] = { line: up ? lower : upper, up }
  }
  return out
}

const needsRange = (settings: Settings) => ['tricore', 'tricoreAdx', 'supertrend'].includes(settings.strategy ?? 'sma')
/** 첫 신호가 나온 뒤 체결까지 더 필요한 봉 수 */
const lead = (settings: Settings) => (needsRange(settings) ? 2 : 1)

export function signal(candles: Candle[], index: number, settings: Settings): 'buy' | 'sell' | null {
  if (index < settings.slow) return null
  if (settings.strategy === 'tricore') return triCoreSignal(candles, index, settings)
  if (settings.strategy === 'tricoreAdx') {
    const side = triCoreSignal(candles, index, settings)
    return side === 'buy' && adx14(candles, index) < adxLimit ? null : side
  }
  if (settings.strategy === 'supertrend') {
    if (index < settings.slow + 1) return null
    const trend = superTrend(candles, index, settings)
    return trend[index].up === trend[index - 1].up ? null : trend[index].up ? 'buy' : 'sell'
  }
  const closes = candles.slice(Math.max(0, index-settings.slow*3), index+1).map(c => c.close)
  const last = closes[closes.length-1]
  if (settings.strategy === 'bollinger') {
    const band = closes.slice(-settings.slow)
    const mean = band.reduce((a, b) => a + b, 0) / band.length
    const deviation = Math.sqrt(band.reduce((a, b) => a + (b - mean) ** 2, 0) / band.length)
    return last < mean - settings.fast * deviation ? 'buy' : last > mean ? 'sell' : null
  }
  if (settings.strategy === 'rsi') {
    let gain = 0, loss = 0
    for (let i = closes.length-settings.fast; i < closes.length; i++) {
      const d = closes[i]-closes[i-1]; gain += Math.max(0,d); loss += Math.max(0,-d)
    }
    const rsi = gain === 0 && loss === 0 ? 50 : 100*gain/(gain+loss)
    return rsi <= settings.slow ? 'buy' : rsi >= 100-settings.slow ? 'sell' : null
  }
  if (settings.strategy === 'channel') {
    const prior = closes.slice(0,-1)
    return last > Math.max(...prior.slice(-settings.slow)) ? 'buy' : last < Math.min(...prior.slice(-settings.fast)) ? 'sell' : null
  }
  if (settings.strategy === 'momentum') {
    const trend = closes.slice(-settings.slow).reduce((a,b) => a+b,0)/settings.slow
    const change = last-closes[closes.length-1-settings.fast]
    return change > 0 && last > trend ? 'buy' : change < 0 && last < trend ? 'sell' : null
  }
  if (settings.strategy === 'ema') {
    const ema = (period: number) => {
      let value = closes[0]; const alpha = 2/(period+1)
      for (const c of closes.slice(1,-1)) value += alpha*(c-value)
      return [value, value+alpha*(last-value)]
    }
    const a = ema(settings.fast), b = ema(settings.slow)
    return a[0] <= b[0] && a[1] > b[1] ? 'buy' : a[0] >= b[0] && a[1] < b[1] ? 'sell' : null
  }
  const average = (end: number, period: number) => {
    let total = 0
    for (let i = end - period + 1; i <= end; i++) total += candles[i].close
    return total / period
  }
  const before = average(index - 1, settings.fast) - average(index - 1, settings.slow)
  const now = average(index, settings.fast) - average(index, settings.slow)
  return before <= 0 && now > 0 ? 'buy' : before >= 0 && now < 0 ? 'sell' : null
}

export function step(portfolio: Portfolio, candles: Candle[], index: number, settings: Settings): Portfolio {
  const candle = candles[index]
  if (!candle || candle.time <= portfolio.lastTime) return portfolio
  const next = { ...portfolio, lastTime: candle.time }
  const side = index > 0 ? signal(candles, index - 1, settings) : null
  if (side === 'buy' && next.quantity === 0 && next.cash > 0) {
    const budget = Math.min(next.cash, settings.initial * settings.allocation / 100)
    const price = candle.open * (1 + slippage)
    const quantity = budget / (price * (1 + feeRate))
    const fee = quantity * price * feeRate
    return { ...next, cash: next.cash - budget, quantity, cost: budget,
      fills: [{ time: candle.time, side, price, quantity, fee, realized: 0 }, ...next.fills] }
  }
  if (side === 'sell' && next.quantity > 0) {
    const price = candle.open * (1 - slippage)
    const fee = next.quantity * price * feeRate
    const proceeds = next.quantity * price - fee
    return { ...next, cash: next.cash + proceeds, quantity: 0, cost: 0,
      fills: [{ time: candle.time, side, price, quantity: next.quantity, fee, realized: proceeds - next.cost }, ...next.fills] }
  }
  return next
}

export function backtest(candles: Candle[], settings: Settings): { portfolio: Portfolio; equity: number; drawdown: number } {
  let portfolio = createPortfolio(settings.initial)
  let peak = settings.initial
  let drawdown = 0
  for (let i = 0; i < candles.length; i++) {
    portfolio = step(portfolio, candles, i, settings)
    const equity = portfolio.cash + portfolio.quantity * candles[i].close
    peak = Math.max(peak, equity)
    drawdown = Math.max(drawdown, (peak - equity) / peak * 100)
  }
  const equity = portfolio.cash + portfolio.quantity * (candles[candles.length - 1]?.close ?? 0)
  return { portfolio, equity, drawdown }
}


export type EvaluationWindow = {
  start: number
  end: number
  bars: number
  strategyReturn: number
  strategyDrawdown: number
  trades: number
  holdReturn: number
  holdDrawdown: number
}

export function evaluateWindow(candles: Candle[], settings: Settings, start: number, end: number): EvaluationWindow {
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || end > candles.length || start >= end) {
    throw new Error('Invalid evaluation window')
  }
  if (!Number.isFinite(settings.initial) || settings.initial <= 0 ||
    !Number.isFinite(settings.allocation) || settings.allocation <= 0 || settings.allocation > 100 ||
    !Number.isInteger(settings.fast) || !Number.isInteger(settings.slow) ||
    settings.fast < 2 || settings.slow <= settings.fast || settings.slow > 100) {
    throw new Error('Invalid evaluation settings')
  }
  const warmup = settings.strategy === 'supertrend' || settings.strategy === 'tricoreAdx' ? 0 : Math.max(0, start - settings.slow - lead(settings))
  for (let i = warmup; i < end; i++) {
    const candle = candles[i]
    if (needsRange(settings) && !(Number(candle.low) > 0 && Number(candle.high) >= Math.max(candle.open, candle.close) &&
      Number(candle.low) <= Math.min(candle.open, candle.close))) {
      throw new Error('High and low prices required')
    }
    if (![candle.time, candle.open, candle.close].every(Number.isFinite) || candle.open <= 0 || candle.close <= 0 ||
      (i > warmup && candle.time - candles[i - 1].time !== 900000)) {
      throw new Error('Invalid or missing 15-minute candle')
    }
  }
  let portfolio = createPortfolio(settings.initial)
  let peak = settings.initial
  let drawdown = 0
  let holdPeak = settings.initial
  let holdDrawdown = 0
  let holdCash = settings.initial
  let holdQuantity = 0
  const firstTradable = Math.max(start, settings.slow + lead(settings))
  for (let i = start; i < end; i++) {
    portfolio = step(portfolio, candles, i, settings)
    if (i === firstTradable) {
      const budget = settings.initial * settings.allocation / 100
      holdQuantity = budget / (candles[i].open * (1 + slippage) * (1 + feeRate))
      holdCash -= budget
    }
    const equity = portfolio.cash + portfolio.quantity * candles[i].close
    const holdEquity = holdCash + holdQuantity * candles[i].close
    peak = Math.max(peak, equity)
    holdPeak = Math.max(holdPeak, holdEquity)
    drawdown = Math.max(drawdown, (peak - equity) / peak * 100)
    holdDrawdown = Math.max(holdDrawdown, (holdPeak - holdEquity) / holdPeak * 100)
  }
  const close = candles[end - 1].close
  const equity = portfolio.cash + portfolio.quantity * close
  const holdEquity = holdCash + holdQuantity * close
  return {
    start: candles[start].time, end: candles[end - 1].time, bars: end - start,
    strategyReturn: (equity / settings.initial - 1) * 100, strategyDrawdown: drawdown,
    trades: portfolio.fills.length, holdReturn: (holdEquity / settings.initial - 1) * 100,
    holdDrawdown
  }
}

export function evaluate(candles: Candle[], settings: Settings) {
  if (candles.length <= settings.slow + 1) throw new Error('Insufficient candles')
  const overall = evaluateWindow(candles, settings, 0, candles.length)
  const minimum = settings.slow + lead(settings) + 1
  if (candles.length < minimum * 2) return { overall, training: null, validation: null }
  const split = Math.min(candles.length - minimum, Math.max(minimum, Math.floor(candles.length * 0.7)))
  return {
    overall,
    training: evaluateWindow(candles, settings, 0, split),
    validation: evaluateWindow(candles, settings, split, candles.length)
  }
}
