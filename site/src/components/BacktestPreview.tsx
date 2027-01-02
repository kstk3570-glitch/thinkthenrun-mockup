import { useRef, useState } from 'react'
import { strategyName } from '../trading/strategies'
import { parseBacktestReport, maxReportBytes, sameReportConditions, type ImportedReport } from '../trading/backtestImport'
import { metricDifferences, resultMetrics } from '../trading/backtestComparison'

async function readReport(file: File): Promise<ImportedReport> {
  if (file.size > maxReportBytes) throw new Error('보고서는 2MB 이하이어야 합니다.')
  try { return parseBacktestReport(await file.text()) }
  catch { throw new Error('지원하는 백테스트 JSON 보고서인지 확인하세요.') }
}

export default function BacktestPreview() {
  const [report, setReport] = useState<ImportedReport | null>(null)
  const [second, setSecond] = useState<ImportedReport | null>(null)
  const [error, setError] = useState('')
  const [secondError, setSecondError] = useState('')
  const firstRequest = useRef(0)
  const secondRequest = useRef(0)
  const load = async (file: File | undefined, slot: 'first' | 'second') => {
    const token = slot === 'first' ? ++firstRequest.current : ++secondRequest.current
    if (slot === 'first') {
      ++secondRequest.current
      setReport(null); setSecond(null); setError(''); setSecondError('')
    } else { setSecond(null); setSecondError('') }
    if (!file) return
    try {
      const parsed = await readReport(file)
      if (slot === 'first' && token === firstRequest.current) setReport(parsed)
      if (slot === 'second' && token === secondRequest.current) setSecond(parsed)
    } catch (e) {
      const message = e instanceof Error ? e.message : '보고서를 읽지 못했습니다.'
      if (slot === 'first' && token === firstRequest.current) setError(message)
      if (slot === 'second' && token === secondRequest.current) setSecondError(message)
    }
  }
  const metrics = report ? resultMetrics(report.result) : null
  const secondMetrics = second ? resultMetrics(second.result) : null
  const diff = report && second ? metricDifferences(report.result, second.result) : null
  const close = () => {
    ++firstRequest.current; ++secondRequest.current
    setReport(null); setSecond(null); setError(''); setSecondError('')
  }
  return <section className="mt-4 rounded-xl border border-line p-3 text-sm">
    <h3 className="font-bold">JSON 보고서 미리보기</h3>
    <p className="text-xs text-muted">파일은 브라우저에서만 읽습니다. 보관 목록과 모의 설정은 변경하지 않습니다.</p>
    <input className="mt-2 block" aria-label="첫 번째 백테스트 JSON 보고서 선택" type="file" accept=".json,application/json"
      onChange={e => { void load(e.target.files?.[0], 'first'); e.target.value = '' }} />
    {error && <p role="alert" className="text-rose-700">{error}</p>}
    {report && metrics && <div className="mt-3 space-y-1">
      <p className="font-bold">{report.symbol} · {report.mode === 'history' ? '기간 백테스트' : '워크포워드'}</p>
      <p>{new Date(report.start).toISOString().slice(0, 10)} ~ {new Date(report.end).toISOString().slice(0, 10)} UTC</p>
      <p>{strategyName(report.settings.strategy)} · 매개변수 {report.settings.fast}/{report.settings.slow} · 초기 {report.settings.initial} USDT · 비중 {report.settings.allocation}%</p>
      <p>전략 {metrics.return.toFixed(2)}% · MDD {metrics.drawdown.toFixed(2)}% · 보유 {metrics.hold.toFixed(2)}% · 체결 {metrics.trades}건</p>
      {report.mode === 'walk-forward' && <p className="text-xs text-muted">수익률은 구간 평균, MDD는 구간 최대값입니다.</p>}
      {report.parent_id && <p className="text-xs text-muted">원본 · {report.parent_id}</p>}
      <label className="mt-3 block">비교할 두 번째 보고서
        <input className="mt-1 block" type="file" accept=".json,application/json"
          onChange={e => { void load(e.target.files?.[0], 'second'); e.target.value = '' }} />
      </label>
      {secondError && <p role="alert" className="text-rose-700">{secondError}</p>}
      {second && secondMetrics && diff && <div className="mt-3 overflow-x-auto">
        <h4 className="font-bold">두 보고서 비교</h4>
        <p className="text-xs text-muted">두 번째 · {second.symbol} · {second.mode} · {new Date(second.start).toISOString().slice(0, 10)} ~ {new Date(second.end).toISOString().slice(0, 10)} UTC</p>
        {!sameReportConditions(report, second) && <p role="status" className="text-amber-800">종목·기간·설정·비용 또는 평가 방식이 다릅니다. 지표를 직접 비교할 때 주의하세요.</p>}
        <table className="w-full text-left">
          <thead><tr><th>지표</th><th>첫 번째</th><th>두 번째</th><th>차이</th></tr></thead>
          <tbody>{([
            ['전략 수익률', 'return'], ['MDD', 'drawdown'], ['보유 수익률', 'hold'], ['체결', 'trades']
          ] as const).map(([label, key]) => <tr key={key}><td>{label}</td>
            <td>{metrics[key].toFixed(2)}{key === 'trades' ? '' : '%'}</td>
            <td>{secondMetrics[key].toFixed(2)}{key === 'trades' ? '' : '%'}</td>
            <td>{diff[key] > 0 ? '+' : ''}{diff[key].toFixed(2)} {key === 'trades' ? '건' : 'pp'}</td>
          </tr>)}</tbody>
        </table>
        <p className="text-xs text-muted">차이는 두 번째 값에서 첫 번째 값을 뺀 값입니다. 워크포워드는 구간 평균 수익률과 최대 MDD를 사용합니다.</p>
      </div>}
      <button type="button" className="rounded-full border border-line px-3 py-1" onClick={close}>미리보기 닫기</button>
    </div>}
  </section>
}
