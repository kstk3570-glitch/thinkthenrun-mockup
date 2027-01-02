const INK = '#15161C'
const PINK = '#F2308B'
const YELLOW = '#FFC21A'

const SIGNS = [
  ['THINK', '생각'],
  ['MAKE', 'AI가 제작'],
  ['CHECK', '사람이 확인'],
  ['RUN', '운영']
]

/** 3D를 그릴 수 없는 화면에서 보여 주는 생산 라인 그림. station을 주면 그 자리만 크게 보입니다. */
export default function FlatFactory({ station = null }: { station?: number | null }) {
  return (
    <svg
      viewBox={station === null ? '0 0 1200 460' : `${station * 300 - 75} 0 450 460`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <path d="M-400 440h2000v40h-2000z" fill="#2FA6D8" />
      {/* THINK */}
      <g fill="#fff">
        <circle cx="150" cy="78" r="46" />
        <circle cx="102" cy="90" r="32" />
        <circle cx="198" cy="88" r="34" />
        <path d="M110 190h80v24h-28v62h-24v-62h-28z" />
      </g>
      {/* MAKE */}
      <rect x="370" y="110" width="160" height="176" rx="18" fill={PINK} />
      <path d="M480 66h36v48h-36z" fill="#fff" />
      <circle cx="504" cy="42" r="20" fill="#fff" />
      <circle cx="428" cy="186" r="38" fill="#fff" />
      <circle cx="428" cy="186" r="28" fill={YELLOW} />
      <path d="M492 158v44M470 180h44M476.500 164.500l31 31M507.500 164.500l-31 31" stroke={INK} strokeWidth="11" />
      <circle cx="492" cy="180" r="15" fill={INK} />
      {/* CHECK */}
      <ellipse cx="750" cy="440" rx="140" ry="18" fill={YELLOW} />
      <path d="M694 290v-96a44 44 0 0 1 88 0v96z" fill={INK} />
      <path d="M720 190h36v58h-36z" fill={YELLOW} />
      <circle cx="738" cy="110" r="38" fill="#FFD3B0" />
      <path d="M699 106a39 39 0 0 1 78 0h14v9h-92z" fill={YELLOW} />
      <path d="M727 120v5M751 120v5" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M730 134q9 8 18 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M776 200l34 14" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M812 218l-8 22" stroke={PINK} strokeWidth="9" />
      <circle cx="792" cy="258" r="27" fill="#ffffff66" stroke={PINK} strokeWidth="9" />
      <circle cx="846" cy="120" r="34" fill="#1FA36B" />
      <path d="M830 121l12 13 21-27" fill="none" stroke="#fff" strokeWidth="10" />
      {/* RUN */}
      <path d="M972 276V90" stroke={INK} strokeWidth="8" />
      <path d="M976 92h96v60h-96z" fill="#fff" />
      <path d="M976 92h24v20h-24zM1024 92h24v20h-24zM1000 112h24v20h-24zM1048 112h24v20h-24zM976 132h24v20h-24zM1024 132h24v20h-24z" fill={INK} />
      <path d="M1034 214h62l20 30h-96z" fill="#fff" />
      <path d="M1000 240h136q14 0 14 14v18h-162v-18q0-14 12-14z" fill={PINK} />
      <circle cx="1028" cy="272" r="16" fill={INK} />
      <circle cx="1112" cy="272" r="16" fill={INK} />
      {/* 컨베이어와 이름판 */}
      <rect x="40" y="288" width="1120" height="36" rx="18" fill={INK} />
      {SIGNS.map(([name, sub], i) => (
        <g key={name} transform={`translate(${150 + i * 300} 0)`} textAnchor="middle" fill={INK} fontWeight="900">
          <rect x="-94" y="340" width="188" height="84" rx="6" fill={i === 2 ? YELLOW : '#fff'} />
          <text y="380" fontSize="36">{name}</text>
          <text y="409" fontSize="20" fontWeight="800">{sub}</text>
        </g>
      ))}
    </svg>
  )
}
