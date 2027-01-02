import { useEffect, useMemo, useRef, useState } from 'react'
import type { Fill } from '../trading/engine'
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

/** 차트에 그리는 봉 수, 24시간 */
export const SHOWN = 96
const HEIGHT = 420, TOP = 44, FLOOR = 352, AXIS = 84

/** 전략이 사고판 자리. 선은 마지막 SHOWN개 봉과 길이가 같습니다. */
export type StrategyRun = { name: string; candles: ChartCandle[]; lines: (number[] | null)[]; fills: Fill[] }

export default function TriCoreChart({ symbol, rule, run }: {
  symbol: Symbol
  /** 주면 이 봉을 그대로 쓰고 전략의 기준선과 사고판 자리를 함께 그립니다. 없으면 시세를 직접 불러옵니다. */
  run?: StrategyRun
  /** 매매전략으로 TriCore를 골랐을 때, 그 설정을 차트에도 맞춥니다. */
  rule?: { box: number; buy: number }
}) {
  const [loaded, setCandles] = useState<ChartCandle[]>([])
  const candles = run?.candles ?? loaded
  const own = !run
  const [options, setOptions] = useState<TriCoreOptions>(triCoreDefaults)
  const [showBox, setShowBox] = useState(true)
  // 고르지 않았으면, 손절선으로 파는 TriCore 전략일 때만 그립니다.
  const [trail, setShowTrail] = useState<boolean | null>(null)
  const [showTemplate, setShowTemplate] = useState(false)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now())
  const showTrail = trail ?? (own || !!rule)
  const frame = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState(0)
  const ruleBox = rule?.box, ruleBuy = rule?.buy
  useEffect(() => {
    if (ruleBox && ruleBuy) setOptions(o => ({ ...o, box: ruleBox, buy: ruleBuy }))
  }, [ruleBox, ruleBuy])
  useEffect(() => {
    const clock = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(clock)
  }, [])
  const filled = candles.length > 0
  useEffect(() => {
    const node = frame.current
    if (!node) return
    const sizes = new ResizeObserver(() => setRoom(node.clientWidth))
    sizes.observe(node)
    return () => sizes.disconnect()
  }, [filled])
  useEffect(() => {
    if (!own) return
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
    const timer = window.setInterval(() => void refresh(), 20000)
    return () => { active = false; controller.abort(); window.clearInterval(timer) }
  }, [symbol, own])
  const points = useMemo(() => triCore(candles, symbol, options), [candles, symbol, options])
  const latest = points[points.length - 1]
  const lines: LineKey[] = [...(showBox ? ['top','bottom'] as LineKey[] : []),
    ...(showTrail ? ['sellTrail','buyTrail'] as LineKey[] : []), ...(showTemplate ? template : [])]
  const offset = Math.max(0, candles.length - SHOWN)
  const visible = candles.slice(offset), plotted = points.slice(offset)
  // TriCore 전략의 기준선은 박스와 손절선이라 따로 그리지 않습니다.
  const guides = rule ? [] : (run?.lines ?? []).filter((line): line is number[] => !!line)
  const values = [...visible.flatMap(c => [c.high, c.low]), ...guides.flat()]
  for (const p of plotted) for (const key of lines) if (p[key] !== null) values.push(p[key] as number)
  const min = Math.min(...values), max = Math.max(...values), span = Math.max(max-min, 0.000001)
  const chart = Math.max(720, room), plot = chart - AXIS
  const gap = plot / Math.max(1, visible.length), width = Math.max(2, gap * .65)
  const y = (v: number) => FLOOR - (v-min)/span*(FLOOR-TOP)
  const x = (i: number) => (i+.5)*gap
  const linePoints = (key: keyof TriCorePoint) => plotted.map((p,i) =>
    typeof p[key] === 'number' ? `${x(i)},${y(p[key] as number)}` : '').filter(Boolean).join(' ')
  // 좁은 화면에서는 최근 봉부터 보입니다.
  useEffect(() => { if (frame.current) frame.current.scrollLeft = frame.current.scrollWidth }, [room > 0, symbol])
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
      <div className={`${wrap} flex flex-col gap-8 py-[clamp(48px,6vw,88px)]`}>
        <div className="flex flex-col gap-4">
          <h2 id="tricore-title" className={bandTitle}>{run ? '전략이 사고판 자리' : 'TriCore 박스 돌파 차트'}</h2>
          <p className={`${body} max-w-[40em] text-[#D5D8E2]`}>
            {run
              ? <>최근 24시간의 Binance 시세에 <strong className="text-white">{run.name}</strong> 전략을 돌린 결과입니다. 아래에서 전략을 바꾸면 사고파는 자리가 바뀝니다. 노란 선과 화살표는 어떤 전략이든 늘 보이는 TriCore 박스와 돌파 자리입니다.</>
              : <>노란 선은 최근 고가와 저가로 만든 박스입니다. 가격이 박스를 처음 벗어난 봉에 화살표를 붙입니다. {symbol} 15분 마감 봉을 쓰고, 주문은 넣지 않습니다.</>}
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
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-bold">
            {run && <>
              <li className="flex items-center gap-2"><span className="bg-white px-1.5 text-[13px] text-night">매수</span>전략이 산 자리</li>
              <li className="flex items-center gap-2"><span className="border border-white px-1.5 text-[13px]">매도</span>전략이 판 자리</li>
              {guides.length > 0 && <li className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-[3px] border-white" />전략 기준선</li>}
            </>}
            {showBox && <li className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-[3px] border-[#FFC21A]" />TriCore 박스</li>}
            <li className="flex items-center gap-2"><span aria-hidden="true" className="text-[#FFC21A]">▲▼</span>박스를 처음 벗어난 봉</li>
            {showTrail && <li className="flex items-center gap-2"><span aria-hidden="true" className="w-6 border-t-2 border-dashed border-[#FF8CC0]" />손절 참고선</li>}
          </ul>
          <div ref={frame} className="overflow-x-auto" tabIndex={0} role="region" aria-label="봉차트, 좁은 화면에서는 옆으로 밀어 볼 수 있습니다">
            {room > 0 && <svg role="img" width={chart} height={HEIGHT} className="block max-w-none"
              aria-label={run ? `최근 24시간 봉차트, ${run.name} 전략이 사고판 자리와 TriCore 박스 돌파 표시` : 'TriCore 봉차트와 박스 돌파 표시'}>
              {[0,1,2,3,4].map(n => { const value = max-span*n/4; return <g key={n}><line x1="0" x2={plot} y1={y(value)} y2={y(value)} stroke="#30333D" />
                <text x={plot+8} y={y(value)+5} fill="#AEB3C2" fontSize="13">{fmt(value)}</text></g> })}
              {visible.map((c,i) => <g key={c.time} stroke={c.close >= c.open ? UP : DOWN} fill={c.close >= c.open ? UP : DOWN}>
                <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} />
                <rect x={x(i)-width/2} y={Math.min(y(c.open),y(c.close))} width={width} height={Math.max(1,Math.abs(y(c.open)-y(c.close)))} />
                {(visible.length-1-i) % 12 === 0 && x(i) > 20 && <text x={x(i)} y={HEIGHT-6} stroke="none" fill="#AEB3C2" fontSize="13" textAnchor="middle">
                  {new Date(c.time).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })}</text>}
              </g>)}
              {guides.map((line,k) => <polyline key={k} points={line.map((v,i) => `${x(i)},${y(v)}`).join(' ')} fill="none"
                stroke={k ? '#8E94A8' : '#FFFFFF'} strokeWidth="2" strokeLinejoin="round" />)}
              {lines.map(key => <polyline key={key} points={linePoints(key)} fill="none" stroke={colors[key]}
                strokeWidth={key === 'top' || key === 'bottom' ? 2.5 : 1.5}
                strokeDasharray={key === 'sellTrail' || key === 'buyTrail' ? '3 4' : undefined} />)}
              {plotted.map((p,i) => <g key={visible[i].time} fill="#FFC21A">
                {p.up && <path d={`M ${x(i)} ${y(visible[i].high)-17} l -7 12 h 14 Z`} />}
                {p.down && <path d={`M ${x(i)} ${y(visible[i].low)+17} l -7 -12 h 14 Z`} />}
              </g>)}
              {run?.fills.map(fill => {
                const i = visible.findIndex(c => c.time === fill.time)
                if (i < 0) return null
                const buy = fill.side === 'buy', edge = y(buy ? visible[i].low : visible[i].high)
                const center = Math.min(plot-18, Math.max(18, x(i))), top = buy ? edge+14 : edge-34
                return <g key={`${fill.time}-${fill.side}`}>
                  <line x1={x(i)} x2={x(i)} y1={edge+(buy ? 2 : -2)} y2={buy ? top : top+20} stroke="#FFFFFF" strokeWidth="2" />
                  <rect x={center-17} y={top} width="34" height="20" fill={buy ? '#FFFFFF' : '#15161C'} stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x={center} y={top+15} fill={buy ? '#15161C' : '#FFFFFF'} fontSize="13" fontWeight="800" textAnchor="middle">{buy ? '매수' : '매도'}</text>
                </g>
              })}
            </svg>}
          </div>
          {(latest.top === null || run?.fills.length === 0) && <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">
            {run?.fills.length === 0 && '최근 24시간 동안 이 전략이 사고판 자리가 없습니다. '}
            {latest.top === null && '박스를 그리려면 봉이 더 필요합니다.'}
          </p>}
        </>}
        <div className="flex flex-wrap gap-x-7 gap-y-1 text-[17px] font-bold">
          {([['박스', showBox, setShowBox], ['손절 참고선', showTrail, setShowTrail], ['밴드와 이동평균', showTemplate, setShowTemplate]] as const).map(([label, on, set]) =>
            <label key={label} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input type="checkbox" className="h-5 w-5 accent-magenta" checked={on} onChange={e => set(e.target.checked)} />{label}
            </label>)}
        </div>
        <details>
          <summary className="min-h-11 cursor-pointer py-2 text-[17px] font-bold">TriCore 박스와 손절선 값 바꾸기</summary>
        <div className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {([['box','박스 봉 수 (0은 자동)'],['sell','매도 손절선 봉 수'],['buy','매수 손절선 봉 수'],['r','1R 배수 (0은 자동)']] as const).map(([key,label]) =>
            <label key={key} className="flex flex-col justify-end text-[15px] font-bold">{label}<input className={field} type="number"
              min={key === 'box' || key === 'r' ? 0 : 1} max={key === 'r' ? undefined : 1000} step={key === 'r' ? .1 : 1}
              value={options[key]} onChange={e => change(key, e.target.valueAsNumber)} /></label>)}
        </div>
        </details>
        <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">TriCore는 artgourmet이 무료로 공개한 지표입니다. 이 화면에 맞게 옮겨 만들었습니다.</p>
      </div>
    </section>
  )
}
