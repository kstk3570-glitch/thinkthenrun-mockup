/** 진로 메뉴 네 화면. about은 소개 화면에 나옵니다. */
export const CAREER_TABS = [
  { label: '학과와 대학', to: '/career', about: '학과에서 무엇을 배우는지 읽고, 그 학과가 있는 대학을 지역별로 찾습니다.' },
  { label: '진로와 직업', to: '/career/jobs', about: '학과를 고르면 이어지는 직업과 들어가는 길이 나옵니다.' },
  { label: '성격유형', to: '/career/type', about: '16유형 가운데 나를 고르고 질문 다섯 개에 답하면 맞는 직업을 추천합니다.' },
  { label: '유망 직업', to: '/career/future', about: '2035년까지의 전망으로 고른 직업과 준비할 것을 봅니다.' }
]

/** 메뉴 순서대로 학사모, 가방, 여섯 색 원판, 막대. 가운데가 0, 0이고 크기는 84 안팎입니다. */
export const CAREER_SHAPES = [
  <g key="cap">
    <path d="M-34 24h68v16h-68z" fill="#F2308B" />
    <path d="M-30 10h60v14h-60z" fill="#4CC3F5" />
    <path d="M-16-12h32v20h-32z M0-30 42-14 0 2-42-14z" fill="#15161C" />
    <path d="M26-12v22" stroke="#FFC21A" strokeWidth="5" />
  </g>,
  <g key="bag">
    <path d="M-12-16v-12h24v12" fill="none" stroke="#F2308B" strokeWidth="7" />
    <rect x="-38" y="-16" width="76" height="56" rx="5" fill="#15161C" />
    <path d="M-38 6h76v6h-76z" fill="#FFC21A" />
    <path d="M-7 1h14v15h-14z" fill="#fff" />
  </g>,
  <g key="wheel" transform="translate(0 4)">
    {['#15161C', '#4CC3F5', '#F2308B', '#FFC21A', '#7A4DF3', '#fff'].map((color, i) => (
      <path key={color} d="M0 0 0-36 31.2-18z" fill={color} transform={`rotate(${i * 60})`} />
    ))}
  </g>,
  <g key="chart">
    {['#F2308B', '#4CC3F5', '#FFC21A', '#fff'].map((color, i) => (
      <path key={color} d={`M${-38 + i * 20} 40v-${22 + i * 15}h16v${22 + i * 15}z`} fill={color} />
    ))}
    <path d="M-36 0 24-38m-16-2h18v17" fill="none" stroke="#15161C" strokeWidth="6" />
  </g>
]
