import type { evaluate } from '../trading/engine'

export default function EvaluationResults({ result }: { result: ReturnType<typeof evaluate> }) {
  return <div className="mt-4 space-y-2 text-sm">
    <p className="text-xs text-muted">단순 보유는 전략과 같은 초기 매수 비중과 진입 비용을 적용합니다. 미청산 자산은 종가로 평가합니다.</p>
    <div className="overflow-x-auto"><table className="w-full text-left">
      <thead><tr><th>구간</th><th>전략 수익률</th><th>전략 MDD</th><th>보유 수익률</th><th>보유 MDD</th><th>체결</th></tr></thead>
      <tbody>{([['전체', result.overall], ['훈련', result.training], ['검증', result.validation]] as const).map(([label, row]) =>
        row && <tr key={label}>
          <td className="py-2">{label} · {row.bars}봉</td>
          <td>{row.strategyReturn.toFixed(2)}%</td><td>{row.strategyDrawdown.toFixed(2)}%</td>
          <td>{row.holdReturn.toFixed(2)}%</td><td>{row.holdDrawdown.toFixed(2)}%</td><td>{row.trades}</td>
        </tr>)}</tbody>
    </table></div>
    <p className="text-xs text-muted">평가 종료 · {new Date(result.overall.end + 900000).toLocaleString('ko-KR')}</p>
    <p className="text-xs text-muted">{result.validation
      ? '앞 약 70%와 뒤 약 30%를 분리합니다. 검증은 초기 자금으로 다시 시작하며 이전 봉은 지표 계산에만 사용합니다.'
      : '구간 분리에 필요한 봉이 부족합니다.'} 설정값 자동 최적화는 수행하지 않습니다.</p>
  </div>
}
