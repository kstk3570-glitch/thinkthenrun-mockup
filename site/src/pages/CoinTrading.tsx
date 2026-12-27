import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import TradingDemo from '../components/TradingDemo'
import EvaluationResults from '../components/EvaluationResults'
import WorkerTrading from './WorkerTrading'
import StrategySelector from '../components/StrategySelector'
import TriCoreChart from '../components/TriCoreChart'
import { evaluate, createPortfolio, defaults, feeRate, slippage, step } from '../trading/engine'
import type { Candle, Portfolio, Settings } from '../trading/engine'
import { getCandles } from '../trading/market'
import type { Symbol } from '../trading/market'

const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })
const button = 'rounded-full border border-line px-4 py-2 text-sm font-bold transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50'
const panel = 'rounded-2xl border border-line bg-white/75 p-5'

export default function CoinTrading() {
  return import.meta.env.VITE_PAPER_WORKER === "true" && import.meta.env.DEV ? <WorkerTrading /> : <BrowserTrading />
} 

function BrowserTrading() {
  const [symbol, setSymbol] = useState<Symbol>('BTCUSDT')
  const [candles, setCandles] = useState<Candle[]>([])
  const [error, setError] = useState('')
  const [lastRefresh, setLastRefresh] = useState<number | null>(null)
  const [latency, setLatency] = useState<number | null>(null)
  const [running, setRunning] = useState(false)
  const [settings, setSettings] = useState<Settings>(defaults)
  const [draft, setDraft] = useState<Settings>(defaults)
  const [message, setMessage] = useState('')
  const [portfolio, setPortfolio] = useState<Portfolio>(() => createPortfolio(defaults.initial))
  const portfolioRef = useRef(portfolio)
  const [test, setTest] = useState<ReturnType<typeof evaluate> | null>(null)
  const commit = (p: Portfolio) => { portfolioRef.current = p; setPortfolio(p) }

  useEffect(() => {
    let active = true
    let pending = false
    let controller: AbortController | null = null
    const refresh = async () => {
      if (pending) return
      pending = true
      controller = new AbortController()
      const timeout = window.setTimeout(() => controller?.abort(), 15000)
      const started = performance.now()
      try {
        const data = await getCandles(symbol, controller.signal)
        if (active) { setCandles(data); setError(''); setLastRefresh(Date.now()); setLatency(Math.round(performance.now() - started)) }
      } catch {
        if (active) { setError('시세를 불러올 수 없습니다. 지역 제한 또는 네트워크 상태를 확인하세요.'); setRunning(false) }
      } finally { pending = false; window.clearTimeout(timeout) }
    }
    void refresh()
    const timer = window.setInterval(() => void refresh(), 20000)
    return () => { active = false; controller?.abort(); window.clearInterval(timer) }
  }, [symbol])

  useEffect(() => {
    if (!running || !candles.length) return
    let p = portfolioRef.current
    const next = candles.filter(c => c.time > p.lastTime)
    if (next.length && p.lastTime && next[0].time - p.lastTime > 900000) {
      setRunning(false)
      setMessage('시세 누락이 감지되어 모의매매를 중지했습니다. 초기화 후 다시 시작하세요.')
      return
    }
    for (let i = 0; i < candles.length; i++) {
      if (candles[i].time > p.lastTime) p = step(p, candles, i, settings)
    }
    if (p !== portfolioRef.current) { portfolioRef.current = p; setPortfolio(p) }
  }, [candles, running, settings])

  const start = () => {
    const latest = candles[candles.length - 1]
    if (!latest || error || candles.length <= settings.slow + 1) return
    commit({ ...portfolioRef.current, lastTime: latest.time })
    setMessage('새로 마감되는 15분봉부터 모의매매를 평가합니다.')
    setRunning(true)
  }
  const changeSymbol = (value: Symbol) => {
    setSymbol(value); setCandles([]); setTest(null); setError(''); setMessage('')
    commit(createPortfolio(settings.initial))
  }
  const apply = () => {
    if (!Number.isFinite(draft.initial) || draft.initial <= 0 || !Number.isFinite(draft.allocation)
      || draft.allocation <= 0 || draft.allocation > 100 || !Number.isInteger(draft.fast)
      || !Number.isInteger(draft.slow) || draft.fast < 2 || draft.slow <= draft.fast || draft.slow > 100
      || (draft.strategy === 'rsi' && draft.slow > 49)) {
      setMessage('초기 자금은 양수, 비중은 0~100%, 이동평균은 2 ≤ 단기 < 장기 ≤ 100이어야 합니다.')
      return
    }
    setSettings({ ...draft }); commit(createPortfolio(draft.initial)); setTest(null)
    setMessage('설정을 적용하고 모의 자산을 초기화했습니다.')
  }
  const latest = candles[candles.length - 1]
  const equity = portfolio.cash + portfolio.quantity * (latest?.close ?? 0)
  const points = candles.slice(-80)
  const min = Math.min(...points.map(c => c.close)), max = Math.max(...points.map(c => c.close))
  const line = points.map((c, i) => `${i * 600 / Math.max(1, points.length - 1)},${110 - (c.close - min) / Math.max(0.000001, max - min) * 100}`).join(' ')

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl space-y-5 px-5 py-12">
      <PageMeta title="코인 자동매매 | ThinkThenRun" description="Binance 현물 시세 기반 자동매매 모의 실험실" />
      <Link to="/services" className="text-sm font-bold text-rose-700">← 서비스 목록</Link>
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-rose-700">Trading Lab</p>
        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">코인 자동매매</h1>
        <p className="mt-2 text-muted">Binance 현물 공개 시세로 전략을 검증하는 모의매매 실험실입니다. 실제 주문은 실행하지 않습니다.</p>
      </header>
      <TradingDemo />
      <section className={panel}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">마켓 시세</h2>
          <select aria-label="거래 종목" disabled={running} value={symbol} onChange={e => changeSymbol(e.target.value as Symbol)} className={button}>
            <option value="BTCUSDT">BTC / USDT</option><option value="ETHUSDT">ETH / USDT</option>
          </select>
        </div>
        <p className="mt-2 text-xs text-muted" role="status">
          시세 조회 · {error ? '실패' : lastRefresh ? '정상' : '조회 중'}
          {lastRefresh && ` · 최근 성공 ${new Date(lastRefresh).toLocaleTimeString('ko-KR')} · ${latency} ms`}
        </p>
        {error && <p role="alert" className="mt-3 text-sm text-rose-700">{error}</p>}
        <p className="mt-3 text-2xl font-extrabold">{latest ? `${money(latest.close)} USDT` : '시세 대기 중'}</p>
        <p className="text-xs text-muted">최근 마감 15분봉 {latest && `· ${new Date(latest.time + 900000).toLocaleString('ko-KR')}`}</p>
        {points.length > 1 && <svg role="img" aria-label="최근 종가 추이" viewBox="0 0 600 120" className="mt-4 h-32 w-full" preserveAspectRatio="none"><polyline points={line} fill="none" stroke="#be123c" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>}
      </section>
      <TriCoreChart symbol={symbol} />
      <div className="grid gap-5 md:grid-cols-2">
        <section className={panel}>
          <h2 className="text-xl font-extrabold">전략 설정</h2>
          <p className="mt-1 text-sm text-muted">이동평균 상향 교차 시 매수, 하향 교차 시 전량 매도합니다.</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {([['initial', '초기 자금 (USDT)'], ['allocation', '매수 비중 (%)']] as const).map(([key, label]) =>
              <label key={key} className="text-sm font-semibold">{label}
                <input type="number" value={Number.isNaN(draft[key]) ? '' : draft[key]} disabled={running}
                  onChange={e => setDraft({ ...draft, [key]: e.target.valueAsNumber })}
                  className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2" />
              </label>
            )}
          </div>
          <StrategySelector settings={draft} disabled={running} onChange={setDraft} />
          <button type="button" disabled={running} onClick={apply} className={`${button} mt-4`}>설정 적용 및 초기화</button>
          <p className="mt-3 text-xs text-muted">가정 수수료 {feeRate * 100}% · 슬리피지 {slippage * 100}%</p>
        </section>
        <section className={panel}>
          <h2 className="text-xl font-extrabold">모의매매</h2>
          <p className="mt-2 text-sm text-muted">상태 · {running ? '실행 중' : '중지'}</p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>평가 자산</dt><dd className="font-bold">{money(equity)} USDT</dd></div>
            <div className="flex justify-between"><dt>수익률</dt><dd>{((equity / settings.initial - 1) * 100).toFixed(2)}%</dd></div>
            <div className="flex justify-between"><dt>현금</dt><dd>{money(portfolio.cash)} USDT</dd></div>
            <div className="flex justify-between"><dt>보유 수량</dt><dd>{portfolio.quantity.toFixed(8)}</dd></div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" disabled={running || !!error || candles.length <= settings.slow + 1} onClick={start} className={button}>시작</button>
            <button type="button" disabled={!running} onClick={() => { setRunning(false); setMessage('모의매매를 중지했습니다.') }} className={button}>중지</button>
            <button type="button" disabled={running} onClick={() => { commit(createPortfolio(settings.initial)); setMessage('모의 자산을 초기화했습니다.') }} className={button}>초기화</button>
          </div>
        </section>
      </div>
      {message && <p role="status" className="text-sm text-rose-700">{message}</p>}
      <section className={panel}>
        <h2 className="text-xl font-extrabold">백테스트</h2>
        <p className="mt-1 text-sm text-muted">현재 설정과 조회된 마감 봉을 사용합니다. 다음 봉 시가에 비용을 반영해 체결을 가정합니다.</p>
        <button type="button" disabled={!!error || candles.length <= settings.slow + 1} onClick={() => setTest(evaluate(candles, settings))} className={`${button} mt-3`}>백테스트 실행</button>
        {test && <EvaluationResults result={test} />}
      </section>
      <section className={panel}>
        <h2 className="text-xl font-extrabold">모의 체결 내역</h2>
        {!portfolio.fills.length ? <p className="mt-2 text-sm text-muted">아직 체결 내역이 없습니다.</p> :
          <div className="mt-3 overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th>시간</th><th>구분</th><th>가격</th><th>수량</th><th>수수료</th></tr></thead>
            <tbody>{portfolio.fills.map(f => <tr key={f.time}><td className="py-2">{new Date(f.time).toLocaleString('ko-KR')}</td><td>{f.side === 'buy' ? '매수' : '매도'}</td><td>{money(f.price)}</td><td>{f.quantity.toFixed(8)}</td><td>{money(f.fee)}</td></tr>)}</tbody></table></div>}
      </section>
      <p className="text-xs text-muted">브라우저가 열린 동안만 동작하며 새로고침하면 모의 기록이 초기화됩니다. 모의 결과는 실제 체결이나 수익을 보장하지 않습니다.</p>
    </main>
  )
}

