import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import TradingDemo from '../components/TradingDemo'
import WorkerMonitor from '../components/WorkerMonitor'
import CoordinatorSession from '../components/CoordinatorSession'
import WorkerBacktest from '../components/WorkerBacktest'
import StrategySelector from '../components/StrategySelector'
import TriCoreChart from '../components/TriCoreChart'
import type { Symbol } from '../trading/market'
import type { Settings } from '../trading/engine'
import SettingsReview, { validConfiguration, type PaperConfiguration } from '../components/SettingsReview'
import { downloadPaperFills, type PaperFill } from '../trading/paperCsv'

type WorkerState = {
  strategy_api_version?: number
  symbol: string
  settings: Settings
  running: boolean
  coordinator_session?: { running: boolean } | null
  error: string
  last_price: number | null
  risk_limit: number
  risk: { day: string; opening_equity: number; blocked: boolean; loss_pct: number } | null
  events: { time: number; kind: string; message: string }[]
  portfolio: { cash: number; quantity: number; fills: PaperFill[] }
}
const btn = 'rounded-full border border-line px-4 py-2 text-sm font-bold hover:bg-rose-50 disabled:opacity-50'
const panel = 'rounded-2xl border border-line bg-white/75 p-5'

export default function WorkerTrading() {
  const [state, setState] = useState<WorkerState | null>(null)
  const [draft, setDraft] = useState<Settings | null>(null)
  const [riskLimit, setRiskLimit] = useState(5)
  const [review, setReview] = useState<PaperConfiguration | null>(null)
  const initialized = useRef(false)
  const [symbol, setSymbol] = useState('BTCUSDT')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const load = useCallback(async () => {
    try {
      const response = await fetch('/paper-api/state')
      if (!response.ok) throw new Error('작업 프로세스에 연결할 수 없습니다.')
      const data: WorkerState = await response.json()
      if (!initialized.current) { setSymbol(data.symbol); setRiskLimit(data.risk_limit); initialized.current = true }
      setState(data)
      setDraft(current => current ?? data.settings)
      setError('')
    } catch { setError('작업 프로세스에 연결할 수 없습니다. 로컬 FastAPI 실행 상태를 확인하세요.') }
  }, [])
  useEffect(() => {
    void load()
    const timer = window.setInterval(() => void load(), 5000)
    return () => window.clearInterval(timer)
  }, [load])
  const action = async (path: string, body?: object) => {
    setBusy(true)
    try {
      const response = await fetch('/paper-api/' + path, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined
      })
      if (!response.ok) throw new Error('요청을 처리하지 못했습니다. 설정과 시세 상태를 확인하세요.')
      setState(await response.json()); setError('')
    } catch (e) { setError(e instanceof Error ? e.message : '요청 실패') }
    finally { setBusy(false) }
  }
  return <main id="main" tabIndex={-1} className="mx-auto max-w-4xl space-y-5 px-5 py-12">
    <PageMeta title="코인 자동매매 작업 프로세스 | ThinkThenRun" description="로컬 모의매매 작업 프로세스" />
    <Link to="/services" className="text-sm font-bold text-rose-700">← 서비스 목록</Link>
    <h1 className="text-3xl font-extrabold">코인 자동매매 · 로컬 작업 프로세스</h1>
    <p className="text-sm text-muted">서버에서 모의매매를 수행하고 SQLite에 상태를 저장합니다. 실제 주문은 지원하지 않습니다.</p>
    <TriCoreChart symbol={state?.symbol === 'ETHUSDT' ? 'ETHUSDT' : 'BTCUSDT'} />
    <WorkerMonitor />
    {state && <CoordinatorSession legacyRunning={state.running} symbol={state.symbol} onChange={() => void load()} />}
    <TradingDemo worker />
    {error && <p role="alert" className="text-rose-700">{error}</p>}
    {state && draft && <>
      <WorkerBacktest key={state.symbol + JSON.stringify(state.settings)} symbol={state.symbol as Symbol} settings={state.settings}
        selectionDisabled={busy || state.running || !!state.coordinator_session?.running || !!review}
        onSelect={(fast, slow) => {
          setDraft(current => current ? { ...current, fast, slow } : current)
          document.getElementById('paper-settings-draft')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }} />
      <section className={panel}>
        <h2 className="text-xl font-bold">작업 상태</h2>
        <p className="mt-2">{state.symbol} · {state.running ? '실행 중' : '중지'}</p>
        <p>최근 종가 {state.last_price ?? '대기 중'} USDT</p>
        <p>현금 {state.portfolio.cash.toFixed(2)} USDT · 보유 {state.portfolio.quantity.toFixed(8)}</p>
        {state.error && <p role="alert" className="text-rose-700">{state.error}</p>}
        <div className="mt-3 flex gap-2">
          <button className={btn} disabled={busy || state.running || !!state.coordinator_session?.running} onClick={() => void action('start')}>시작</button>
          <button className={btn} disabled={busy || !state.running} onClick={() => void action('stop')}>중지</button>
        </div>
      </section>
      <section className={panel}>
        <h2 className="text-xl font-bold">일일 손실 한도</h2>
        <p className="mt-2 text-sm">{state.risk_limit}% · {state.risk?.blocked ? '신규 매수 차단' : '매수 허용'}</p>
        <p className="text-sm text-muted">현재 손실률 {state.risk ? state.risk.loss_pct.toFixed(2) + '%' : '측정 대기'} · UTC 기준</p>
        <p className="mt-1 text-xs text-muted">한도 도달 시 신규 매수를 차단합니다. 보유분은 자동 청산하지 않으며 매도 신호는 계속 처리합니다.</p>
      </section>
      <section className={panel}>
        <h2 id="paper-settings-draft" className="text-xl font-bold">설정 및 모의 자산 초기화</h2>
        <p className="text-sm text-muted">설정 적용 시 기존 모의 체결과 자산이 초기화됩니다.</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <label>종목<select className="block w-full rounded border p-2" disabled={state.running || !!state.coordinator_session?.running || !!review} value={symbol} onChange={e => setSymbol(e.target.value)}>
            <option>BTCUSDT</option><option>ETHUSDT</option>
          </select></label>
          <label>일일 손실 한도 (%)
            <input type="number" min="0.01" max="100" step="0.01" className="block w-full rounded border p-2" disabled={state.running || !!state.coordinator_session?.running || !!review}
              value={Number.isNaN(riskLimit) ? '' : riskLimit} onChange={e => setRiskLimit(e.target.valueAsNumber)} />
          </label>
          {([['initial', '초기 자금'], ['allocation', '매수 비중 (%)']] as const).map(([key, label]) =>
            <label key={key}>{label}<input type="number" className="block w-full rounded border p-2" disabled={state.running || !!state.coordinator_session?.running || !!review}
              value={Number.isNaN(draft[key]) ? '' : draft[key]} onChange={e => setDraft({ ...draft, [key]: e.target.valueAsNumber })} /></label>)}
        </div>
        <StrategySelector settings={draft} disabled={!!review}
          onChange={setDraft} />
        {!state.strategy_api_version && <p role="status" className="text-sm text-amber-700">현재 작업 서버는 이전 버전입니다. 실행 중인 세션 종료 후 서버를 재시작하면 새 전략을 적용할 수 있습니다.</p>}
        <button className={btn + ' mt-3'} disabled={busy || !!review || state.running || !!state.coordinator_session?.running || (!state.strategy_api_version && (draft.strategy ?? 'sma') !== 'sma') || !validConfiguration({ ...draft, symbol, risk_limit: riskLimit })}
          onClick={() => setReview({ ...draft, symbol, risk_limit: riskLimit })}>적용 내용 검토</button>
        {!validConfiguration({ ...draft, symbol, risk_limit: riskLimit }) && <p className="mt-2 text-sm text-rose-700">자금과 비중, 손실 한도 및 이동평균 기간을 확인하세요. 기간은 2 ≤ 단기 &lt; 장기 ≤ 100이어야 합니다.</p>}
        {review && <SettingsReview current={{ ...state.settings, symbol: state.symbol, risk_limit: state.risk_limit }}
          proposed={review} fills={state.portfolio.fills.length} onExport={() => downloadPaperFills(state.symbol, state.portfolio.fills)} disabled={busy || state.running || !!state.coordinator_session?.running}
          onCancel={() => setReview(null)} onConfirm={async () => {
            await action('configure', review)
            setReview(null)
          }} />}
      </section>
      <section className={panel}>
        <h2 className="text-xl font-bold">운영 기록</h2>
        {!state.events.length ? <p className="text-sm text-muted">기록이 없습니다.</p> :
          <ul className="mt-2 space-y-2 text-sm">{state.events.map((e, i) =>
            <li key={e.time + '-' + i}>{new Date(e.time).toLocaleString('ko-KR')} · {e.message}</li>)}</ul>}
      </section>
      <section className={panel}>
        <h2 className="text-xl font-bold">모의 체결 내역</h2>
        <button type="button" className={btn + ' mt-2'} disabled={!state.portfolio.fills.length}
          onClick={() => downloadPaperFills(state.symbol, state.portfolio.fills)}>CSV 내려받기</button>
        {state.portfolio.fills.length === 0 ? <p className="text-sm text-muted">체결 내역이 없습니다.</p> :
          <ul className="mt-2 space-y-2 text-sm">{state.portfolio.fills.map(f => <li key={f.time}>
            {new Date(f.time).toLocaleString('ko-KR')} · {f.side === 'buy' ? '매수' : '매도'} · {f.price.toFixed(2)} USDT · {f.quantity.toFixed(8)}
          </li>)}</ul>}
      </section>
    </>}
  </main>
}
