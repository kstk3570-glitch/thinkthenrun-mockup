import { useState } from 'react'
import { Link } from 'react-router-dom'
import CareerHeader from '../components/CareerHeader'
import { JobCard, PickBar, SourceLinks } from '../components/CareerJobs'
import PageMeta from '../components/PageMeta'
import { Facts, bandTitle, body, itemTitle, pageMain, textLink, wrap } from '../components/ui'
import { CHECKED, JOBS, similarity } from '../lib/career'
import { usePicks } from '../lib/careerPicks'
import { organization, webPage, website } from '../lib/structured-data'

const TITLE = '유망 직업 | ThinkThenRun'
const DESCRIPTION = '2035년까지 늘어날 것으로 본 직업을 한국고용정보원 전망으로 추천하고, 줄어드는 일과 준비할 것을 정리했습니다.'

const GROUPS = [
  { id: 'care', name: '의료와 돌봄', why: '나이 드는 사람이 늘어 치료, 재활, 돌봄이 필요한 곳이 많아집니다.', jobs: ['caregiver', 'nurse', 'pt', 'ot', 'vet', 'doctor', 'social', 'psych', 'speech', 'rad'] },
  { id: 'tech', name: 'AI와 기술', why: '연구개발과 컴퓨터 프로그래밍 산업이 커지고, 공학과 정보통신 전문가가 늘 것으로 봤습니다.', jobs: ['dev', 'data', 'secu', 'airesearch', 'elec', 'mecheng'] },
  { id: 'biz', name: '판단과 조언', why: '단순 사무는 자동화되지만 위험을 살피고 결정을 돕는 일은 늘 것으로 봤습니다.', jobs: ['cpa', 'tax', 'labor', 'consult', 'mkt', 'fund', 'actuary', 'pr'] },
  { id: 'content', name: '콘텐츠와 생활', why: '영상 서비스와 K콘텐츠, 운동, 반려동물처럼 사람들이 시간과 돈을 쓰는 곳이 넓어집니다.', jobs: ['video', 'groomer', 'anim', 'ux', 'trainer', 'curator'] }
]

const COUNTS: [string, number, string][] = [
  ['증가', 9, '#F2308B'],
  ['다소 증가', 47, '#FFC21A'],
  ['지금 수준 유지', 114, '#E8EAEF'],
  ['다소 감소', 12, '#15161C']
]

const SHRINK: [string, string][] = [
  ['출납 창구 사무원', '연평균 −1.6%. 모바일 금융으로 창구를 찾는 일이 줄어듭니다.'],
  ['비서', '연평균 −1.3%. 일정과 문서 정리를 AI가 돕습니다.'],
  ['가사 관리사', '연평균 −1.3%. 로봇 청소기 같은 가전과 배달 음식이 집안일을 덜어 줍니다.'],
  ['통번역가', '연평균 −1.2%. 단순 번역을 AI가 맡습니다.'],
  ['안내·접수원', '연평균 −1.1%. 키오스크와 챗봇이 대신합니다.'],
  ['자료 입력·사무 보조', '연평균 −1.0%. 입력 업무가 자동화됩니다.'],
  ['베이비시터', '연평균 −1.0%. 어린아이가 줄고 공공 보육이 늘어납니다.'],
  ['웨딩플래너', '다소 감소. 청년이 줄고 결혼을 늦게 하거나 하지 않는 사람이 늘어납니다.']
]

