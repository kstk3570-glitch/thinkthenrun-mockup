import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { itemTitle, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { TOPICS, insights, type ReliefShape, type Topic } from '../lib/insights'
import { collectionPage, organization, website } from '../lib/structured-data'
import Scene from '../motion/Scene'

const TITLE = '인사이트 | ThinkThenRun'
const DESCRIPTION = '만들면서 알게 된 것을 적습니다. 3D 모션과 모의매매를 만든 기록, AI 도구 이야기를 모았습니다.'

const loadRelief = (input: { current: ReliefShape }) => () =>
  import('../motion/relief').then((m) => ({ default: m.createRelief(input) }))

const day = (date: string) => date.split('-').join('.')

export default function Insights() {
  const [topic, setTopic] = useState<Topic | null>(null)
  const [active, setActive] = useState(insights[0])
  const list = topic ? insights.filter((item) => item.topic === topic) : insights
  const input = useRef(active.shape)
  input.current = active.shape

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        image="/og/insights.png"
        imageAlt="ThinkThenRun 인사이트"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage('/insights', TITLE, DESCRIPTION, insights.map(({ post }) => ({ slug: post.slug, title: post.title }))),
            organization
          ]
        }}
      />

      <div className="bg-fog">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pb-8 pt-[clamp(40px,5vw,72px)]`}>
          <h1 className={pageTitle}>인사이트</h1>
          <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] leading-[1.6]">만들면서 알게 된 것을 적습니다.</p>
        </div>
        <div className="lg:grid lg:grid-cols-[7fr_5fr]">
          <Scene
            load={loadRelief(input)}
            watch={active}
            label={`막대가 솟아 그림을 만드는 3D 모션, 지금은 ${active.post.title}`}
            className="h-[clamp(280px,44vw,620px)]"
          />
          <Link
            to={`/insights/${active.post.slug}`}
            className="flex flex-col justify-end gap-4 bg-magenta-deep p-[clamp(24px,4vw,56px)] text-white"
          >
            <span className="text-[17px] font-bold">
              {active.topic}, {active.post.readingTime}분
            </span>
            <span className="text-balance text-[clamp(28px,3.2vw,44px)] font-extrabold leading-[1.25] tracking-[-0.03em]">
              {active.post.title}
            </span>
            <span className="text-[17px] leading-[1.65]">{active.post.summary}</span>
            <span className="text-[17px] font-bold underline underline-offset-4">읽기</span>
          </Link>
        </div>
      </div>

      <div className={`${wrap} flex flex-col gap-8 py-[clamp(48px,6vw,88px)]`}>
        <div role="group" aria-label="글 종류" className="flex flex-wrap gap-2">
          {[null, ...TOPICS].map((item) => (
            <button
              key={item ?? 'all'}
              type="button"
              aria-pressed={topic === item}
              onClick={() => {
                setTopic(item)
                setActive(insights.find((entry) => !item || entry.topic === item) ?? insights[0])
              }}
              className={`min-h-11 border-2 border-night px-5 text-[17px] font-bold ${
                topic === item ? 'bg-night text-white' : 'hover:bg-fog'
              }`}
            >
              {item ?? '전체'}
            </button>
          ))}
        </div>
        <ul onMouseLeave={() => setActive(list[0])}>
          {list.map((item) => (
            <li key={item.slug}>
              <Link
                to={`/insights/${item.post.slug}`}
                onMouseEnter={() => setActive(item)}
                onFocus={() => setActive(item)}
                className="grid gap-x-10 gap-y-1.5 border-t-2 border-night py-7 hover:text-magenta-deep md:grid-cols-[160px_1fr_auto]"
              >
                <span className="text-[17px] leading-[1.9] text-[#565B69]">
                  {item.topic}
                  {item.fresh && import.meta.env.VITE_PROPOSAL && <strong className="ml-2 text-magenta-deep">새 글 초안</strong>}
                </span>
                <span>
                  <span className={`block ${itemTitle}`}>{item.post.title}</span>
                  <span className="mt-1.5 block max-w-[44em] text-[17px] leading-[1.65] text-[#444855]">{item.post.summary}</span>
                </span>
                <time dateTime={item.post.date} className="leading-[1.9] text-[#565B69]">
                  {day(item.post.date)}
                </time>
              </Link>
            </li>
          ))}
        </ul>
        <a href="/rss.xml" className={`${textLink} self-start`}>
          RSS로 새 글 받기
        </a>
      </div>
    </main>
  )
}
