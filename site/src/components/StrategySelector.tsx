import type { Settings, Strategy } from '../trading/engine'

const choices: Record<Strategy, { name: string; description: string; fast: string; slow: string; defaults: [number,number] }> = {
  sma: { name: '단순 이동평균 교차', description: '단기 평균이 장기 평균을 상향·하향 교차할 때 매수·매도합니다. 횡보장에서 잦은 신호가 발생할 수 있습니다.', fast: '단기 평균 봉 수', slow: '장기 평균 봉 수', defaults: [7,25] },
  ema: { name: '지수 이동평균 교차', description: '최근 가격에 더 큰 비중을 주는 평균의 교차를 사용합니다. 빠르게 반응하며 노이즈에 민감합니다.', fast: '단기 EMA 봉 수', slow: '장기 EMA 봉 수', defaults: [9,26] },
  rsi: { name: 'RSI 평균 회귀', description: '단순 평균 상승·하락폭으로 계산한 RSI가 하한 이하면 매수, 100에서 하한을 뺀 값 이상이면 매도합니다. 강한 추세에서 역행할 수 있습니다.', fast: 'RSI 계산 봉 수', slow: 'RSI 하한 (최대 49)', defaults: [14,30] },
  channel: { name: '종가 채널 돌파', description: '종가가 이전 장기 구간 최고 종가를 넘으면 매수하고, 이전 단기 구간 최저 종가를 밑돌면 매도합니다.', fast: '매도 채널 봉 수', slow: '매수 채널 봉 수', defaults: [10,40] },
  momentum: { name: '모멘텀·추세 필터', description: '단기 가격 변화와 장기 평균 대비 위치가 모두 상승이면 매수, 모두 하락이면 매도합니다.', fast: '가격 변화 비교 봉 수', slow: '추세 평균 봉 수', defaults: [12,48] }
}
export const strategyName = (key?: Strategy) => choices[key ?? 'sma']?.name ?? choices.sma.name

export default function StrategySelector({ settings, disabled, onChange }: {
  settings: Settings; disabled?: boolean; onChange: (settings: Settings) => void
}) {
  const selected = settings.strategy ?? 'sma'
  const info = choices[selected] ?? choices.sma
  return <fieldset disabled={disabled} className="mt-3 space-y-2 rounded-xl border border-line p-3">
    <legend className="px-1 font-bold">매매전략 선택 · 5개 추천</legend>
    <label className="block text-sm">전략
      <select className="mt-1 block w-full rounded border border-line bg-white p-2" value={selected}
        onChange={e => { const strategy = e.target.value as Strategy; const [fast,slow] = choices[strategy].defaults
          onChange({ ...settings, strategy, fast, slow }) }}>
        {(Object.keys(choices) as Strategy[]).map(key => <option key={key} value={key}>{choices[key].name}</option>)}
      </select>
    </label>
    <p className="text-sm text-muted">{info.description}</p>
    <div className="grid gap-2 sm:grid-cols-2">
      {([['fast',info.fast],['slow',info.slow]] as const).map(([key,label]) => <label key={key} className="text-sm">{label}
        <input type="number" min={2} max={selected === 'rsi' && key === 'slow' ? 49 : 100} step={1}
          className="block w-full rounded border border-line p-2" value={Number.isNaN(settings[key]) ? '' : settings[key]}
          onChange={e => onChange({ ...settings, [key]: e.target.valueAsNumber })} />
      </label>)}
    </div>
    <p className="text-xs text-muted">2 ≤ 첫 값 &lt; 둘째 값 ≤ {selected === 'rsi' ? 49 : 100}. 선택 후 적용 전 검토가 필요합니다. 수익을 보장하지 않습니다.</p>
  </fieldset>
}
