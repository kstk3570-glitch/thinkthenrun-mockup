import { Link, useSearchParams } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { JobCard, PickBar, SourceLinks } from '../components/CareerJobs'
import MajorPicker from '../components/MajorPicker'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, pageMain, textLink, wrap } from '../components/ui'
import { CHECKED, jobsOf, majorById } from '../lib/career'
import { MAX_JOBS } from '../lib/careerPicks'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '진로와 직업 | ThinkThenRun'
const DESCRIPTION = '학과마다 이어지는 진로와 직업을 보고, 관심 있는 직업을 세 개까지 담아 비교합니다.'

export default function CareerJobs() {
  const [params, setParams] = useSearchParams()
  const major = majorById(params.get('major')) ?? majorById('cs')!
  const jobs = jobsOf(major.id)

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun 진로와 직업"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/career/jobs', TITLE, DESCRIPTION), organization] }}
      />
      <CareerHeader index={1}>학과를 고르면 이어지는 직업이 나옵니다. 마음이 가는 직업을 {MAX_JOBS}개까지 담아 보세요.</CareerHeader>

      <div className={`${wrap} pt-[clamp(32px,4vw,56px)]`}>
        <MajorPicker value={major.id} onPick={(id) => setParams({ major: id }, { replace: true, preventScrollReset: true })} />
      </div>

      <section aria-labelledby="jobs-title">
        <div className={`${wrap} flex flex-col gap-10 pb-[clamp(56px,7vw,104px)] pt-[clamp(40px,5vw,72px)]`}>
          <div className="flex flex-col items-start gap-3">
            <h2 id="jobs-title" className={bandTitle}>{major.name}에서 이어지는 직업</h2>
            <Link to={`/career?major=${major.id}`} className={textLink}>이 학과의 설명과 대학 보기</Link>
          </div>
          <ul className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {jobs.map((job) => <JobCard key={job.id} job={job} from={major.id} />)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ways-title" className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="ways-title" className={bandTitle}>졸업 뒤의 길은 크게 네 갈래입니다</h2>
            <p className={`${body} max-w-[42em]`}>같은 학과를 나와도 어느 길로 가느냐에 따라 준비할 것이 다릅니다.</p>
          </div>
          <Facts
            line="border-night"
            items={[
              ['전공을 살려 취업', major.work],
              ['자격이나 더 공부', major.next],
              ['공공 부문', '공무원 시험은 대부분 전공을 따지지 않습니다. 기술직과 일부 직렬은 관련 자격이나 과목이 필요합니다.'],
              ['다른 분야로', '복수전공, 부전공, 전과로 방향을 바꿀 수 있습니다. 학교마다 조건과 시기가 다르니 입학 첫해에 확인하세요.']
            ]}
          />
        </div>
      </section>

      <div className={`${wrap} py-10 text-[15px] leading-[1.6] text-[#444855]`}>
        <p className="max-w-[56em]">
          {CHECKED}에 정리했습니다. 직업 설명과 들어가는 길은 이 사이트에서 간추린 것입니다. 시험 과목과 응시 조건은 바뀔 수 있으니 시행 기관에서 확인하세요.
          일의 성격은 가장 가까운 미국 직업의 O*NET 점수에서 가져왔습니다.
        </p>
        <SourceLinks ids={['outlook', 'outlookNews1', 'outlookNews2', 'outlookNews3', 'supply', 'onet']} />
      </div>
      <PickBar />
    </main>
  )
}
