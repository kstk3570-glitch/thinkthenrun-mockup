import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CAREER_SHAPES, CAREER_TABS } from '../components/careerMenu'
import PageMeta from '../components/PageMeta'
import { insightPosts } from '../lib/insights'
import { JOBS } from '../lib/tools'
import { organization, webPage, website } from '../lib/structured-data'
import HeroMotion from '../motion/HeroMotion'
import OrbitMotion from '../motion/OrbitMotion'
import WordMotion from '../motion/WordMotion'
import { usePlaying } from '../motion/usePlaying'

const TITLE = 'ThinkThenRun | AI로 만들고 운영합니다'

const services = [
  {
    title: '한줄모임초대',
    status: '운영 중',
    desc: '한 줄만 적으면 AI가 초대장을 완성하는 모임·초대 서비스입니다.',
    to: '/services',
    cta: '서비스 열기'
  },
  {
    title: '소프트웨어 공장',
    status: '체험 데모',
    desc: '상품을 고르면 AI끼리 주문하고, 정한 한도 안에서만 데모로 결제하고, 사람이 확인해 내보내는 1인 공장을 체험합니다.',
    to: '/services/factory',
    cta: '공장 들여다보기'
  },
  {
    title: '너울 레이스',
    status: '3D 게임',
    desc: '지어낸 바닷가 도시를 달리며 다섯 대와 겨루고, 조개를 모아 새 차를 사는 자동차 경주 게임입니다.',
    to: '/services/race',
    cta: '달리러 가기'
  },
  {
    title: '서울 하늘 여행',
    status: '3D 게임',
    desc: '거대한 날개 생물을 타고 실제 지도로 만든 서울을 날며, 드론을 피하고 불로 떨어뜨려 열 단계의 목적지에 닿는 게임입니다.',
    to: '/services/seoul',
    cta: '여행 떠나기'
  },
  {
    title: '보라매 하원길',
    status: '데모게임',
    desc: '보라매 현대아파트를 나서 학교, 병원, 지하철역 가운데 고른 곳에 들러 아이를 데려오는 3D 게임입니다. 브라우저에서 바로 합니다.',
    to: '/services/boramae',
    cta: '게임 하기'
  },
  {
    title: '코인 자동매매 실험실',
    status: '모의매매',
    desc: 'Binance 현물 시세로 이동평균 전략을 검증합니다. 실제 돈은 쓰지 않는 모의매매입니다.',
    to: '/services/coin-trading',
    cta: '실험실 열기'
  }
]

const wrap = 'mx-auto max-w-[1360px] px-[clamp(20px,4vw,56px)]'
const textLink = 'inline-flex min-h-11 items-center text-[17px] font-bold underline underline-offset-4 hover:text-magenta-deep'
const itemTitle = 'text-[clamp(24px,2.4vw,30px)] font-extrabold leading-[1.3]'
const body = 'text-[17px] leading-[1.65] text-[#444855]'

