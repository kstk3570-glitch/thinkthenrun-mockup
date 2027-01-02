import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import FlatCandles from '../components/FlatCandles'
import LiveChart from '../components/LiveChart'
import PaperMonitor, { type EquityPoint, type LogEntry } from '../components/PaperMonitor'
import TradingDemo from '../components/TradingDemo'
import EvaluationResults from '../components/EvaluationResults'
import WorkerTrading from './WorkerTrading'
import StrategySelector from '../components/StrategySelector'
import TriCoreChart from '../components/TriCoreChart'
import { actionButton, bandTitle, body, field, labTitle, pageMain, pageTitle, plainButton, wrap } from '../components/ui'
import { backtest, evaluate, createPortfolio, defaults, feeRate, signal, slippage, step } from '../trading/engine'
import type { Candle, Portfolio, Settings } from '../trading/engine'
import { getChartCandles, getPrice } from '../trading/market'
import type { Symbol } from '../trading/market'
import { guideLines, isTriCore, strategyName, triCoreBox, validSettings } from '../trading/strategies'
import type { CandleRun } from '../motion/candles'
import Scene from '../motion/Scene'

const money = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 })
const SYMBOLS: [Symbol, string][] = [['BTCUSDT', '비트코인'], ['ETHUSDT', '이더리움']]
/** 첫 화면 입체 차트에 세우는 봉 수, 24시간 */
const SHOWN = 96

const loadCandles = (input: { current: CandleRun }) => () =>
  import('../motion/candles').then((m) => ({ default: m.createCandles(input) }))

export default function CoinTrading() {
  return import.meta.env.VITE_PAPER_WORKER === "true" && import.meta.env.DEV ? <WorkerTrading /> : <BrowserTrading />
} 

