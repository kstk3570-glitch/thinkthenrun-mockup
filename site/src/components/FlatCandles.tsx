import type { CandleRun } from '../motion/candles'

/** 3D를 그릴 수 없는 화면에서 입체 봉차트 대신 보여 주는 평면 차트. 색과 뜻은 입체 차트와 같습니다. */
export default function FlatCandles({ run }: { run: CandleRun }) {
  const { candles, lines, fills } = run
  const values = [...candles.flatMap((c) => [c.open, c.close]), ...lines.flatMap((line) => line ?? [])]
  const min = Math.min(...values), span = Math.max(1e-6, Math.max(...values) - min)
  const x = (i: number) => ((i + 0.5) * 100) / candles.length
  const y = (v: number) => 88 - ((v - min) / span) * 76
  const width = 70 / candles.length
  return (
    <div className="absolute inset-x-[clamp(20px,4vw,56px)] inset-y-0">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        {candles.map((c, i) => (
          <rect key={c.time} x={x(i) - width / 2} y={Math.min(y(c.open), y(c.close))} width={width}
            height={Math.max(0.6, Math.abs(y(c.open) - y(c.close)))} fill={c.close >= c.open ? '#F2308B' : '#4CC3F5'} />
        ))}
        {lines.map((line, k) => line && (
          <polyline key={k} points={line.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={k ? '#8E94A8' : '#FFFFFF'}
            strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {fills.map((fill) => {
        const i = candles.findIndex((c) => c.time === fill.time)
        if (i < 0) return null
        const buy = fill.side === 'buy'
        return (
          <svg key={fill.time} viewBox="0 0 20 20" className="absolute h-5 w-5 -translate-x-1/2"
            style={{ left: `${x(i)}%`, top: `calc(${y(candles[i].open)}% ${buy ? '+ 14px' : '- 34px'})` }}>
            <path d={buy ? 'M10 1 19 19H1Z' : 'M10 19 1 1H19Z'} fill={buy ? '#FFFFFF' : '#FFC21A'} />
          </svg>
        )
      })}
    </div>
  )
}