function Section({ id, title, className = '', children }: { id: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-14 ${className}`}>
      <div className={`${wrap} flex flex-col gap-[clamp(36px,4vw,56px)] py-[clamp(64px,8vw,120px)]`}>
        <h2 className="text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.15] tracking-[-0.03em]">{title}</h2>
        {children}
      </div>
    </section>
  )
}

export default function Home() {
  const [heroPlaying, setHeroPlaying] = usePlaying()
  const [orbitPlaying, setOrbitPlaying] = usePlaying()

  return (
    <main id="main" tabIndex={-1} className="break-keep bg-white font-display text-night [overflow-wrap:anywhere]">
      <PageMeta
        title={TITLE}
        description="3D 모션과 AI 서비스를 만들고 운영하며, AI를 쓰면서 배운 것을 기록합니다."
        image="/og/home-v2.png"
        imageAlt="ThinkThenRun 홈페이지"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            webPage('/', TITLE, '3D 모션과 AI 서비스를 만들고 운영하며, AI를 쓰면서 배운 것을 기록하는 개인 홈페이지입니다.'),
            organization
          ]
        }}
      />

      <div className="bg-night text-white">
        <HeroMotion playing={heroPlaying} />
        <div
          className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-7 pb-[clamp(56px,6vw,88px)] pt-[clamp(24px,3vw,40px)]`}
        >
          <div className="flex flex-[1_1_520px] flex-col gap-4">
            <h1 className="text-balance text-[clamp(32px,4.4vw,60px)] font-extrabold leading-[1.2] tracking-[-0.03em]">
              AI로 만들고 운영합니다
            </h1>
            <p className="max-w-[34em] text-[clamp(18px,1.5vw,21px)] leading-[1.65] text-[#D5D8E2]">
              3D 모션을 만들고, 서비스를 직접 운영하며, AI를 쓰면서 배운 것을 적습니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-[52px] items-center bg-white px-[26px] text-[17px] font-bold text-night hover:text-magenta-deep"
            >
              모션 보기
            </a>
            <button
              type="button"
              onClick={() => setHeroPlaying(!heroPlaying)}
              aria-label={`THINK에서 RUN으로 바뀌는 3D 모션 ${heroPlaying ? '멈춤' : '재생'}`}
              className="min-h-[52px] min-w-[76px] border-2 border-white font-bold"
            >
              {heroPlaying ? '멈춤' : '재생'}
            </button>
          </div>
        </div>
      </div>

      <Section id="work" title="모션">
        <div className="flex flex-col gap-5">
          <WordMotion />
          <div className="flex flex-col gap-2">
            <h3 className={itemTitle}>움직임</h3>
            <p className={body}>
              흩어진 자음과 모음이 모여 낱말이 됩니다. 글자를 끌면 돌아가고, 막대를 밀면 시간을 되감습니다.
            </p>
          </div>
        </div>

        <div className="grid items-end gap-x-[clamp(20px,2.4vw,32px)] gap-y-5 md:grid-cols-[7fr_5fr]">
          <OrbitMotion playing={orbitPlaying} />
          <div className="flex flex-col items-start gap-3">
            <h3 className={itemTitle}>생각하다, 달리다</h3>
            <p className={body}>
              생각할 때는 한 덩어리로 머물고, 결심하면 길게 늘어나며 달립니다. 사이트 이름을 구슬 하나로 옮긴 모션입니다.
            </p>
            <button
              type="button"
              onClick={() => setOrbitPlaying(!orbitPlaying)}
              aria-label={`생각하다 달리는 구슬 ${orbitPlaying ? '멈춤' : '재생'}`}
              className="min-h-11 min-w-[76px] border-2 border-night font-bold"
            >
              {orbitPlaying ? '멈춤' : '재생'}
            </button>
          </div>
        </div>
      </Section>

      <Section id="service" title="서비스" className="bg-fog">
        <div>
          {services.map((service) => (
            <div key={service.title} className="flex flex-wrap gap-x-10 gap-y-3 border-t-2 border-night py-8">
              <div className="flex flex-[1_1_280px] flex-col gap-1.5">
                <h3 className={itemTitle}>{service.title}</h3>
                <p className="leading-[1.6] text-[#565B69]">{service.status}</p>
              </div>
              <p className="flex-[1.4_1_300px] text-lg leading-[1.7] text-[#30333D]">{service.desc}</p>
              <div className="flex-[0_1_160px]">
                <Link to={service.to} className={textLink}>
                  {service.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="career" title="진로" className="bg-[#6FDDA8]">
        <p className="max-w-[40em] text-[clamp(19px,1.8vw,24px)] font-bold leading-[1.55]">
          학과를 고르는 일부터 직업을 정하는 일까지, 공공 자료와 짧은 질문으로 돕습니다.
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_TABS.map(({ label, to, about }, i) => (
            <li key={to}>
              <Link to={to} className="group flex h-full items-center gap-5 border-2 border-night p-5 hover:bg-[#9BEBC5] sm:flex-col sm:items-start">
                <svg viewBox="-48 -44 96 92" aria-hidden="true" className="h-[88px] w-[92px] shrink-0 sm:h-[120px] sm:w-[125px]">{CAREER_SHAPES[i]}</svg>
                <span className="flex flex-col gap-1.5">
                  <span className={`${itemTitle} underline-offset-4 group-hover:underline`}>{label}</span>
                  <span className="text-[17px] leading-[1.65]">{about}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="insight" title="AI 인사이트">
        <div>
          {insightPosts.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/insights/${post.slug}`}
              className="flex flex-wrap gap-x-10 gap-y-1.5 border-t border-[#A9AEBC] py-[26px] hover:text-magenta-deep"
            >
              <time dateTime={post.date} className="flex-[0_0_120px] leading-[1.7] text-[#565B69]">
                {post.date.split('-').join('.')}
              </time>
              <div className="flex flex-[1_1_300px] flex-col gap-1.5">
                <h3 className="text-[clamp(20px,2vw,26px)] font-bold leading-[1.4]">{post.title}</h3>
                {post.summary && <p className={body}>{post.summary}</p>}
              </div>
            </Link>
          ))}
          <Link to="/insights" className={textLink}>
            인사이트 모두 보기
          </Link>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className={itemTitle}>AI 도구 비교</h3>
          <ul className="grid grid-cols-2 gap-x-[clamp(20px,3vw,48px)] gap-y-6 lg:grid-cols-4">
            {JOBS.map((job) => (
              <li key={job.id} className="border-t-2 border-night pt-2">
                <Link to={`/ai-guide?category=${job.id}`} className={textLink}>
                  {job.label}
                </Link>
                <p className="text-[16px] leading-[1.6] text-[#444855]">{job.tools.map((tool) => tool.name).join(', ')}</p>
              </li>
            ))}
          </ul>
          <Link to="/ai-guide/skills" className={`${textLink} self-start`}>
            3D, 디자인, 영상에 쓰는 Skill과 플러그인 보기
          </Link>
        </div>
      </Section>
    </main>
  )
}
