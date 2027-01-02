import { useEffect, useRef, useState } from 'react'
import { getLiveBars, mergeBar, parseTick, streamUrl, type Interval, type LiveBar } from '../trading/live'
import type { Symbol } from '../trading/market'

const INTERVALS: [Interval, string][] = ([['1m', '1분'], ['15m', '15분'], ['1h', '1시간'], ['1d', '1일']] as [Interval, string][])
  // 미리보기에는 1분봉 기록이 없습니다.
  .filter(([key]) => !(import.meta.env.VITE_PROPOSAL && key === '1m'))
const UP = '#F2308B', DOWN = '#4CC3F5'
const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })
const QUIET = 15000

type Status = 'loading' | 'live' | 'polling' | 'down'

/** Binance 실시간 연결로 봉을 받고, 연결이 막히면 5초마다 조회합니다. */
function useLiveBars(symbol: Symbol, interval: Interval, onPrice: (price: number | null) => void) {
  const [bars, setBars] = useState<LiveBar[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const report = useRef(onPrice)
  report.current = onPrice

  useEffect(() => {
    const controller = new AbortController()
    let socket: WebSocket | null = null
    let heard = 0, tries = 0, retryAt = 0, loading = false, loaded = false, wasLive = false
    setBars([]); setStatus('loading')

    const load = async (next: Status | null) => {
      if (loading) return
      loading = true
      try {
        const data = await getLiveBars(symbol, interval, controller.signal)
        if (controller.signal.aborted) return
        loaded = true
        setBars(data); report.current(data[data.length - 1].close)
        if (next) setStatus(next)
      } catch {
        if (!controller.signal.aborted && next) { setStatus('down'); report.current(null) }
      } finally { loading = false }
    }
    const connect = () => {
      let mine: WebSocket
      try { mine = new WebSocket(streamUrl(symbol, interval)) } catch { retryAt = performance.now() + 60000; return }
      socket = mine
      mine.onmessage = (event) => {
        const bar = parseTick(event.data)
        if (!bar || controller.signal.aborted || socket !== mine) return
        heard = performance.now(); tries = 0
        // 끊겼다가 다시 이어지면 그사이의 봉을 채웁니다.
        if (!wasLive) { wasLive = true; void load(null) }
        if (!loaded) return
        setBars((old) => mergeBar(old, bar)); setStatus('live'); report.current(bar.close)
      }
      mine.onclose = () => {
        if (socket !== mine) return
        socket = null; wasLive = false; tries++
        retryAt = performance.now() + Math.min(60000, 2000 * 2 ** tries)
      }
    }
    void load('polling')
    connect()
    const timer = window.setInterval(() => {
      const now = performance.now()
      if (socket && socket.readyState === 1 && heard && now - heard > QUIET) { const old = socket; old.onclose?.(new CloseEvent('close')); old.close() }
      if (!socket && now >= retryAt) connect()
      if (now - heard > QUIET || !heard || !loaded) void load('polling')
    }, 5000)
    return () => {
      controller.abort(); window.clearInterval(timer)
      const old = socket; socket = null; old?.close()
    }
  }, [symbol, interval])
  return { bars, status }
}

const label = (time: number, interval: Interval) => interval === '1d'
  ? new Date(time).toLocaleDateString('ko-KR', { month: 'numeric', day: 'numeric' })
  : new Date(time).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false })

