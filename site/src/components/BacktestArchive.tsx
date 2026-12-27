import { useEffect, useState } from 'react'
import type { evaluate, Settings } from '../trading/engine'
import EvaluationResults from './EvaluationResults'

type Window = ReturnType<typeof evaluate>['overall']
type Walk = { candidate_count: number; folds: { fast: number; slow: number; validation: Window }[] }
type Run = { id: string; created: number; mode: 'history' | 'walk-forward'; symbol: string; start: number; end: number;
  settings: Settings; costs: { fee: number; slippage: number }; result: ReturnType<typeof evaluate> | Walk }
type Summary = Omit<Run, 'result'> & { metrics: { return: number; drawdown: number; hold: number; trades: number } }
const date = (ms: number) => new Date(ms).toISOString().slice(0, 10)
const modeName = (mode: Run['mode']) => mode === 'history' ? '기간 백테스트' : '워크포워드'

export default function BacktestArchive({ revision }: { revision: string | null }) {
  const [runs, setRuns] = useState<Summary[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [detail, setDetail] = useState<Run | null>(null)
  const [error, setError] = useState('')
  const [detailError, setDetailError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    fetch('/paper-api/backtest/runs', { signal: controller.signal }).then(r => {
      if (!r.ok) throw new Error()
      return r.json()
    }).then((data: Summary[]) => { setRuns(data); setError('') }).catch(() => {
      if (!controller.signal.aborted) setError('보관 목록을 불러오지 못했습니다.')
    })
    return () => controller.abort()
  }, [revision])
  const open = async (id: string) => {
    setDetailError('')
    try {
      const r = await fetch('/paper-api/backtest/runs/' + encodeURIComponent(id))
      if (!r.ok) throw new Error()
      setDetail(await r.json())
    } catch { setDetailError('상세 결과를 불러오지 못했습니다.') }
  }
  const toggle = (id: string) => setSelected(current => current.includes(id)
    ? current.filter(x => x !== id) : current.length < 2 ? [...current, id] : current)
  const comparison = selected.map(id => runs.find(r => r.id === id)).filter((r): r is Summary => !!r)
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-bold">보관된 백테스트</h2>
    <p className="mt-1 text-xs text-muted">최근 50건을 표시합니다. 최대 2건을 선택해 비교할 수 있습니다.</p>
    {error && <p role="alert" className="text-rose-700">{error}</p>}
    {!error && !runs.length && <p className="mt-2 text-sm text-muted">보관된 결과가 없습니다.</p>}
    <ul className="mt-3 space-y-2 text-sm">{runs.map(run => <li key={run.id} className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2"><input type="checkbox" checked={selected.includes(run.id)}
        disabled={selected.length === 2 && !selected.includes(run.id)} onChange={() => toggle(run.id)} />
        {run.symbol} · {modeName(run.mode)} · {date(run.start)} ~ {date(run.end)} · 저장 {new Date(run.created).toLocaleString('ko-KR')}</label>
      <button type="button" className="rounded-full border border-line px-3 py-1 font-bold" onClick={() => void open(run.id)}>상세</button>
    </li>)}</ul>
    {comparison.length > 0 && <div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm">
      <thead><tr><th>종목·방식</th><th>기준 단기/장기</th><th>전략 수익률</th><th>MDD</th><th>보유 수익률</th><th>체결</th></tr></thead>
      <tbody>{comparison.map(run => <tr key={run.id}><td className="py-2">{run.symbol} · {modeName(run.mode)}</td>
        <td>{run.settings.fast}/{run.settings.slow}</td><td>{run.metrics.return.toFixed(2)}%</td>
        <td>{run.metrics.drawdown.toFixed(2)}%</td><td>{run.metrics.hold.toFixed(2)}%</td><td>{run.metrics.trades}</td></tr>)}</tbody>
    </table><p className="text-xs text-muted">워크포워드 수익률은 구간별 단순 평균, MDD는 구간 중 최대값, 체결은 합계입니다. 방식과 기간이 다르면 직접 비교에 주의하세요.</p></div>}
    {detailError && <p role="alert" className="text-rose-700">{detailError}</p>}
    {detail && <div className="mt-4 rounded-xl border border-line p-3 text-sm">
      <h3 className="font-bold">{detail.symbol} · {modeName(detail.mode)}</h3>
      <p>{date(detail.start)} ~ {date(detail.end)} UTC · {detail.settings.fast}/{detail.settings.slow}봉 · 초기 {detail.settings.initial} USDT · 비중 {detail.settings.allocation}%</p>
      <p className="text-xs text-muted">편도 수수료 {detail.costs.fee * 100}% · 슬리피지 {detail.costs.slippage * 100}%</p>
      {'overall' in detail.result ? <EvaluationResults result={detail.result} /> :
        <ul className="mt-2 space-y-1">{detail.result.folds.map((fold, i) => <li key={i}>
          구간 {i + 1} · {fold.fast}/{fold.slow}봉 · 수익률 {fold.validation.strategyReturn.toFixed(2)}% · MDD {fold.validation.strategyDrawdown.toFixed(2)}%
        </li>)}</ul>}
      <button type="button" className="mt-2 rounded-full border border-line px-3 py-1" onClick={() => setDetail(null)}>닫기</button>
    </div>}
  </section>
}
