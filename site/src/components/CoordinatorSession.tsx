import { useCallback, useEffect, useState } from 'react'
import { strategyName } from '../trading/strategies'
import type { Strategy } from '../trading/engine'

type Session = {
  id: string
  symbol: string
  running: boolean
  error: string
  daily_limit: number
  portfolio: { cash: number; quantity: number; realized: number; active: { id: string } | null;
    risk: { blocked: boolean; loss_pct: number } | null;
    events: { id: string; side: string; filled: number; price: number; fee: number }[] }
}
type Run = {
  id: string; config: { symbol: string; settings: { initial: number; allocation: number; fast: number; slow: number; strategy?: Strategy }; daily_limit: number }; cash: number; quantity: number; realized: number
  equity: number | null; return_pct: number | null; max_drawdown_pct: number | null
  as_of: number | null; complete: boolean; trade_count: number
}
type Report = Run & { events: { id: string; time?: number; side: string; filled: number; price: number; fee: number; realized?: number }[] }
const percent = (value: number | null) => value === null ? '측정 없음' : value.toFixed(2) + '%'
const amount = (value: number | null) => value === null ? '측정 없음' : value.toFixed(2) + ' USDT' 
const button = 'rounded-full border border-line px-4 py-2 text-sm font-bold hover:bg-rose-50 disabled:opacity-50'