export default function LiveChart({ symbol, onPrice }: { symbol: Symbol; onPrice: (price: number | null) => void }) {
  const [interval, setInterval] = useState<Interval>('15m')
  const { bars, status } = useLiveBars(symbol, interval, onPrice)
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  useEffect(() => {
    const node = box.current
    if (!node) return
    const sizes = new ResizeObserver(() => setWidth(node.clientWidth))
    sizes.observe(node)
    return () => sizes.disconnect()
  }, [])

  const height = width < 640 ? 340 : 460
  const axis = 78, plot = Math.max(1, width - axis)
  const shown = bars.slice(-Math.max(30, Math.min(120, Math.floor(plot / 9))))
  const last = shown[shown.length - 1]
  const focus = shown.find((b) => b.time === picked) ?? last
  const high = Math.max(...shown.map((b) => b.high)), low = Math.min(...shown.map((b) => b.low))
  const span = Math.max(1e-6, high - low), volume = Math.max(1e-9, ...shown.map((b) => b.volume))
  const bottom = height - 30, floor = bottom - 74
  const y = (v: number) => 16 + ((high - v) / span) * (floor - 16)
  const gap = plot / Math.max(1, shown.length)
  const x = (i: number) => (i + 0.5) * gap
  const every = Math.max(1, Math.ceil(76 / gap))
  const pick = (clientX: number) => {
    const left = box.current?.getBoundingClientRect().left ?? 0
    setPicked(shown[Math.floor((clientX - left) / gap)]?.time ?? null)
  }
  const pair = symbol.replace('USDT', '/USDT')
  const change = focus ? (focus.close / focus.open - 1) * 100 : 0

  return (
    <section aria-labelledby="live-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h2 id="live-title" className="text-[clamp(20px,2vw,26px)] font-extrabold">Binance {pair}</h2>
          <p role="status" className="flex items-center gap-2 text-[15px] font-bold">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${status === 'live' ? 'bg-magenta motion-safe:animate-pulse' : status === 'down' ? 'bg-[#8E94A8]' : 'bg-[#FFC21A]'}`} />
            {{ loading: '불러오는 중', live: import.meta.env.VITE_PROPOSAL ? '기록 재생 중' : '실시간', polling: '5초마다 갱신', down: '연결이 끊겨 다시 시도하는 중' }[status]}
          </p>
        </div>
        <div role="group" aria-label="봉 간격" className="flex">
          {INTERVALS.map(([key, name]) => (
            <button key={key} type="button" aria-pressed={key === interval} onClick={() => { setInterval(key); setPicked(null) }}
              className={`-ml-0.5 min-h-11 border-2 border-white px-4 text-[15px] font-bold first:ml-0 ${key === interval ? 'bg-white text-night' : 'hover:bg-white/15'}`}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <dl className="flex min-h-[24px] flex-wrap gap-x-5 gap-y-1 text-[15px] tabular-nums text-[#D5D8E2]">
        {focus && [['시가', money(focus.open)], ['고가', money(focus.high)], ['저가', money(focus.low)], ['종가', money(focus.close)],
          ['변동', `${change < 0 ? '−' : '+'}${Math.abs(change).toFixed(2)}%`], ['거래량', focus.volume.toLocaleString('en-US', { maximumFractionDigits: 1 })]].map(([name, value]) => (
          <div key={name} className="flex gap-1.5"><dt>{name}</dt><dd className="font-bold text-white">{value}</dd></div>
        ))}
      </dl>
      <div ref={box} style={{ height }} className="touch-pan-y" onPointerMove={(e) => pick(e.clientX)} onPointerDown={(e) => pick(e.clientX)} onPointerLeave={() => setPicked(null)}>
        {last && width > 0 && (
          <svg role="img" aria-label={`Binance ${pair} 봉차트, 지금 가격 ${money(last.close)} USDT`} width={width} height={height} className="block">
            {[0, 1, 2, 3, 4].map((n) => {
              const value = high - (span * n) / 4
              return <g key={n}><line x1="0" x2={plot} y1={y(value)} y2={y(value)} stroke="#30333D" />
                {Math.abs(y(value) - y(last.close)) > 20 && <text x={plot + 8} y={y(value) + 5} fill="#AEB3C2" fontSize="13">{money(value)}</text>}</g>
            })}
            {shown.map((b, i) => {
              const color = b.close >= b.open ? UP : DOWN
              const tall = (b.volume / volume) * 58
              return <g key={b.time} fill={color}>
                <rect x={x(i) - gap * 0.35} width={gap * 0.7} y={bottom - tall} height={tall} opacity="0.4" />
                <line x1={x(i)} x2={x(i)} y1={y(b.high)} y2={y(b.low)} stroke={color} strokeWidth="1.5" />
                <rect x={x(i) - gap * 0.35} width={gap * 0.7} y={y(Math.max(b.open, b.close))} height={Math.max(1.5, Math.abs(y(b.open) - y(b.close)))} />
                {(shown.length - 1 - i) % every === 0 && x(i) > 24 && x(i) < plot - 16 && <text x={x(i)} y={height - 8} fill="#AEB3C2" fontSize="13" textAnchor="middle">{label(b.time, interval)}</text>}
              </g>
            })}
            {picked !== null && focus && <line x1={x(shown.indexOf(focus))} x2={x(shown.indexOf(focus))} y1="0" y2={bottom} stroke="#FFFFFF" strokeDasharray="3 4" />}
            <line x1="0" x2={plot} y1={y(last.close)} y2={y(last.close)} stroke="#FFC21A" strokeDasharray="4 4" />
            <rect x={plot + 1} y={y(last.close) - 13} width={axis - 1} height="26" fill="#FFC21A" />
            <text x={plot + 8} y={y(last.close) + 5} fill="#15161C" fontSize="13" fontWeight="800">{money(last.close)}</text>
          </svg>
        )}
      </div>
    </section>
  )
}
