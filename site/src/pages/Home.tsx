import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { posts } from '../content/generated'
import guidePoster from '../assets/3d-guide.webp'
import { organization, webPage, website } from '../lib/structured-data'
import { loadDisplayFont } from '../motion/font'
import HeroMotion from '../motion/HeroMotion'
import OrbitMotion from '../motion/OrbitMotion'
import WordMotion from '../motion/WordMotion'
import { usePlaying } from '../motion/usePlaying'

const TITLE = 'ThinkThenRun | AI로 만들고 운영하는 개발자'

const services = [
  {
    title: '한줄모임초대',
    status: '운영 중',
    desc: '한 줄만 적으면 AI가 초대장을 완성하는 모임·초대 서비스입니다.',
    to: '/services',
    cta: '서비스 열기'
  },
  {
    title: '코인 자동매매 실험실',
    status: '모의매매',
    desc: 'Binance 현물 시세로 이동평균 전략을 검증합니다. 실제 돈은 쓰지 않는 모의매매입니다.',
    to: '/services/coin-trading',
    cta: '실험실 열기'
  }
]

const tools = [
  { label: '코딩 도구', to: '/ai-guide?category=coding' },
  { label: '에이전트와 자동화', to: '/ai-guide?category=agent' },
  { label: '디자인과 이미지, 3D', to: '/ai-guide?category=design' }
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

  useEffect(() => {
    void loadDisplayFont()
  }, [])

  return (
    <main id="main" tabIndex={-1} className="break-keep bg-white font-display text-night [overflow-wrap:anywhere]">
      <PageMeta
        title={TITLE}
        description="3D 모션과 AI 서비스를 만들고 운영하며, AI를 쓰면서 배운 것을 기록합니다."
        image="/og/home.png"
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
              AI로 만들고 운영하는 개발자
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

        <div className="grid items-end gap-x-[clamp(20px,2.4vw,32px)] gap-y-5 md:grid-cols-[5fr_7fr]">
          <div className="flex flex-col items-start gap-3">
            <h3 className={itemTitle}>3D 인터랙션 웹</h3>
            <p className={body}>Three.js로 만든 3D 안내 캐릭터입니다. 인사, 안내, 설명, 강조 순서로 움직입니다.</p>
            <Link to="/services/3d-guide" className={textLink}>
              3D 데모 열기
            </Link>
          </div>
          <img
            src={guidePoster}
            alt="3D 안내 캐릭터가 손을 들어 안내하는 장면"
            width={1110}
            height={624}
            loading="lazy"
            className="order-first aspect-video w-full bg-[#FBEFF4] object-cover md:order-none"
          />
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

      <Section id="insight" title="AI 인사이트">
        <div>
          {posts.slice(0, 3).map((post) => (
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
        <div className="flex flex-col gap-2">
          <h3 className={itemTitle}>AI 도구 비교</h3>
          <div className="flex flex-wrap gap-x-8">
            {tools.map((tool) => (
              <Link key={tool.to} to={tool.to} className={textLink}>
                {tool.label}
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </main>
  )
}
