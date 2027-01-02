import { useEffect, useRef, useState } from 'react'
import type { evaluate, Settings } from '../trading/engine'
import EvaluationResults from './EvaluationResults'
import BacktestArchive from './BacktestArchive'

type Result = ReturnType<typeof evaluate> & { cached: boolean; symbol: string }
type Window = Result['overall']
type WalkResult = { symbol: string; cached: boolean; candidate_count: number;
  folds: { fast: number; slow: number; score: number; training: Window; validation: Window }[] }
const day = 86400000
const dateString = (daysAgo: number) => new Date(Date.now() - daysAgo * day).toISOString().slice(0, 10)

export default function WorkerBacktest({ symbol, settings, onSelect, selectionDisabled }: {
  symbol: string; settings: Settings; onSelect: (fast: number, slow: number) => void; selectionDisabled: boolean
}) {
  const [start, setStart] = useState(() => dateString(30))
  const [end, setEnd] = useState(() => dateString(0))
  const [result, setResult] = useState<Result | null>(null)
  const [walk, setWalk] = useState<WalkResult | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [save, setSave] = useState(true)
  const [revision, setRevision] = useState<string | null>(null)
  const [saveError, setSaveError] = useState(false)
  const request = useRef<AbortController | null>(null)
  useEffect(() => () => request.current?.abort(), [])
  const run = async (mode: 'history' | 'walk-forward') => {
    const from = Date.parse(start + 'T00:00:00Z'), to = Date.parse(end + 'T00:00:00Z')
    if (!Number.isFinite(from) || !Number.isFinite(to) || to <= from || to - from > 90 * day || to > Date.parse(dateString(0) + 'T00:00:00Z')) {
      setError('UTC 기준 종료일 이전의 유효한 기간을 선택하세요. 최대 90일입니다.'); return
    }
    const controller = new AbortController()
    request.current = controller
    setBusy(true); setError(''); setResult(null); setWalk(null); setSaveError(false)
    try {
      const response = await fetch('/paper-api/backtest/' + mode, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ start: from, end: to, save }), signal: controller.signal
      })
      if (!response.ok) throw new Error()
      const data = await response.json()
      if (data.saved_id) setRevision(data.saved_id)
      if (data.save_error) setSaveError(true)
      if (mode === 'history') setResult(data)
      else setWalk(data)
    } catch { setError('과거 시세 조회 또는 평가에 실패했습니다. 기간과 시세 연결을 확인하세요.') }
    finally { setBusy(false) }
  }
  return <section className="rounded-2xl border border-line bg-white/75 p-5">
    <h2 className="text-xl font-bold">기간별 백테스트 비교</h2>
    <p className="mt-1 text-sm text-muted">저장된 {symbol} 설정으로 최대 90일의 15분봉을 평가합니다. {strategyName(settings.strategy)} · 매개변수 {settings.fast}/{settings.slow} · 날짜는 UTC 기준입니다.</p>
    <div className="mt-3 flex flex-wrap gap-3 text-sm">
      <label>시작일 (포함)<input type="date" value={start} disabled={busy}
        onChange={e => { setStart(e.target.value); setResult(null); setWalk(null) }} className="block rounded border border-line p-2" /></label>
      <label>종료일 (미포함)<input type="date" value={end} max={dateString(0)} disabled={busy}
        onChange={e => { setEnd(e.target.value); setResult(null); setWalk(null) }} className="block rounded border border-line p-2" /></label>
    </div>
    <div className="mt-3 flex flex-wrap gap-2">
      <button className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:bg-rose-50 disabled:opacity-50"
        disabled={busy} onClick={() => void run('history')}>{busy ? '조회·평가 중' : '백테스트 실행'}</button>
      <button className="rounded-full border border-line px-4 py-2 text-sm font-bold hover:bg-rose-50 disabled:opacity-50"
        disabled={busy} onClick={() => void run('walk-forward')}>워크포워드 검증</button>
    </div>
    <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={save} disabled={busy}
      onChange={e => setSave(e.target.checked)} /> 성공한 평가 결과 보관</label>
    {saveError && <p role="alert" className="text-rose-700">평가는 완료했지만 결과를 보관하지 못했습니다.</p>}
    {error && <p role="alert" className="mt-2 text-sm text-rose-700">{error}</p>}
    {result && <><p className="mt-3 text-xs text-muted">{result.symbol} · {result.cached ? '저장된 시세 사용' : '공개 시세 조회 완료'}</p>
      <EvaluationResults result={result} /></>}
    {walk && <div className="mt-4 space-y-2 text-sm">
      <h3 className="font-bold">워크포워드 결과 · 후보 {walk.candidate_count}개</h3>
      <p className="text-xs text-muted">초기 60%에서 시작해 훈련 구간을 확장합니다. 훈련 수익률에서 MDD를 뺀 점수로 선택하고 다음 구간을 평가합니다.</p>
      <div className="overflow-x-auto"><table className="w-full text-left">
        <thead><tr><th>검증 구간</th><th>선택 봉</th><th>전략 수익률</th><th>MDD</th><th>보유 수익률</th><th>설정 초안</th></tr></thead>
        <tbody>{walk.folds.map((fold, i) => <tr key={fold.validation.start}>
          <td className="py-2">{i + 1} · {new Date(fold.validation.start).toLocaleDateString('ko-KR', { timeZone: 'UTC' })}</td>
          <td>{fold.fast}/{fold.slow}</td><td>{fold.validation.strategyReturn.toFixed(2)}%</td>
          <td>{fold.validation.strategyDrawdown.toFixed(2)}%</td><td>{fold.validation.holdReturn.toFixed(2)}%</td>
          <td><button type="button" disabled={selectionDisabled} onClick={() => onSelect(fold.fast, fold.slow)}
            className="whitespace-nowrap rounded-full border border-line px-3 py-1 text-xs font-bold hover:bg-rose-50 disabled:opacity-50">초안에 복사</button></td>
        </tr>)}</tbody>
      </table></div>
      <p className="text-xs text-muted">각 검증 구간은 초기 자금으로 다시 시작합니다. 초안에 복사해도 저장된 모의매매 설정은 유지됩니다.</p>
    </div>}
    <BacktestArchive revision={revision} />
  </section>
}
import { strategyName } from '../trading/strategies'
