import { useEffect, useMemo, useState } from 'react'
import { getChartCandles, type Symbol } from '../trading/market'
import { bandTitle, body, field, wrap } from './ui'
import { triCore, triCoreDefaults, type ChartCandle, type TriCoreOptions, type TriCorePoint } from '../trading/tricore'

type LineKey = 'top' | 'bottom' | 'sellTrail' | 'buyTrail' | 'bbTop' | 'bbBottom' | 'openTop' | 'openBottom' | 'ma4' | 'ma20' | 'ma60' | 'ma120'
const colors: Record<LineKey, string> = {
  top: '#FFC21A', bottom: '#FFC21A', sellTrail: '#FF8CC0', buyTrail: '#FFFFFF',
  bbTop: '#8E94A8', bbBottom: '#8E94A8', openTop: '#C98BFF', openBottom: '#C98BFF',
  ma4: '#7FE0C3', ma20: '#FF9F5A', ma60: '#5FD08A', ma120: '#B7BDFF'
}
const UP = '#F2308B', DOWN = '#4CC3F5'
const template: LineKey[] = ['bbTop','bbBottom','openTop','openBottom','ma4','ma20','ma60','ma120']

export default function TriCoreChart({ symbol, rule }: {
  symbol: Symbol
  /** 매매전략으로 TriCore를 골랐을 때, 그 설정을 차트에도 맞춥니다. */
  rule?: { box: number; buy: number }
}) {
  const [candles, setCandles] = useState<ChartCandle[]>([])
  const [options, setOptions] = useState<TriCoreOptions>(triCoreDefaults)
  const [showBox, setShowBox] = useState(true)
  const [showTrail, setShowTrail] = useState(true)
  const [showTemplate, setShowTemplate] = useState(false)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now())
  const ruleBox = rule?.box, ruleBuy = rule?.buy
  useEffect(() => {
    if (ruleBox && ruleBuy) setOptions(o => ({ ...o, box: ruleBox, buy: ruleBuy }))
  }, [ruleBox, ruleBuy])
  useEffect(() => {
    let active = true, pending = false
    const controller = new AbortController()
    setCandles([]); setError('')
    const refresh = async () => {
      if (pending) return
      pending = true
      try {
        const data = await getChartCandles(symbol, controller.signal)
        if (active) { setCandles(data); setError('') }
      } catch { if (active) setError('공개 시세를 불러오지 못했습니다.') }
      finally { pending = false }
    }
    void refresh()
    const timer = window.setInterval(() => void refresh(), 60000)
    const clock = window.setInterval(() => setNow(Date.now()), 1000)
    return () => { active = false; controller.abort(); window.clearInterval(timer); window.clearInterval(clock) }
  }, [symbol])
  const points = useMemo(() => triCore(candles, symbol, options), [candles, symbol, options])
  const latest = points[points.length - 1]
  const lines: LineKey[] = [...(showBox ? ['top','bottom'] as LineKey[] : []),
    ...(showTrail ? ['sellTrail','buyTrail'] as LineKey[] : []), ...(showTemplate ? template : [])]
  const offset = Math.max(0, candles.length-90)
  const visible = candles.slice(offset), plotted = points.slice(offset)
  const values = visible.flatMap(c => [c.high, c.low])
  for (const p of plotted) for (const key of lines) if (p[key] !== null) values.push(p[key] as number)
  const min = Math.min(...values), max = Math.max(...values), span = Math.max(max-min, 0.000001)
  const y = (v: number) => 300 - (v-min)/span*270
  const x = (i: number) => 8 + (i+.5)*880/Math.max(1, visible.length)
  const width = Math.max(2, 880/Math.max(1, visible.length)*.65)
  const linePoints = (key: keyof TriCorePoint) => plotted.map((p,i) =>
    typeof p[key] === 'number' ? `${x(i)},${y(p[key] as number)}` : '').filter(Boolean).join(' ')
  const last = visible[visible.length - 1]
  const remaining = Math.max(0, Math.ceil(((last?.time ?? now)+1800000-now)/1000))
  const fmt = (n: number | null | undefined) => n == null ? '대기' : n.toLocaleString('en-US', { maximumFractionDigits: 2 })
  const change = (key: keyof TriCoreOptions, value: number) => {
    if (!Number.isFinite(value)) return
    const v = key === 'r' ? Math.max(0,value) : Math.min(1000, Math.max(key === 'box' ? 0 : 1, Math.round(value)))
    setOptions(o => ({ ...o, [key]: v }))
  }
  return (
    <section aria-labelledby="tricore-title" className="bg-night font-display text-white">
      <div className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
        <div className="flex flex-col gap-4">
          <h2 id="tricore-title" className={bandTitle}>TriCore 박스 돌파 차트</h2>
          <p className={`${body} max-w-[40em] text-[#D5D8E2]`}>
            노란 선은 최근 고가와 저가로 만든 박스입니다. 가격이 박스를 처음 벗어난 봉에 화살표를 붙입니다. {symbol} 15분 마감 봉을
            쓰고, 주문은 넣지 않습니다.
          </p>
        </div>
        {error && <p role="alert" className="text-[17px] font-bold text-[#FF8CC0]">{error}</p>}
        {!latest && !error && <p role="status" className="text-[17px]">시세를 불러오는 중입니다.</p>}
        {latest && <>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-5">
            {[
              ['박스 상단', fmt(latest.top)], ['박스 하단', fmt(latest.bottom)], ['ADX(14)', latest.adx.toFixed(1)],
              ['1R 거리', fmt(latest.rDistance)], ['봉 마감까지', `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`]
            ].map(([name, value]) => (
              <div key={name} className="flex flex-col-reverse">
                <dt className="text-[15px] text-[#D5D8E2]">{name}</dt>
                <dd className="text-[clamp(20px,2.2vw,30px)] font-extrabold leading-[1.3] tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="TriCore 차트, 좁은 화면에서는 옆으로 밀어 볼 수 있습니다">
            <svg role="img" aria-label="TriCore 봉차트와 박스 돌파 표시" viewBox="0 0 1000 320" className="w-full min-w-[720px]">
              {[0,1,2,3,4].map(n => <g key={n}><line x1="8" x2="890" y1={30+n*67.5} y2={30+n*67.5} stroke="#3A3E4B" />
                <text x="898" y={35+n*67.5} fill="#D5D8E2" fontSize="14">{fmt(max-span*n/4)}</text></g>)}
              {visible.map((c,i) => <g key={c.time} stroke={c.close >= c.open ? UP : DOWN} fill={c.close >= c.open ? UP : DOWN}>
                <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} />
                <rect x={x(i)-width/2} y={Math.min(y(c.open),y(c.close))} width={width} height={Math.max(1,Math.abs(y(c.open)-y(c.close)))} />
              </g>)}
              {lines.map(key => <polyline key={key} points={linePoints(key)} fill="none" stroke={colors[key]}
                strokeWidth={key === 'top' || key === 'bottom' ? 2.5 : 1.5}
                strokeDasharray={key === 'sellTrail' || key === 'buyTrail' ? '3 4' : undefined} />)}
              {plotted.map((p,i) => <g key={visible[i].time}>
                {p.up && <path d={`M ${x(i)} ${y(visible[i].low)+4} l -7 13 h 14 Z`} fill="#FFFFFF" />}
                {p.down && <path d={`M ${x(i)} ${y(visible[i].high)-4} l -7 -13 h 14 Z`} fill="#FFC21A" />}
              </g>)}
            </svg>
          </div>
          <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">
            분홍 봉은 오른 봉, 파란 봉은 내린 봉입니다. 흰 화살표는 위로, 노란 화살표는 아래로 처음 벗어난 자리이고 점선은 손절 참고선입니다.
            {latest.top === null && ' 박스를 그리려면 봉이 더 필요합니다.'}
          </p>
        </>}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {([['box','박스 봉 수 (0은 자동)'],['sell','매도 손절선 봉 수'],['buy','매수 손절선 봉 수'],['r','1R 배수 (0은 자동)']] as const).map(([key,label]) =>
            <label key={key} className="flex flex-col justify-end text-[15px] font-bold">{label}<input className={field} type="number"
              min={key === 'box' || key === 'r' ? 0 : 1} max={key === 'r' ? undefined : 1000} step={key === 'r' ? .1 : 1}
              value={options[key]} onChange={e => change(key, e.target.valueAsNumber)} /></label>)}
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-1 text-[17px] font-bold">
          {([['박스', showBox, setShowBox], ['손절 참고선', showTrail, setShowTrail], ['밴드와 이동평균', showTemplate, setShowTemplate]] as const).map(([label, on, set]) =>
            <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input type="checkbox" className="h-5 w-5 accent-magenta" checked={on} onChange={e => set(e.target.checked)} />{label}
            </label>)}
        </div>
        <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">TriCore는 artgourmet이 무료로 공개한 지표입니다. 이 화면에 맞게 옮겨 만들었습니다.</p>
      </div>
    </section>
  )
}
