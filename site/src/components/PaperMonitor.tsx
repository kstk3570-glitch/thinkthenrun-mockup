import { useEffect, useState } from 'react'
import type { Portfolio } from '../trading/engine'
import { summarize, type Trade } from '../trading/trades'
import { itemTitle } from './ui'

export type EquityPoint = { time: number; equity: number }
export type LogEntry = { time: number; text: string }

const BAR = 900000
const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })
// 반올림해서 0이면 부호와 색을 붙이지 않습니다.
const sign = (n: number) => (Math.abs(n) < 0.005 ? 0 : Math.sign(n))
const signed = (n: number) => `${['−', '', '+'][sign(n) + 1]}${money(Math.abs(n))}`
const tone = (n: number) => ['text-[#0B6291]', '', 'text-magenta-deep'][sign(n) + 1]
const clock = (time: number) => new Date(time).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' })

function span(ms: number) {
  const minutes = Math.max(0, Math.floor(ms / 60000))
  const hours = Math.floor(minutes / 60)
  return hours ? `${hours}시간 ${minutes % 60}분` : `${minutes}분`
}

function EquityChart({ points, initial }: { points: EquityPoint[]; initial: number }) {
  const values = points.map((p) => p.equity)
  const reach = Math.max(initial * 0.0005, ...values.map((v) => Math.abs(v - initial))) * 1.15
  const from = points[0].time, width = Math.max(1, points[points.length - 1].time - from)
  const y = (v: number) => 50 - ((v - initial) / reach) * 48
  const line = points.map((p) => `${((p.time - from) / width) * 100},${y(p.equity)}`).join(' ')
  const total = values[values.length - 1] - initial
  return (
    <figure>
      <svg role="img" aria-label={`시작한 뒤 모의 자산 흐름, 지금 ${signed(total)} USDT`} viewBox="0 0 100 100" preserveAspectRatio="none" className="h-44 w-full bg-fog lg:h-56">
        <line x1="0" x2="100" y1="50" y2="50" stroke="#15161C" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
        <polyline points={line} fill="none" stroke={['#0B6291', '#15161C', '#F2308B'][sign(total) + 1]} strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="mt-2 text-[15px] leading-[1.6] text-[#565B69]">점선이 처음 자금 {money(initial)} USDT입니다. 선이 위에 있으면 수익, 아래에 있으면 손실입니다.</figcaption>
    </figure>
  )
}

function TradeRow({ trade, now, price }: { trade: Trade; now: number; price: number | null }) {
  const result = trade.open ? (sign(trade.profit) < 0 ? '손실 중' : sign(trade.profit) > 0 ? '수익 중' : '본전') : sign(trade.profit) < 0 ? '손실로 끝남' : sign(trade.profit) > 0 ? '수익으로 끝남' : '본전으로 끝남'
  return (
    <li className="grid grid-cols-2 gap-x-6 gap-y-3 border-t-2 border-night py-5 text-[17px] leading-[1.5] tabular-nums lg:grid-cols-[1.1fr_1.5fr_1.5fr_1.3fr] lg:items-center">
      <div>
        <p className={itemTitle}>{trade.id}번째 거래</p>
        <p className="font-bold">{trade.open ? `보유 중, ${span(now - trade.boughtAt)}째` : `끝남, ${span((trade.soldAt ?? now) - trade.boughtAt)} 보유`}</p>
      </div>
      <div className="col-start-1 lg:col-start-auto">
        <p className="text-[15px] text-[#565B69]">산 가격</p>
        <p className="font-bold">{money(trade.buyPrice)}</p>
        <p className="text-[15px] text-[#565B69]">{clock(trade.boughtAt)}</p>
      </div>
      <div>
        <p className="text-[15px] text-[#565B69]">{trade.open ? '지금 가격' : '판 가격'}</p>
        <p className="font-bold">{trade.open ? (price === null ? '대기' : money(price)) : money(trade.sellPrice ?? 0)}</p>
        <p className="text-[15px] text-[#565B69]">{trade.soldAt ? clock(trade.soldAt) : '매도 신호를 기다리는 중'}</p>
      </div>
      <div className={`col-start-2 row-start-1 text-right lg:col-start-auto lg:row-start-auto ${tone(trade.profit)}`}>
        <p className="text-[clamp(20px,2vw,26px)] font-extrabold">{signed(trade.profit)} USDT</p>
        <p className="font-bold">{signed(trade.percent)}%, {result}</p>
      </div>
    </li>
  )
}

