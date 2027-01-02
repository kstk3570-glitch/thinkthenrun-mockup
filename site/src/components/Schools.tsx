import { useEffect, useMemo, useState } from 'react'
import { SourceLinks } from './CareerJobs'
import { bandTitle, body, field, plainButton, wrap } from './ui'
import { NOT_LISTED, deptName, type Major } from '../lib/career'
import { departmentsNow, loadDepartments, type Departments } from '../lib/departments'

const PAGE = 30
const KINDS = [
  ['', '모든 학교'],
  ['4', '대학교'],
  ['2', '전문대학'],
  ['c', '사이버대, 방송통신대']
] as const

/** 많이 나온 순서대로 [값, 개수] */
function tally(values: string[]) {
  const counts = new Map<string, number>()
  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1))
  return [...counts].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
}

/** 이 학과가 있는 대학 목록. 지역, 종류, 이름으로 거릅니다. */
export default function Schools({ major }: { major: Major }) {
  const [data, setData] = useState<Departments | null>(departmentsNow)
  const [failed, setFailed] = useState(false)
  const [region, setRegion] = useState('')
  const [kind, setKind] = useState('')
  const [name, setName] = useState('')
  const [shown, setShown] = useState(PAGE)

  const load = () => {
    setFailed(false)
    loadDepartments().then(setData, () => setFailed(true))
  }
  useEffect(() => {
    if (!data) load()
    // 처음 한 번만 받습니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => setShown(PAGE), [major, region, kind, name])

  const all = useMemo(() => (data?.majors[major.id] ?? []).map(([i, names]) => ({ school: data!.schools[i], names })), [data, major])
  /** 학교가 많은 지역부터 */
  const regions = useMemo(() => tally(all.map(({ school }) => school[1])), [all])
  const common = useMemo(() => tally(all.flatMap(({ names }) => names.map((item) => item.replace(/\(.*\)/, '')))).filter(([, count]) => count > 1).slice(0, 6).map(([item]) => item), [all])
  const list = useMemo(() => {
    const word = name.trim()
    return all.filter(({ school }) => (!region || school[1] === region) && (!kind || school[2] === kind) && (!word || school[0].includes(word)))
  }, [all, region, kind, name])

  return (
    <section aria-labelledby="schools-title" className="bg-fog">
      <div className={`${wrap} flex flex-col gap-8 py-[clamp(56px,7vw,104px)]`}>
        <h2 id="schools-title" className={bandTitle}>{deptName(major)}가 있는 대학</h2>
        {failed && (
          <div className="flex flex-wrap items-center gap-4">
            <p className={body}>대학 목록을 불러오지 못했습니다.</p>
            <button type="button" onClick={load} className={plainButton}>다시 불러오기</button>
          </div>
        )}
        {!data && !failed && <p className={body}>대학 목록을 불러오는 중입니다.</p>}
        {data && (
          <>
            <div className={`${body} flex max-w-[46em] flex-col gap-3`}>
              <p>
                모두 {all.length}곳입니다. {regions.map(([item, count]) => `${item} ${count}곳`).join(', ')}에 있습니다.
              </p>
              <p>학교마다 학과 이름이 다릅니다. {common.join(', ')} 같은 이름을 씁니다.</p>
              {NOT_LISTED[major.id] && <p>{NOT_LISTED[major.id]}</p>}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="font-bold">
                지역
                <select value={region} onChange={(event) => setRegion(event.target.value)} className={field}>
                  <option value="">모든 지역</option>
                  {regions.map(([item, count]) => <option key={item} value={item}>{item} ({count})</option>)}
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