export default function CareerFuture() {
  const [group, setGroup] = useState(GROUPS[0])
  const { mine, quiz } = usePicks()
  const jobs = group.jobs.map((id) => JOBS.find((item) => item.id === id)!)
  // 성격유형 질문에 답했으면 닮은 순서로 세웁니다.
  if (mine) jobs.sort((a, b) => similarity(mine, b.score!) - similarity(mine, a.score!))

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun 유망 직업"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/career/future', TITLE, DESCRIPTION), organization] }}
      />
      <CareerHeader index={3}>느낌이 아니라 공공기관의 10년 전망에서 골랐습니다. 늘어나는 까닭과 준비할 것을 함께 보세요.</CareerHeader>

      <section aria-labelledby="pick-title">
        <div className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)] pt-[clamp(40px,5vw,72px)]`}>
          <div role="group" aria-label="분야" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {GROUPS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item === group}
                onClick={() => setGroup(item)}
                className={`min-h-[52px] border-2 border-night px-2 text-[17px] font-bold ${item === group ? 'bg-night text-white' : 'hover:bg-fog'}`}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div className="flex flex-col items-start gap-3" aria-live="polite">
            <h2 id="pick-title" className={bandTitle}>{group.name} 추천 직업</h2>
            <p className="max-w-[34em] text-[clamp(19px,1.8vw,24px)] font-bold leading-[1.55]">{group.why}</p>
            {mine && quiz ? (
              <p className={body}>{quiz.code}와 질문 답에 가까운 순서로 세웠습니다.</p>
            ) : (
              <Link to="/career/type" className={textLink}>성격유형 질문에 답하면 나와 가까운 순서로 보여 드립니다</Link>
            )}
          </div>
          <ul className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {jobs.map((job) => <JobCard key={job.id} job={job} />)}
          </ul>
        </div>
      </section>

      <section aria-labelledby="count-title" className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-4">
            <h2 id="count-title" className={bandTitle}>직업 대부분은 사라지지 않습니다</h2>
            <p className={`${body} max-w-[44em]`}>
              한국고용정보원이 직업 182개의 2035년까지를 본 결과입니다. 뚜렷하게 준다고 본 직업은 하나도 없었습니다.
            </p>
          </div>
          <div role="img" aria-label={COUNTS.map(([name, n]) => `${name} ${n}개`).join(', ')} className="flex h-16 border-2 border-night">
            {COUNTS.map(([name, n, color], i) => (
              <span key={name} style={{ flexGrow: n, background: i === 2 ? '#fff' : color }} className="basis-0 border-r-2 border-night last:border-r-0" />
            ))}
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 lg:grid-cols-4">
            {COUNTS.map(([name, n, color], i) => (
              <div key={name}>
                <dt className="flex items-center gap-2 text-[17px] font-bold">
                  <span aria-hidden="true" className="h-4 w-4 border-2 border-night" style={{ background: i === 2 ? '#fff' : color }} />
                  {name}
                </dt>
                <dd className="text-[clamp(26px,3.4vw,44px)] font-extrabold leading-[1.2] tabular-nums">{n}개</dd>
              </div>
            ))}
          </dl>
          <p className={`${body} max-w-[46em]`}>
            다만 전체 일자리는 거의 늘지 않습니다. 취업자는 2024년부터 2029년까지 36만 7천 명 늘었다가 2034년까지 30만 3천 명 줄어, 10년 동안 6만 4천 명만 늘 것으로
            봤습니다. 늘어나는 쪽으로 사람이 옮겨 가는 10년입니다.
          </p>
        </div>
      </section>

      <section aria-labelledby="less-title">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(56px,7vw,104px)]`}>
          <div className="flex flex-col gap-3">
            <h2 id="less-title" className={bandTitle}>조금씩 줄어드는 일</h2>
            <p className={`${body} max-w-[42em] text-[#444855]`}>이 길을 생각한다면 단순 반복보다 판단과 사람을 대하는 부분을 키우세요. 숫자는 2023년부터 2033년까지의 취업자 수 전망입니다.</p>
          </div>
          <ul className="border-b-2 border-night">
            {SHRINK.map(([name, why]) => (
              <li key={name} className="grid gap-x-10 gap-y-1 border-t-2 border-night py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-baseline">
                <h3 className={itemTitle}>{name}</h3>
                <p className="text-[18px] leading-[1.65]">{why}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="ready-title" className="bg-[#FFC21A]">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(56px,7vw,104px)]`}>
          <h2 id="ready-title" className={bandTitle}>어떤 직업이든 이렇게 준비하세요</h2>
          <Facts
            line="border-night"
            items={[
              ['AI를 도구로', '내 전공의 과제 하나를 AI와 함께 해 보고, 어디가 틀리는지 직접 확인하세요.'],
              ['숫자로 말하기', '표 계산과 기초 통계만 알아도 어느 분야에서든 쓸모가 있습니다.'],
              ['사람을 대하는 힘', '돌봄, 상담, 협상처럼 마주 보고 하는 일은 대신하기 어렵습니다.'],
              ['계속 배우기', '전망은 바뀝니다. 2년에 한 번은 새 전망을 확인하고 배울 것을 고치세요.']
            ]}
          />
        </div>
      </section>

      <div className={`${wrap} py-10 text-[15px] leading-[1.6] text-[#444855]`}>
        <p className="max-w-[58em]">
          {CHECKED}에 한국고용정보원 보고서 원문의 직업별 표와 맞춰 봤습니다. 늘고 주는 분류는 2035년까지, 증감률은 2023년부터 2033년까지의 전망이라 기간이 다릅니다. 증감률은
          보고서에 숫자가 적힌 직업만 보여 드립니다. 이 보고서는 사무, 의료, 예술, 생활 서비스 직업을 다룹니다. AI와 기술 직업, 사회복지사는 따로 나온 인력수급전망의 직업군
          방향만 확인했습니다. 전망은 예측이며 취업을 보장하지 않습니다.
        </p>
        <SourceLinks ids={['outlook', 'supply']} />
      </div>
      <PickBar />
    </main>
  )
}