export default function CoordinatorSession({ legacyRunning, symbol, onChange }: {
  legacyRunning: boolean; symbol: string; onChange: () => void
}) {
  const [session, setSession] = useState<Session | null>(null)
  const [runs, setRuns] = useState<Run[]>([])
  const [report, setReport] = useState<Report | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const load = useCallback(async () => {
    try {
      const [current, history] = await Promise.all([
        fetch('/paper-api/coordinator/session'), fetch('/paper-api/coordinator/runs')
      ])
      if (!current.ok || !history.ok) throw new Error()
      setSession(await current.json()); setRuns(await history.json()); setError('')
    } catch { setError('조정기 세션을 조회할 수 없습니다.') }
  }, [])
  useEffect(() => {
    void load()
    const timer = window.setInterval(() => void load(), 5000)
    return () => window.clearInterval(timer)
  }, [load])
  const openReport = async (id: string) => {
    try {
      const response = await fetch('/paper-api/coordinator/runs/' + encodeURIComponent(id))
      if (!response.ok) throw new Error()
      setReport(await response.json()); setError('')
    } catch { setError('성과 보고서를 불러올 수 없습니다.') }
  }
  const action = async (operation: 'start' | 'stop') => {
    setBusy(true)
    try {
      const response = await fetch('/paper-api/coordinator/' + operation, { method: 'POST' })
      if (!response.ok) throw new Error()
      setSession(await response.json()); onChange()
      await load()
    } catch { setError('세션 요청에 실패했습니다. 작업 상태와 시세를 확인하세요.') }
    finally { setBusy(false) }
  }
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-bold">조정기 기반 모의 세션</h2>
    <p className="mt-1 text-sm text-muted">저장된 설정과 공개 시세를 사용합니다. 시작할 때 새 모의 자산을 만들며 이전 세션은 보관합니다.</p>
    <p className="mt-2 text-sm">다음 세션 종목 · {symbol}</p>
    <div className="mt-3 flex flex-wrap gap-2">
      <button className={button} disabled={busy || legacyRunning || !!session?.running} onClick={() => void action('start')}>새 모의 세션 시작</button>
      <button className={button} disabled={busy || !session?.running} onClick={() => void action('stop')}>세션 중지</button>
    </div>
    {error && <p role="alert" className="mt-2 text-sm text-rose-700">{error}</p>}
    {session && <div className="mt-4 space-y-1 text-sm">
      <p className="font-bold">{session.symbol} · {session.running ? '실행 중' : '중지'}</p>
      <p>현금 {session.portfolio.cash.toFixed(2)} USDT · 보유 {session.portfolio.quantity.toFixed(8)}</p>
      <p>실현손익 {session.portfolio.realized.toFixed(2)} USDT · 일일 손실 한도 {session.daily_limit}%</p>
      <p>{session.portfolio.risk?.blocked ? '신규 매수 차단' : '매수 한도 확인 완료'}</p>
      {session.error && <p role="alert" className="text-rose-700">{session.error}</p>}
      {session.portfolio.active && <p role="status">미확인 모의 주문으로 후속 처리가 중지되었습니다.</p>}
      <ul>{session.portfolio.events.slice(-20).map(e => <li key={e.id}>
        {e.side === 'buy' ? '매수' : '매도'} · {e.filled.toFixed(8)} · {e.price.toFixed(2)} USDT
      </li>)}</ul>
    </div>}
    {runs.length > 0 && <details className="mt-4 text-sm">
      <summary className="cursor-pointer font-semibold">세션 성과 비교 ({runs.length})</summary>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-left">
          <thead><tr><th>종목·시각</th><th>전략 설정</th><th>평가자산</th><th>수익률</th><th>최대 낙폭</th><th>체결</th><th>보고서</th></tr></thead>
          <tbody>{runs.map(r => <tr key={r.id}>
            <td className="py-2">{r.config.symbol}<br /><span className="text-xs text-muted">{r.as_of ? new Date(r.as_of).toLocaleString('ko-KR') : '평가 시각 없음'}</span></td>
            <td>{strategyName(r.config.settings.strategy)} · {r.config.settings.fast}/{r.config.settings.slow}<br /><span className="text-xs text-muted">초기 {r.config.settings.initial} · 비중 {r.config.settings.allocation}% · 한도 {r.config.daily_limit}%</span></td>
            <td>{amount(r.equity)}</td>
            <td>{percent(r.return_pct)}</td><td>{percent(r.max_drawdown_pct)}{!r.complete && ' *'}</td>
            <td>{r.trade_count}</td><td><button className={button} onClick={() => void openReport(r.id)}>보기</button></td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted">* 이전 기록은 낙폭 추적 자료가 불완전할 수 있습니다. 평가 기준은 마감 봉 종가입니다.</p>
    </details>}
    {report && <section className="mt-4 space-y-2 text-sm">
      <h3 className="font-bold">세션 보고서 · {report.config.symbol}</h3>
      <p>{strategyName(report.config.settings.strategy)} · 매개변수 {report.config.settings.fast}/{report.config.settings.slow} · 초기 {report.config.settings.initial} USDT · 비중 {report.config.settings.allocation}% · 손실 한도 {report.config.daily_limit}%</p>
      <p>평가자산 {amount(report.equity)} · 수익률 {percent(report.return_pct)} · 최대 낙폭 {percent(report.max_drawdown_pct)}</p>
      <p>실현손익 {amount(report.realized)} · {report.as_of ? new Date(report.as_of).toLocaleString('ko-KR') : '평가 시각 없음'}</p>
      {!report.complete && <p className="text-rose-700">과거 낙폭 추적 자료가 불완전합니다.</p>}
      <div className="flex flex-wrap gap-2">
        <a className={button} href={'/paper-api/coordinator/runs/' + encodeURIComponent(report.id) + '/csv'} download>CSV 내려받기</a>
        <button className={button} onClick={() => void openReport(report.id)}>새로고침</button>
        <button className={button} onClick={() => setReport(null)}>닫기</button>
      </div>
      <ul className="space-y-1">{report.events.slice(-100).map(e => <li key={e.id}>
        {e.side === 'buy' ? '매수' : '매도'} · {e.filled.toFixed(8)} · {e.price.toFixed(2)} USDT · 수수료 {e.fee.toFixed(4)}
      </li>)}</ul>
      {report.events.length > 100 && <p className="text-xs text-muted">최근 100건 표시. CSV에는 전체 기록이 포함됩니다.</p>}
    </section>}
  </section>
}
