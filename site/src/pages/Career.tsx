import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { PickBar, SourceLinks } from '../components/CareerJobs'
import MajorPicker from '../components/MajorPicker'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, field, pageMain, plainButton, textLink, wrap } from '../components/ui'
import { FIELDS, GRADUATE_ONLY, jobsOf, majorById, type Major } from '../lib/career'
import { loadDepartments, type Departments } from '../lib/departments'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '학과와 대학 | ThinkThenRun'
const DESCRIPTION = '학과에서 무엇을 배우는지 읽고, 그 학과가 있는 전국 대학과 전문대학을 지역별로 찾아봅니다.'
const PAGE = 30
const KINDS = [
  ['', '모든 학교'],
  ['4', '대학교'],
  ['2', '전문대학'],
  ['c', '사이버대, 방송통신대']
] as const

function Schools({ major }: { major: Major }) {
  const [data, setData] = useState<Departments | null>(null)
  const [failed, setFailed] = useState(false)
  const [region, setRegion] = useState('')
  const [kind, setKind] = useState('')
  const [name, setName] = useState('')
  const [shown, setShown] = useState(PAGE)

  const load = () => {
    setFailed(false)
    loadDepartments().then(setData, () => setFailed(true))
  }
  useEffect(load, [])
  useEffect(() => setShown(PAGE), [major, region, kind, name])

  const regions = useMemo(() => [...new Set(data?.schools.map((school) => school[1]))].sort((a, b) => a.localeCompare(b, 'ko')), [data])
  const list = useMemo(() => {
    if (!data) return []
    const word = name.trim()
    return (data.majors[major.id] ?? [])
      .map(([i, names]) => ({ school: data.schools[i], names }))
      .filter(({ school }) => (!region || school[1] === region) && (!kind || school[2] === kind) && (!word || school[0].includes(word)))
  }, [data, major, region, kind, name])

  return (
    <section aria-labelledby="schools-title" className="bg-fog">
      <div className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="schools-title" className={bandTitle}>{major.name} 쪽 학과가 있는 대학</h2>
        {failed && (
          <div className="flex flex-wrap items-center gap-4">
            <p className={body}>대학 목록을 불러오지 못했습니다.</p>
            <button type="button" onClick={load} className={plainButton}>다시 불러오기</button>
          </div>
        )}
        {!data && !failed && <p className={body}>대학 목록을 불러오는 중입니다.</p>}
        {data && (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="font-bold">
                지역
                <select value={region} onChange={(event) => setRegion(event.target.value)} className={field}>
                  <option value="">모든 지역</option>
                  {regions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className="font-bold">
                학교 종류
                <select value={kind} onChange={(event) => setKind(event.target.value)} className={field}>
                  {KINDS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label className="font-bold">
                학교 이름
                <input type="search" value={name} onChange={(event) => setName(event.target.value)} placeholder="예: 부산" className={field} />
              </label>
            </div>
            <p aria-live="polite" className="text-[21px] font-extrabold">{list.length}곳</p>
            {GRADUATE_ONLY[major.id] && <p className={body}>{GRADUATE_ONLY[major.id]}</p>}
            {list.length > 0 ? (
              <ul className="grid gap-x-10 border-b-2 border-night md:grid-cols-2">
                {list.slice(0, shown).map(({ school, names }) => (
                  <li key={school[0]} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-t-2 border-night py-4">
                    {school[3] ? (
                      <a href={school[3]} target="_blank" rel="noreferrer" className="text-[19px] font-extrabold leading-[1.4] underline underline-offset-4 hover:text-magenta-deep">
                        {school[0]}
                      </a>
                    ) : (
                      <p className="text-[19px] font-extrabold leading-[1.4]">{school[0]}</p>
                    )}
                    <p className="text-[15px] text-[#444855]">{school[1]}{school[2] === '2' ? ', 전문대학' : school[2] === 'c' ? ', 원격' : ''}</p>
                    <p className="col-span-2 mt-1 text-[16px] leading-[1.6] text-[#30333D]">{names.slice(0, 6).join(', ')}{names.length > 6 && ` 외 ${names.length - 6}개`}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={body}>조건에 맞는 학교가 없습니다. 지역이나 종류를 넓혀 보세요.</p>
            )}
            {list.length > shown && (
              <button type="button" onClick={() => setShown(shown + PAGE * 2)} className={`${plainButton} self-start bg-white`}>
                {Math.min(PAGE * 2, list.length - shown)}곳 더 보기
              </button>
            )}
            <div className="flex flex-col gap-2 text-[15px] leading-[1.6] text-[#444855]">
              <p className="max-w-[56em]">
                {data.asOf} 기준 2025년 자료에서 폐과로 표시되지 않은 학과를 이름으로 묶었습니다. 이름이 비슷한 학과가 섞이거나 빠질 수 있고, 그 뒤에
                합쳐지거나 이름이 바뀐 학교는 예전 이름으로 나옵니다.
                단과대나 계열 단위로 뽑는 학교도 있으니, 올해 모집하는지는 학교 홈페이지의 모집요강에서 꼭 확인하세요.
              </p>
              <SourceLinks ids={['departments', 'schools']} />
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default function Career() {
  const [params, setParams] = useSearchParams()
  const major = majorById(params.get('major')) ?? majorById('cs')!
  const group = FIELDS.find((item) => item.id === major.field)!
  const detailRef = useRef<HTMLDivElement>(null)
  const pick = (id: string) => {
    setParams({ major: id }, { replace: true, preventScrollReset: true })
    // 좁은 화면에서는 설명이 단추 아래로 밀려 보이는 곳까지 내려갑니다.
    if (window.innerWidth < 768) requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
  }

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun 학과와 대학"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/career', TITLE, DESCRIPTION), organization] }}
      />
      <CareerHeader index={0}>무엇을 배우는 학과인지 먼저 읽고, 어느 대학에 있는지 찾아보세요.</CareerHeader>

      <div className={`${wrap} pt-[clamp(32px,4vw,56px)]`}>
        <MajorPicker value={major.id} onPick={pick} />
      </div>

      <section ref={detailRef} aria-labelledby="major-title" className="scroll-mt-14">
        <div className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)] pt-[clamp(40px,5vw,72px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="major-title" className={bandTitle}>{major.name}</h2>
            <p className="max-w-[32em] text-[clamp(19px,1.8vw,24px)] font-bold leading-[1.55]">{major.intro}</p>
          </div>
          <Facts
            line="border-night"
            items={[
              ['배우는 것', major.learn],
              ['이런 사람에게', major.like],
              ['전공을 살리는 곳', major.work],
              ['자격과 다음 공부', major.next]
            ]}
          />
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link to={`/career/jobs?major=${major.id}`} className="inline-flex min-h-[52px] items-center bg-night px-[26px] text-[17px] font-bold text-white hover:bg-[#30333D]">
              이 학과의 직업 {jobsOf(major.id).length}개 보기
            </Link>
            <a href="https://www.career.go.kr" target="_blank" rel="noreferrer" className={textLink}>커리어넷에서 학과 더 알아보기</a>
          </div>
          <div className="text-[15px] leading-[1.6] text-[#444855]">
            <p className="max-w-[56em]">
              {group.name}계열 2025년 졸업자의 취업률은 {group.rate}%입니다. 모든 계열을 합치면 72.5%입니다. 대학원까지 포함한 계열 전체의 값이라 이 학과만의
              취업률은 아닙니다.
            </p>
            <SourceLinks ids={['employment']} />
          </div>
        </div>
      </section>

      <Schools major={major} />
      <PickBar />
    </main>
  )
}
