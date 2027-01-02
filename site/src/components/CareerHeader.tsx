import { useRef } from 'react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { CAREER_SHAPES, CAREER_TABS } from './careerMenu'
import { pageTitle, wrap } from './ui'
import Scene from '../motion/Scene'
import type { CareerInput } from '../motion/career'

const loadCareer = (input: { current: CareerInput }) => () =>
  import('../motion/career').then((m) => ({ default: m.createCareer(input) }))

/** 3D를 그릴 수 없는 화면에서 대신 보여 주는 그림 */
function FlatCareer({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 480 110" preserveAspectRatio="xMidYMax meet" className="h-full w-full">
      {CAREER_SHAPES.map((shape, i) => (
        <g key={i} transform={`translate(${60 + i * 120} ${i === index ? 60 : 78}) scale(${i === index ? 1.12 : 0.7})`}>{shape}</g>
      ))}
    </svg>
  )
}

/** 진로 메뉴가 함께 쓰는 머리. title은 메뉴 아래의 학과 화면에서만 적습니다. */
export default function CareerHeader({ index, title, children }: { index: number; title?: string; children: ReactNode }) {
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
              aria-current={i !== index ? undefined : title ? 'true' : 'page'}
              className="inline-flex min-h-11 items-center justify-center px-4 text-[17px] font-bold hover:bg-white aria-[current]:bg-night aria-[current]:text-white sm:px-5"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h1 className={pageTitle}>{title ?? CAREER_TABS[index].label}</h1>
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
