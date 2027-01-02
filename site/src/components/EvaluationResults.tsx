import type { evaluate } from '../trading/engine'

const percent = (value: number) => `${value < 0 ? '−' : '+'}${Math.abs(value).toFixed(2)}%`

export default function EvaluationResults({ result }: { result: ReturnType<typeof evaluate> }) {
  return (
    <div className="mt-7 flex flex-col gap-5">
      <div className="grid grid-cols-3 gap-4">
        {[
          ['이 규칙대로', percent(result.overall.strategyReturn)],
          ['그냥 들고 있기', percent(result.overall.holdReturn)],
          ['사고판 횟수', `${result.overall.trades}번`]
        ].map(([name, value]) => (
          <div key={name}>
            <p className="text-[clamp(22px,3vw,40px)] font-extrabold leading-[1.2] tabular-nums">{value}</p>
            <p className="text-[15px] text-[#565B69]">{name}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="구간별 백테스트 결과">
        <table className="w-full min-w-[560px] text-left text-[17px] tabular-nums">
          <thead className="text-[15px] text-[#565B69]">
            <tr>{['구간', '전략 수익률', '전략 최대 낙폭', '보유 수익률', '보유 최대 낙폭', '체결'].map((name) => <th key={name} className="py-2 pr-4 font-bold">{name}</th>)}</tr>
          </thead>
          <tbody>
            {([['전체', result.overall], ['훈련', result.training], ['검증', result.validation]] as const).map(([label, row]) => row && (
              <tr key={label} className="border-t border-[#A9AEBC]">
                <td className="py-3 pr-4 font-bold">{label} {row.bars}봉</td>
                <td>{percent(row.strategyReturn)}</td><td>{row.strategyDrawdown.toFixed(2)}%</td>
                <td>{percent(row.holdReturn)}</td><td>{row.holdDrawdown.toFixed(2)}%</td><td>{row.trades}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[15px] leading-[1.6] text-[#565B69]">
        {result.validation
          ? '앞 70%를 훈련, 뒤 30%를 검증으로 나누고 검증은 처음 자금으로 다시 시작합니다.'
          : '구간을 나누기에는 봉이 부족합니다.'}{' '}
        단순 보유에도 같은 매수 비중과 비용을 적용했습니다. {new Date(result.overall.end + 900000).toLocaleString('ko-KR')}까지의 시세입니다.
      </p>
    </div>
  )
}
