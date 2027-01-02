import { useState } from 'react'
import { Link, Navigate, useSearchParams } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { PickBar } from '../components/CareerJobs'
import PageMeta from '../components/PageMeta'
import { bandTitle, body, field, pageMain, wrap } from '../components/ui'
import { FIELDS, MAJORS, majorById, majorPath } from '../lib/career'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '학과와 대학 | ThinkThenRun'
const DESCRIPTION = `학과 ${MAJORS.length}개가 무엇을 배우는 곳인지 읽고, 이어지는 직업과 그 학과가 있는 전국 대학을 찾아봅니다.`

export default function Career() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState('')
  // 예전 주소(/career?major=cs)를 새 주소로 잇습니다.
  const old = majorById(params.get('major'))
  if (old) return <Navigate to={majorPath(old.id)} replace />

  const word = query.replace(/\s/g, '').replace(/과$/, '')
  const found = MAJORS.filter((item) => `${item.name}${item.intro}${item.learn}`.replace(/\s/g, '').includes(word))

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun 학과와 대학"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/career', TITLE, DESCRIPTION), organization] }}
      />
      <CareerHeader index={0}>학과를 고르면 배우는 과목, 이어지는 직업, 그 학과가 있는 대학이 나옵니다.</CareerHeader>

      <div className={`${wrap} flex flex-col gap-[clamp(40px,5vw,72px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(32px,4vw,56px)]`}>
        <label className="max-w-[440px] font-bold">
          학과 이름으로 찾기
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: 간호, 컴퓨터, 디자인" className={field} />
        </label>
        {FIELDS.map((group) => {
          const list = found.filter((item) => item.field === group.id)
          if (!list.length) return null
          return (
            <section key={group.id} aria-labelledby={`field-${group.id}`} className="grid gap-x-10 gap-y-5 lg:grid-cols-[200px_minmax(0,1fr)]">
              <h2 id={`field-${group.id}`} className={bandTitle}>{group.name}</h2>
              <ul className="grid grid-cols-2 gap-x-5 border-b-2 border-night sm:gap-x-8 xl:grid-cols-3">
                {list.map((item) => (
                  <li key={item.id} className="border-t-2 border-night">
                    <Link to={majorPath(item.id)} className="flex h-full min-h-[60px] flex-col justify-center gap-1 py-3 hover:text-magenta-deep sm:justify-start sm:py-4">
                      <span className="text-[18px] font-extrabold leading-[1.35] underline underline-offset-4 sm:text-[21px]">{item.name}</span>
                      <span className="hidden text-[16px] leading-[1.55] text-[#30333D] sm:block">{item.learn}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
        {!found.length && <p className={body}>맞는 학과가 없습니다. 더 짧은 낱말로 찾아보세요.</p>}
      </div>
      <PickBar />
    </main>
  )
}