/** 모의매매가 지금 벌고 있는지 잃고 있는지, 거래 하나하나가 어떤 상태인지 보여 줍니다. */
export default function PaperMonitor({ portfolio, initial, price, live, running, startedAt, points, log, next, lastBar }: {
  portfolio: Portfolio; initial: number; price: number | null
  /** 지금 가격이면 true, 마지막 마감 가격이면 false */
  live: boolean
  running: boolean; startedAt: number | null; points: EquityPoint[]; log: LogEntry[]
  /** 마지막 마감 봉에서 나온 신호 */
  next: 'buy' | 'sell' | null; lastBar: number | null
}) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!running) return
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [running])

  if (!startedAt) {
    return <p className="border-t-2 border-night pt-5 text-[17px] leading-[1.65] text-[#444855]">시작을 누르면 수익과 손실, 거래별 진행 상황이 여기에 나옵니다.</p>
  }
  const s = summarize(portfolio, initial, price)
  const holding = portfolio.quantity > 0
  const headline = !s.trades.length ? '아직 거래가 없습니다' : sign(s.total) > 0 ? '수익이 나고 있습니다' : sign(s.total) < 0 ? '손실이 나고 있습니다' : '본전입니다'
  const left = lastBar === null ? 0 : Math.max(0, Math.ceil((lastBar + 2 * BAR - now) / 1000))
  const doing = !running ? '멈춤' : holding ? (next === 'sell' ? '매도 신호가 나옴' : '보유 중, 매도 신호 대기') : next === 'buy' ? '매수 신호가 나옴' : '매수 신호 대기'
  const facts: [string, string, number][] = [
    ['평가 자산', `${money(s.equity)} USDT`, 0],
    ['끝난 거래 손익', `${signed(s.realized)} USDT`, s.realized],
    ['보유 중인 손익', `${signed(s.unrealized)} USDT`, s.unrealized],
    ['수익으로 끝난 거래', s.closed ? `${s.closed}번 중 ${s.wins}번` : '아직 없음', 0]
  ]
  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-7 border-t-2 border-night pt-7 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className={tone(s.total)}>
            <p className="text-[clamp(20px,2vw,26px)] font-extrabold leading-[1.3]" role="status">{headline}</p>
            <p className="text-[clamp(40px,6vw,80px)] font-extrabold leading-[1.15] tracking-[-0.03em] tabular-nums">{signed(s.total)}</p>
            <p className="text-[clamp(20px,2vw,26px)] font-extrabold tabular-nums">USDT, {signed(s.percent)}%</p>
          </div>
          <p className="text-[17px] leading-[1.65]">
            <strong>{doing}</strong>
            {running && `. 다음 봉 마감까지 ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}
            {running && next && (holding ? next === 'sell' : next === 'buy') && '. 이 봉이 마감되면 봉의 시가에 체결된 것으로 기록합니다'}
          </p>
          <p className="text-[15px] leading-[1.6] text-[#565B69]">
            {clock(startedAt)}에 시작{running && `, ${span(now - startedAt)}째`}. {price === null ? '가격을 기다리는 중입니다.' : live ? `지금 가격 ${money(price)} USDT로 계산합니다.` : `마지막 마감 가격 ${money(price)} USDT로 계산합니다.`}
          </p>
        </div>
        {points.length > 1 && <EquityChart points={points} initial={initial} />}
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-4">
        {facts.map(([name, value, n]) => (
          <div key={name} className="flex flex-col-reverse justify-end">
            <dt className="text-[15px] text-[#565B69]">{name}</dt>
            <dd className={`text-[clamp(19px,2vw,26px)] font-extrabold leading-[1.35] tabular-nums ${tone(n)}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <section aria-labelledby="trades-title">
        <h3 id="trades-title" className={`${itemTitle} mb-4`}>거래별 진행 상황</h3>
        {s.trades.length
          ? <ul>{s.trades.map((trade) => <TradeRow key={trade.id} trade={trade} now={now} price={price} />)}</ul>
          : <p className="border-t-2 border-night pt-5 text-[17px] leading-[1.65] text-[#444855]">15분봉이 마감될 때마다 신호를 확인합니다. 신호가 나지 않으면 몇 시간 동안 거래가 없을 수도 있습니다.</p>}
        {s.trades.length > 0 && <p className="text-[15px] leading-[1.6] text-[#565B69]">손익에는 살 때 비용이 들어 있고, 팔 때 비용은 팔린 뒤에 반영됩니다. 가격 단위는 USDT입니다.</p>}
      </section>
      <section aria-labelledby="log-title">
        <h3 id="log-title" className={`${itemTitle} mb-4`}>진행 기록</h3>
        <ol tabIndex={0} aria-label="진행 기록" className="max-h-72 overflow-y-auto border-t-2 border-night">
          {log.map((entry, i) => (
            <li key={`${entry.time}-${log.length - i}`} className="grid grid-cols-[minmax(0,1fr)] gap-x-6 border-b border-[#A9AEBC] py-3 text-[17px] leading-[1.5] tabular-nums sm:grid-cols-[170px_minmax(0,1fr)]">
              <time className="text-[15px] leading-[1.7] text-[#565B69]" dateTime={new Date(entry.time).toISOString()}>{clock(entry.time)}</time>
              <span>{entry.text}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
