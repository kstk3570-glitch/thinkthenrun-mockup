import { Link, useParams } from 'react-router-dom'
import NotFound from './NotFound'
import CareerHeader from '../components/CareerHeader'
import { JobCard, PickBar, SourceLinks } from '../components/CareerJobs'
import PageMeta from '../components/PageMeta'
import Schools from '../components/Schools'
import { Facts, bandTitle, pageMain, textLink, wrap } from '../components/ui'
import { CHECKED, FIELDS, MAJORS, deptName, jobsOf, majorById, majorPath } from '../lib/career'
import { absoluteUrl, breadcrumbList, organization, webPage, website } from '../lib/structured-data'

/** 학과 하나의 화면. 배우는 것, 직업, 대학을 모두 담습니다. */
export default function CareerMajor() {
  const major = majorById(useParams().id ?? null)
  if (!major) return <NotFound />

  const name = deptName(major)
  const path = majorPath(major.id)
  const group = FIELDS.find((item) => item.id === major.field)!
  const jobs = jobsOf(major.id)
  const title = `${name}: 배우는 과목, 직업, 대학 | ThinkThenRun`
  const description = `${major.intro} 배우는 과목은 ${major.learn}입니다. 졸업 뒤의 직업 ${jobs.length}개와 들어가는 길, 이 학과가 있는 전국 대학 목록을 봅니다.`

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={title}
        description={description}
        imageAlt={`ThinkThenRun ${name}`}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage(path, title, description),
            breadcrumbList([
              { name: '홈', url: absoluteUrl('/') },
              { name: '학과와 대학', url: absoluteUrl('/career') },
              { name, url: absoluteUrl(path) }
            ]),
            organization
          ]
        }}
      />
      <CareerHeader index={0} title={name}>{major.intro}</CareerHeader>

      <section aria-labelledby="study-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(48px,6vw,88px)]`}>
          <h2 id="study-title" className={bandTitle}>무엇을 배우고 어디로 가나</h2>
          <Facts
            line="border-night"
            items={[
              ['배우는 것', major.learn],
              ['이런 사람에게', major.like],
              ['전공을 살리는 곳', major.work],
              ['자격과 다음 공부', major.next]
            ]}
          />
          <div className="text-[15px] leading-[1.6] text-[#444855]">
            <p className="max-w-[56em]">
              {group.name}계열 2025년 졸업자의 취업률은 {group.rate}%입니다. 모든 계열을 합치면 72.5%입니다. 대학원까지 포함한 계열 전체의 값이라 이 학과만의
              취업률은 아닙니다.
            </p>
            <p className="mt-2 max-w-[56em]">
              배우는 것은 {CHECKED}에 공식 자료와 대학 교육과정을 보고 간추린 대표 과목입니다. 과목 이름과 구성은 학교마다 다릅니다.
            </p>
            <SourceLinks ids={['employment', 'courses', 'guide', 'book']} />
          </div>
        </div>
      </section>

      <section aria-labelledby="jobs-title" className="border-t-2 border-night">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(48px,6vw,88px)]`}>
          <h2 id="jobs-title" className={bandTitle}>{name}에서 이어지는 직업</h2>
          <ul className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {jobs.map((job) => <JobCard key={job.id} job={job} from={major.id} />)}
          </ul>
          <div className="text-[15px] leading-[1.6] text-[#444855]">
            <p>시험 과목과 응시 조건은 바뀔 수 있으니 시행 기관에서 확인하세요.</p>
            <SourceLinks ids={['outlook', 'exams', 'licenses', 'laws', 'onet']} />
          </div>
        </div>
      </section>

      <Schools key={major.id} major={major} />

      <nav aria-labelledby="near-title" className={`${wrap} flex flex-col gap-6 py-[clamp(48px,6vw,88px)]`}>
        <h2 id="near-title" className={bandTitle}>다른 {group.name}계열 학과</h2>
        <ul className="flex flex-wrap gap-2">
          {MAJORS.filter((item) => item.field === major.field && item !== major).map((item) => (
            <li key={item.id}>
              <Link to={majorPath(item.id)} className="inline-flex min-h-[52px] items-center border-2 border-night bg-white px-4 text-[17px] font-bold hover:bg-fog">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/career" className={`${textLink} self-start`}>모든 학과 보기</Link>
      </nav>
      <PickBar />
    </main>
  )
}
