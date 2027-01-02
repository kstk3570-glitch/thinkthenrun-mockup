import { useRef } from 'react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { pageTitle, wrap } from './ui'
import Scene from '../motion/Scene'
import type { CareerInput } from '../motion/career'

export const CAREER_TABS = [
  { label: '학과와 대학', to: '/career' },
  { label: '진로와 직업', to: '/career/jobs' },
  { label: '성격유형', to: '/career/type' },
  { label: '유망 직업', to: '/career/future' }
]

const loadCareer = (input: { current: CareerInput }) => () =>
  import('../motion/career').then((m) => ({ default: m.createCareer(input) }))

/** 3D를 그릴 수 없는 화면에서 대신 보여 주는 그림 */
function FlatCareer({ index }: { index: number }) {
  const shapes = [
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
  return (
    <svg viewBox="0 0 480 110" preserveAspectRatio="xMidYMax meet" className="h-full w-full">
      {shapes.map((shape, i) => (
        <g key={i} transform={`translate(${60 + i * 120} ${i === index ? 60 : 78}) scale(${i === index ? 1.12 : 0.7})`}>{shape}</g>
      ))}
    </svg>
  )
}

/** 진로 메뉴 네 화면이 함께 쓰는 머리 */
export default function CareerHeader({ index, children }: { index: number; children: ReactNode }) {
  const input = useRef<CareerInput>({ index })
  input.current.index = index
  return (
    <div className="bg-[#6FDDA8]">
      <div className={`${wrap} flex flex-col gap-6 pt-[clamp(24px,3vw,40px)]`}>
        <nav aria-label="진로 메뉴" className="grid w-full grid-cols-2 border-2 border-night sm:flex sm:w-fit">
          {CAREER_TABS.map(({ label, to }, i) => (
            <Link
              key={to}
              to={to}
              aria-current={i === index ? 'page' : undefined}
              className="inline-flex min-h-11 items-center justify-center px-4 text-[17px] font-bold hover:bg-white aria-[current=page]:bg-night aria-[current=page]:text-white sm:px-5"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h1 className={pageTitle}>{CAREER_TABS[index].label}</h1>
          <p className="max-w-[25em] pb-2 text-[clamp(18px,1.5vw,21px)] font-bold leading-[1.6]">{children}</p>
        </div>
      </div>
      <Scene
        load={loadCareer(input)}
        watch={index}
        fallback={<FlatCareer index={index} />}
        label="학사모, 서류 가방, 여섯 색 원판, 오르는 막대가 움직이는 3D 모션"
        className="h-[clamp(220px,26vw,380px)]"
      />
    </div>
  )
}
