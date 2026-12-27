import { useEffect, useMemo, useState } from 'react'
import { getChartCandles, type Symbol } from '../trading/market'
import { triCore, triCoreDefaults, type ChartCandle, type TriCoreOptions, type TriCorePoint } from '../trading/tricore'

type LineKey = 'top' | 'bottom' | 'sellTrail' | 'buyTrail' | 'bbTop' | 'bbBottom' | 'openTop' | 'openBottom' | 'ma4' | 'ma20' | 'ma60' | 'ma120'
const colors: Record<LineKey, string> = {
  top: '#e4ad2a', bottom: '#e4ad2a', sellTrail: '#ea6e54', buyTrail: '#30a878',
  bbTop: '#94a3b8', bbBottom: '#94a3b8', openTop: '#fb7185', openBottom: '#fb7185',
  ma4: '#06b6d4', ma20: '#f97316', ma60: '#16a34a', ma120: '#9333ea'
}
const template: LineKey[] = ['bbTop','bbBottom','openTop','openBottom','ma4','ma20','ma60','ma120']

export default function TriCoreChart({ symbol }: { symbol: Symbol }) {
  const [candles, setCandles] = useState<ChartCandle[]>([])
  const [options, setOptions] = useState<TriCoreOptions>(triCoreDefaults)
  const [showBox, setShowBox] = useState(true)
  const [showTrail, setShowTrail] = useState(true)
  const [showTemplate, setShowTemplate] = useState(false)
  const [error, setError] = useState('')
  const [now, setNow] = useState(Date.now())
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
  const fmt = (n: number | null | undefined) => n == null ? '대기' : n.toLocaleString('en-US', { maximumFractionDigits: 4 })
  const change = (key: keyof TriCoreOptions, value: number) => {
    if (!Number.isFinite(value)) return
    const v = key === 'r' ? Math.max(0,value) : Math.min(1000, Math.max(key === 'box' ? 0 : 1, Math.round(value)))
    setOptions(o => ({ ...o, [key]: v }))
  }
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-bold">TriCore · 박스 돌파 표시기</h2>
    <p className="mt-1 text-xs text-muted">{symbol} · 15분 마감 봉 기준 · 화살표는 박스 돌파 참고 표시이며 주문을 실행하지 않습니다.</p>
    <div className="mt-3 flex flex-wrap gap-3 text-sm">
      {([['box','박스 봉 수 (0=자동)'],['sell','매도 참고선'],['buy','매수 참고선'],['r','1R 배수 (0=자동)']] as const).map(([key,label]) =>
        <label key={key}>{label}<input className="block w-24 rounded border border-line p-1" type="number"
          min={key === 'box' || key === 'r' ? 0 : 1} max={key === 'r' ? undefined : 1000} step={key === 'r' ? .1 : 1}
          value={options[key]} onChange={e => change(key, e.target.valueAsNumber)} /></label>)}
      <label><input type="checkbox" checked={showBox} onChange={e => setShowBox(e.target.checked)} /> 박스</label>
      <label><input type="checkbox" checked={showTrail} onChange={e => setShowTrail(e.target.checked)} /> 손절 참고선</label>
      <label><input type="checkbox" checked={showTemplate} onChange={e => setShowTemplate(e.target.checked)} /> 밴드·이동평균</label>
    </div>
    {error && <p role="alert" className="mt-2 text-rose-700">{error}</p>}
    {latest && <><p className="mt-3 text-sm">박스 {fmt(latest.top)} / {fmt(latest.bottom)} · ADX(14) {fmt(latest.adx)} · 1R {fmt(latest.rDistance)}</p>
      <p className="text-xs text-muted">다음 봉 마감까지 {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')} · 마감 봉 {visible.length}개</p>
      <svg role="img" aria-label="TriCore 캔들 및 박스 돌파 참고 차트" viewBox="0 0 1000 320" className="mt-3 w-full rounded-xl bg-slate-950">
        {[0,1,2,3,4].map(n => <g key={n}><line x1="8" x2="890" y1={30+n*67.5} y2={30+n*67.5} stroke="#334155" />
          <text x="895" y={34+n*67.5} fill="#cbd5e1" fontSize="12">{fmt(max-span*n/4)}</text></g>)}
        {visible.map((c,i) => <g key={c.time} stroke={c.close >= c.open ? '#34d399' : '#fb7185'} fill={c.close >= c.open ? '#34d399' : '#fb7185'}>
          <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} />
          <rect x={x(i)-width/2} y={Math.min(y(c.open),y(c.close))} width={width} height={Math.max(1,Math.abs(y(c.open)-y(c.close)))} />
        </g>)}
        {lines.map(key => <polyline key={key} points={linePoints(key)} fill="none" stroke={colors[key]} strokeWidth="1.5"
          strokeDasharray={key === 'sellTrail' || key === 'buyTrail' ? '3 3' : undefined} />)}
        {plotted.map((p,i) => <g key={visible[i].time}>
          {p.up && <path d={`M ${x(i)} ${y(visible[i].low)+3} l -4 8 h 8 Z`} fill="#00afff" />}
          {p.down && <path d={`M ${x(i)} ${y(visible[i].high)-3} l -4 -8 h 8 Z`} fill="#f69325" />}
        </g>)}
      </svg>
      <p className="mt-2 text-xs text-muted">금색 박스 · 파란 위쪽 첫 돌파 · 주황 아래쪽 첫 돌파 · 점선 손절 참고선. 봉 마감 후 표시합니다.</p>
      {!latest.top && <p className="text-xs text-muted">설정한 박스 길이에 필요한 봉이 더 많습니다.</p>}
    </>}
  </section>
}
