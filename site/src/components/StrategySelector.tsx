import type { Settings } from '../trading/engine'
import { strategies, strategyDefaults, strategyKeys } from '../trading/strategies'
import { field } from './ui'

export default function StrategySelector({ settings, disabled, onChange, symbol = 'BTCUSDT', triCore = true }: {
  settings: Settings; disabled?: boolean; onChange: (settings: Settings) => void; symbol?: string
  /** 로컬 작업 프로세스는 고가와 저가를 저장하지 않아 TriCore를 쓸 수 없습니다. */
  triCore?: boolean
}) {
  const selected = settings.strategy ?? 'sma'
  const info = strategies[selected] ?? strategies.sma
  const keys = strategyKeys.filter((key) => triCore || key !== 'tricore')
  return (
    <fieldset disabled={disabled} className="flex min-w-0 flex-col gap-7">
      <legend className="sr-only">매매전략 선택</legend>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={key === selected}
            onClick={() => {
              const [fast, slow] = strategyDefaults(key, symbol)
              onChange({ ...settings, strategy: key, fast, slow })
            }}
            className={`flex min-h-[64px] items-center justify-between gap-3 border-2 border-night px-5 py-3 text-left text-[19px] font-extrabold disabled:cursor-not-allowed disabled:opacity-50 ${
              key === selected ? 'bg-night text-white' : 'enabled:hover:bg-white'
            }`}
          >
            {strategies[key].name}
            <span className="shrink-0 text-[15px] font-bold">{strategies[key].kind}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="max-w-[40em] text-[clamp(18px,1.5vw,21px)] leading-[1.6]">{info.description}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {([['fast', info.fast], ['slow', info.slow]] as const).map(([key, label]) => (
          <label key={key} className="font-bold">
            {label}
            <input type="number" min={2} max={selected === 'rsi' && key === 'slow' ? 49 : 100} step={1} className={field}
              value={Number.isNaN(settings[key]) ? '' : settings[key]}
              onChange={(e) => onChange({ ...settings, [key]: e.target.valueAsNumber })} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
