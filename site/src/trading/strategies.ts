import { adxLimit, superTrend } from './engine'
import type { Candle, Settings, Strategy } from './engine'

type Info = { name: string; kind: string; description: string; fast: string; slow: string; defaults: [number, number] }

export const strategies: Record<Strategy, Info> = {
  sma: { name: '단순 이동평균 교차', kind: '추세', description: '짧은 평균이 긴 평균을 위로 지나면 사고, 아래로 지나면 팝니다. 가격이 옆으로만 움직일 때는 헛신호가 잦습니다.', fast: '짧은 평균 봉 수', slow: '긴 평균 봉 수', defaults: [7, 25] },
  ema: { name: '지수 이동평균 교차', kind: '추세', description: '최근 가격을 더 무겁게 보는 평균을 씁니다. 단순 이동평균보다 빨리 반응하고, 그만큼 잔 움직임에 흔들립니다.', fast: '짧은 평균 봉 수', slow: '긴 평균 봉 수', defaults: [9, 26] },
  rsi: { name: 'RSI 되돌림', kind: '되돌림', description: 'RSI가 하한 아래로 내려가면 사고, 100에서 하한을 뺀 값 위로 올라가면 팝니다. 한 방향으로 강하게 움직일 때는 거꾸로 살 수 있습니다.', fast: 'RSI 계산 봉 수', slow: 'RSI 하한 (최대 49)', defaults: [14, 30] },
  channel: { name: '종가 채널 돌파', kind: '돌파', description: '종가가 이전 최고 종가를 넘으면 사고, 이전 최저 종가를 밑돌면 팝니다.', fast: '파는 채널 봉 수', slow: '사는 채널 봉 수', defaults: [10, 40] },
  momentum: { name: '모멘텀과 추세', kind: '추세', description: '가격이 오르는 중이고 긴 평균보다 높으면 사고, 둘 다 반대면 팝니다.', fast: '비교할 이전 봉 수', slow: '추세 평균 봉 수', defaults: [12, 48] },
  tricore: { name: 'TriCore 박스 돌파', kind: '돌파', description: '고가가 직전 박스 상단을 처음 넘으면 사고, 저가가 손절선을 밑돌면 팝니다. 위 차트의 노란 화살표(▲)와 같은 봉에서 사는 신호가 나고, 다음 봉에 삽니다.', fast: '손절선 봉 수', slow: '박스 봉 수', defaults: [10, 50] },
  tricoreAdx: { name: 'TriCore + ADX 필터', kind: '돌파', description: `추세의 세기를 재는 ADX(14)가 ${adxLimit} 이상일 때만 TriCore 돌파를 삽니다. 파는 규칙은 TriCore와 같습니다. 헛돌파를 거르는 대신 늦게 사거나 놓칠 수 있습니다.`, fast: '손절선 봉 수', slow: '박스 봉 수', defaults: [10, 50] },
  supertrend: { name: '슈퍼트렌드', kind: '추세', description: '최근 변동 폭만큼 떨어져 따라오는 손절선을 씁니다. 종가가 선 위로 올라서면 사고, 선 아래로 내려가면 팝니다. 가격이 옆으로만 움직일 때는 헛신호가 잦습니다.', fast: '변동 폭 배수', slow: '변동 폭 계산 봉 수', defaults: [3, 10] },
  bollinger: { name: '볼린저 밴드 되돌림', kind: '되돌림', description: '종가가 평소 범위의 아래쪽 밴드보다 더 내려가면 사고, 평균 위로 돌아오면 팝니다. 계속 내리는 장에서는 손실이 커질 수 있습니다.', fast: '밴드 폭 (표준편차 배수)', slow: '평균 봉 수', defaults: [2, 20] }
}
export const strategyKeys = Object.keys(strategies) as Strategy[]
export const strategyName = (key?: Strategy) => (strategies[key ?? 'sma'] ?? strategies.sma).name

export const isTriCore = (key?: Strategy) => key === 'tricore' || key === 'tricoreAdx'

/** TriCore 표시기의 자동 박스 길이: 비트코인 50봉, 그 외 40봉 */
export const triCoreBox = (symbol: string) => (symbol.includes('BTC') ? 50 : 40)

export function strategyDefaults(strategy: Strategy, symbol: string): [number, number] {
  const [fast, slow] = strategies[strategy].defaults
  return [fast, isTriCore(strategy) ? triCoreBox(symbol) : slow]
}

export function validSettings(s: Settings): boolean {
  return Number.isFinite(s.initial) && s.initial > 0 && Number.isFinite(s.allocation) && s.allocation > 0 && s.allocation <= 100 &&
    Number.isInteger(s.fast) && Number.isInteger(s.slow) && s.fast >= 2 && s.slow > s.fast && s.slow <= (s.strategy === 'rsi' ? 49 : 100)
}

/** 전략이 기준으로 삼는 두 선을 마지막 count개 봉만큼 구합니다. RSI처럼 가격 위에 그릴 선이 없으면 null입니다. */
export function guideLines(candles: Candle[], { fast, slow, strategy }: Settings, count: number): (number[] | null)[] {
  const first = Math.max(0, candles.length - count)
  const draw = (at: (i: number) => number) => candles.slice(first).map((_, k) => at(first + k))
  const prior = (i: number, n: number, pick: (c: Candle) => number) => candles.slice(Math.max(0, i - n), Math.max(1, i)).map(pick)
  const mean = (n: number) => (i: number) => {
    const part = candles.slice(Math.max(0, i - n + 1), i + 1)
    return part.reduce((sum, c) => sum + c.close, 0) / part.length
  }
  const ema = (n: number) => (i: number) =>
    candles.slice(Math.max(0, i - slow * 3), i + 1).reduce((value, c, k) => (k ? value + (2 / (n + 1)) * (c.close - value) : c.close), 0)
  if (strategy === 'rsi') return [null, null]
  if (strategy === 'ema') return [draw(ema(fast)), draw(ema(slow))]
  if (strategy === 'momentum') return [draw(mean(slow)), null]
  if (strategy === 'channel') return [draw((i) => Math.max(...prior(i, slow, (c) => c.close))), draw((i) => Math.min(...prior(i, fast, (c) => c.close)))]
  if (strategy === 'bollinger') {
    const spread = (i: number) => {
      const middle = mean(slow)(i), part = candles.slice(Math.max(0, i - slow + 1), i + 1)
      return Math.sqrt(part.reduce((sum, c) => sum + (c.close - middle) ** 2, 0) / part.length)
    }
    return [draw(mean(slow)), draw((i) => mean(slow)(i) - fast * spread(i))]
  }
  if (strategy === 'supertrend') {
    const trend = superTrend(candles, candles.length - 1, { initial: 1, allocation: 1, fast, slow })
    return [draw((i) => trend[i]?.line ?? candles[i].close), null]
  }
  if (isTriCore(strategy)) {
    return [draw((i) => Math.max(...prior(i, slow, (c) => c.high ?? c.close))), draw((i) => Math.min(...prior(i, fast, (c) => c.low ?? c.close)))]
  }
  return [draw(mean(fast)), draw(mean(slow))]
}