function BrowserTrading() {
  const [symbol, setSymbol] = useState<Symbol>('BTCUSDT')
  const [candles, setCandles] = useState<Candle[]>([])
  const [error, setError] = useState('')
  const [running, setRunning] = useState(false)
  const runningRef = useRef(false)
  runningRef.current = running
  const [settings, setSettings] = useState<Settings>(defaults)
  const [draft, setDraft] = useState<Settings>(defaults)
  const [message, setMessage] = useState('')
  const [portfolio, setPortfolio] = useState<Portfolio>(() => createPortfolio(defaults.initial))
  const portfolioRef = useRef(portfolio)
  const [test, setTest] = useState<ReturnType<typeof evaluate> | null>(null)
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [live, setLive] = useState<number | null>(null)
  const liveRef = useRef(live)
  liveRef.current = live
  const heard = useRef(0)
  const onPrice = (price: number | null) => { if (price !== null) heard.current = performance.now(); setLive(price) }
  const [points, setPoints] = useState<EquityPoint[]>([])
  const [log, setLog] = useState<LogEntry[]>([])
  const commit = (p: Portfolio) => { portfolioRef.current = p; setPortfolio(p) }
  const note = (...entries: LogEntry[]) => {
    const newest = [...entries].reverse()
    setLog((old) => [...newest, ...old].slice(0, 200))
  }
  const resetPaper = (initial: number) => { commit(createPortfolio(initial)); setStartedAt(null); setPoints([]); setLog([]) }

  useEffect(() => {
    let active = true
    let pending = false
    let failures = 0
    let controller: AbortController | null = null
    const refresh = async () => {
      if (pending) return
      pending = true
      controller = new AbortController()
      const timeout = window.setTimeout(() => controller?.abort(), 15000)
      try {
        const data = await getChartCandles(symbol, controller.signal)
        if (active) { failures = 0; setCandles(data); setError('') }
      } catch {
        if (!active) return
        failures++
        // 잠깐 끊긴 것이면 이어 갑니다. 놓친 봉은 다음 조회 때 차례로 처리됩니다.
        if (runningRef.current && failures < 3) return
        if (runningRef.current) note({ time: Date.now(), text: '시세를 세 번 연속 불러오지 못해 멈췄습니다.' })
        setError('시세를 불러오지 못했습니다. 지역 제한이나 네트워크 상태를 확인해 주세요. 20초마다 다시 시도합니다.')
        setRunning(false)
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
      note({ time: Date.now(), text: '시세가 중간에 비어 멈췄습니다.' })
      setMessage('시세가 중간에 비어 모의매매를 멈췄습니다. 처음으로 되돌린 뒤 다시 시작하세요.')
      return
    }
    const entries: LogEntry[] = []
    for (let i = 0; i < candles.length; i++) {
      if (candles[i].time <= p.lastTime) continue
      const before = p.fills.length
      p = step(p, candles, i, settings)
      const fill = p.fills.length > before ? p.fills[0] : null
      const found = signal(candles, i, settings)
      const wanted = p.quantity > 0 ? found === 'sell' : found === 'buy'
      if (fill) entries.push({ time: fill.time, text: fill.side === 'buy'
        ? `${money(fill.price)} USDT에 샀습니다.`
        : `${money(fill.price)} USDT에 팔았습니다. 손익 ${fill.realized < 0 ? '−' : '+'}${money(Math.abs(fill.realized))} USDT.` })
      entries.push({ time: candles[i].time + 900000, text: `봉 마감 ${money(candles[i].close)} USDT, ${wanted ? (found === 'buy' ? '매수 신호가 나왔습니다.' : '매도 신호가 나왔습니다.') : p.quantity > 0 ? '신호가 없어 계속 보유합니다.' : '신호가 없어 기다립니다.'}` })
    }
    if (p !== portfolioRef.current) { commit(p); note(...entries) }
  }, [candles, running, settings])

  // 지금 가격은 손익을 보여 줄 때만 씁니다. 매매 판단은 마감된 봉으로만 합니다.
  const watching = running || portfolio.quantity > 0
  useEffect(() => {
    if (!watching) return
    const controller = new AbortController()
    let pending = false
    const refresh = async () => {
      if (pending) return
      pending = true
      try {
        // 실시간 차트가 방금 받은 가격이 있으면 그대로 씁니다.
        const fresh = liveRef.current !== null && performance.now() - heard.current < 10000
        const price = fresh ? liveRef.current! : await getPrice(symbol, controller.signal)
        if (controller.signal.aborted) return
        if (!fresh) setLive(price)
        const p = portfolioRef.current
        // 오래 켜 두면 점을 하나 걸러 덜어 내 처음부터의 흐름을 남깁니다.
        if (running) setPoints((old) => [...(old.length >= 600 ? old.filter((_, i) => i % 2 === 0) : old), { time: Date.now(), equity: p.cash + p.quantity * price }])
      } catch { if (!controller.signal.aborted) setLive(null) }
      finally { pending = false }
    }
    void refresh()
    const timer = window.setInterval(() => void refresh(), 5000)
    return () => { controller.abort(); window.clearInterval(timer) }
  }, [watching, running, symbol])

  const stop = () => { setRunning(false); note({ time: Date.now(), text: '모의매매를 멈췄습니다.' }); setMessage('모의매매를 멈췄습니다.') }
  const start = () => {
    const latest = candles[candles.length - 1]
    if (!latest || error || candles.length <= settings.slow + 1) return
    commit({ ...portfolioRef.current, lastTime: latest.time })
    setStartedAt((old) => old ?? Date.now())
    note({ time: Date.now(), text: `${strategyName(settings.strategy)} 전략으로 시작했습니다.` })
    setMessage('지금부터 마감되는 15분봉으로 모의매매를 합니다.')
    setRunning(true)
  }
  const changeSymbol = (value: Symbol) => {
    if (value === symbol) return
    // TriCore 자동 박스 길이는 종목마다 달라, 직접 바꾸지 않았다면 새 종목에 맞춥니다.
    const fit = (s: Settings) => isTriCore(s.strategy) && s.slow === triCoreBox(symbol) ? { ...s, slow: triCoreBox(value) } : s
    setDraft(fit); setSettings(fit)
    setSymbol(value); setCandles([]); setTest(null); setError(''); setMessage('')
    resetPaper(settings.initial); setLive(null)
  }
  const apply = () => {
    if (!validSettings(draft)) {
      setMessage(`처음 자금은 0보다 크게, 매수 비중은 0 초과 100 이하로 넣어 주세요. 봉 수는 2 이상이고 둘째 값이 더 커야 하며 ${draft.strategy === 'rsi' ? 49 : 100}을 넘을 수 없습니다.`)
      return
    }
    setSettings({ ...draft }); resetPaper(draft.initial); setTest(null)
    setMessage(`${strategyName(draft.strategy)} 전략을 적용하고 모의 자산을 처음으로 되돌렸습니다.`)
  }

  const latest = candles[candles.length - 1]
  const price = live ?? latest?.close ?? null
  const ready = !error && candles.length > settings.slow + 1
  const dirty = (['initial', 'allocation', 'fast', 'slow', 'strategy'] as const).some((key) => draft[key] !== settings[key])

  // 고르는 중인 전략을 바로 입체 차트에 보여 줍니다. 값이 잘못되면 마지막으로 적용한 설정을 씁니다.
  const preview = validSettings(draft) ? draft : settings
  const run = useMemo<CandleRun | null>(() => {
    if (!candles.length) return null
    const shown = candles.slice(-SHOWN)
    const fills = backtest(candles, preview).portfolio.fills.filter((fill) => fill.time >= shown[0].time)
    return { candles: shown, lines: guideLines(candles, preview, SHOWN), fills: fills.slice(0, 40) }
  }, [candles, preview.strategy, preview.fast, preview.slow, preview.initial, preview.allocation])

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta title="코인 자동매매 | ThinkThenRun" description="Binance 현물 시세로 매매전략을 시험하는 모의매매 실험실입니다. 실제 주문은 넣지 않습니다." />

      <div className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-8 pt-[clamp(28px,3vw,44px)]`}>
          <Link to="/services" className="inline-flex min-h-11 items-center self-start text-[17px] font-bold underline underline-offset-4 hover:text-[#FF8CC0]">서비스로 돌아가기</Link>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h1 className={pageTitle}>코인 자동매매</h1>
            <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] leading-[1.6]">실제 시세로 매매전략을 시험합니다. 돈은 쓰지 않고, 실제 주문도 넣지 않습니다.</p>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
            <div>
              <p className="text-[clamp(32px,4.4vw,60px)] font-extrabold leading-[1.18] tracking-[-0.03em] tabular-nums">{price !== null ? `${money(price)} USDT` : '시세 대기 중'}</p>
              <p className="text-[15px] leading-[1.6] text-[#D5D8E2]">{live !== null ? (import.meta.env.VITE_PROPOSAL ? 'Binance 시세 기록의 가격' : 'Binance에서 지금 거래되는 가격') : latest ? `${new Date(latest.time + 900000).toLocaleString('ko-KR')}에 마감한 가격` : '시세를 불러오는 중입니다.'}</p>
            </div>
            <div role="group" aria-label="거래 종목" className="flex">
              {SYMBOLS.map(([value, name]) => (
                <button key={value} type="button" disabled={running} aria-pressed={value === symbol} onClick={() => changeSymbol(value)}
                  className={`min-h-[52px] border-2 border-white px-6 text-[17px] font-bold disabled:cursor-not-allowed disabled:opacity-50 ${value === symbol ? 'bg-white text-night' : 'enabled:hover:bg-white/15'}`}>
                  {name}
                </button>
              ))}
            </div>
          </div>
          {error && <p role="alert" className="text-[17px] font-bold text-[#FF8CC0]">{error}</p>}
        </div>
        <div className={`${wrap} pt-10`}><LiveChart symbol={symbol} onPrice={onPrice} /></div>
        <div className={`${wrap} pt-[clamp(48px,6vw,88px)]`}>
          <h2 className={bandTitle}>전략이 사고판 자리</h2>
          <p className="mt-3 max-w-[40em] text-[17px] leading-[1.65] text-[#D5D8E2]">최근 24시간의 Binance 시세에 전략을 돌린 결과입니다. 아래에서 전략을 바꾸면 사고파는 자리가 바뀝니다. 흰 표시는 산 자리, 노란 표시는 판 자리입니다.</p>
        </div>
        <div className="mt-4 h-[clamp(300px,38vw,560px)] pb-8">
          {run && <LiveScene key={`${symbol}-${run.candles[0].time}`} run={run} label={`최근 24시간 시세의 입체 봉차트, ${strategyName(preview.strategy)} 전략이 사고판 자리 표시`} />}
        </div>
      </div>

      <section aria-labelledby="strategy-title" className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-8 py-[clamp(48px,6vw,88px)]`}>
          <h2 id="strategy-title" className={bandTitle}>매매전략을 고르세요</h2>
          <StrategySelector settings={draft} symbol={symbol} disabled={running} onChange={setDraft} />
          <div className="grid gap-4 sm:grid-cols-2">
            {([['initial', '처음 자금 (USDT)'], ['allocation', '매수 비중 (%)']] as const).map(([key, label]) => (
              <label key={key} className="font-bold">{label}
                <input type="number" value={Number.isNaN(draft[key]) ? '' : draft[key]} disabled={running}
                  onChange={e => setDraft({ ...draft, [key]: e.target.valueAsNumber })} className={field} />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <button type="button" disabled={running} onClick={apply} className={actionButton}>이 전략 적용하기</button>
            <p className="max-w-[36em] text-[15px] leading-[1.6]">
              적용하면 모의 자산이 처음으로 돌아갑니다. 수수료 {feeRate * 100}%와 체결 오차 {slippage * 100}%를 빼고 계산합니다.
            </p>
          </div>
          {message && <p role="status" className="text-[17px] font-bold">{message}</p>}
        </div>
      </section>

      <section aria-labelledby="paper-title" className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div>
            <h2 id="paper-title" className={bandTitle}>모의매매</h2>
            <p className={`${body} mt-3 text-[#444855]`}>
              <strong className="text-night">{strategyName(settings.strategy)}</strong> 전략, {running ? '실행 중입니다.' : '멈춰 있습니다.'}
              {dirty && ' 위에서 고른 설정은 아직 적용하지 않았습니다.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={running || !ready} onClick={start} className={actionButton}>시작</button>
            <button type="button" disabled={!running} onClick={stop} className={plainButton}>멈춤</button>
            <button type="button" disabled={running} onClick={() => { resetPaper(settings.initial); setMessage('모의 자산을 처음으로 되돌렸습니다.') }} className={plainButton}>처음으로</button>
          </div>
        </div>
        <PaperMonitor portfolio={portfolio} initial={settings.initial} price={price} live={live !== null} running={running} startedAt={startedAt}
          points={points} log={log} next={latest ? signal(candles, candles.length - 1, settings) : null} lastBar={latest?.time ?? null} />
      </section>

      <div className="bg-fog">
        <section aria-labelledby="test-title" className={`${wrap} py-[clamp(56px,7vw,104px)]`}>
          <h2 id="test-title" className={labTitle}>백테스트</h2>
          <p className={`${body} mt-3 max-w-[40em] text-[#444855]`}>
            <strong className="text-night">{strategyName(settings.strategy)}</strong> 전략을 최근 약 5일치 시세에 돌려 봅니다. 신호가 난 다음 봉의 시가에 체결된 것으로 봅니다.
          </p>
          <button type="button" disabled={!ready} onClick={() => setTest(evaluate(candles, settings))} className={`${actionButton} mt-6`}>백테스트 실행</button>
          {test && <EvaluationResults result={test} />}
        </section>
      </div>

      <TriCoreChart symbol={symbol} rule={isTriCore(draft.strategy) && validSettings(draft) ? { box: draft.slow, buy: draft.fast } : undefined} />

      <div className="bg-fog">
        <div className={`${wrap} flex flex-col gap-12 py-[clamp(56px,7vw,104px)]`}>
          <TradingDemo />
          <p className="border-t-2 border-night pt-5 text-[15px] leading-[1.6] text-[#444855]">
            모의매매는 이 화면을 열어 둔 동안만 움직이고, 새로고침하면 기록이 사라집니다. 결과는 실제 체결이나 수익을 뜻하지 않으며 투자 권유가 아닙니다.
          </p>
        </div>
      </div>
    </main>
  )
}

/** 봉이 바뀌면 key로 새로 만들고, 전략만 바뀌면 선과 뿔만 움직입니다. */
function LiveScene({ run, label }: { run: CandleRun; label: string }) {
  const input = useRef(run)
  input.current = run
  return <Scene load={loadCandles(input)} watch={run} tone="light" label={label} fallback={<FlatCandles run={run} />} className="h-full" />
}
