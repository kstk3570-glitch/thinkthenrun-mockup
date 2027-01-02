import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageMeta from '../components/PageMeta'
import { FoldMark } from '../components/Fold'
import ToolsTabs from '../components/ToolsTabs'
import { bandTitle, body, itemTitle, pageMain, pageTitle, textLink, wrap } from '../components/ui'
import { organization, webPage, website } from '../lib/structured-data'
import { BUILT_WITH, CHECKED, GONE, JOBS, OLD_CATEGORY, type JobId, type Tool } from '../lib/tools'
import Scene from '../motion/Scene'
import type { ToolsInput } from '../motion/tools'

const TITLE = 'Tools | ThinkThenRun'
const DESCRIPTION = '하려는 일을 고르면 쓸 만한 AI 도구를 골라 알려 드립니다. 이 사이트를 만든 도구와 문을 닫은 도구도 정리했습니다.'
const ids = JOBS.map((job) => job.id)

const loadTools = (input: { current: ToolsInput }) => () =>
  import('../motion/tools').then((m) => ({ default: m.createTools(input) }))

function ToolRow({ tool }: { tool: Tool }) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-t-2 border-night py-7 md:grid-cols-[4fr_5fr_5fr_100px] md:items-baseline">
      <div>
        <h3 className={itemTitle}>{tool.name}</h3>
        {tool.used && <p className="font-bold text-magenta-deep">이 사이트에 쓴 도구</p>}
      </div>
      <p className="text-[19px] font-bold leading-[1.5]">{tool.when}</p>
      <p className={`${body} text-[#444855]`}>{tool.note}</p>
      <a href={tool.url} target="_blank" rel="noreferrer" aria-label={`${tool.name} 공식 사이트 열기`} className={textLink}>
        공식 사이트
      </a>
    </li>
  )
}

export default function AiGuide() {
  const [params] = useSearchParams()
  const [index, setIndex] = useState(() => {
    const asked = params.get('category') ?? ''
    return ids.indexOf(ids.find((id) => id === asked) ?? OLD_CATEGORY[asked] ?? 'image')
  })
  const input = useRef<ToolsInput>({ index, ids, pick: setIndex })
  input.current.index = index
  const job = JOBS[index]
  const topRef = useRef<HTMLDivElement>(null)
  const goTo = (id: JobId) => {
    setIndex(ids.indexOf(id))
    topRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <main id="main" tabIndex={-1} className={pageMain}>
      <PageMeta
        title={TITLE}
        description={DESCRIPTION}
        imageAlt="ThinkThenRun Tools"
        jsonLd={{ '@context': 'https://schema.org', '@graph': [website, webPage('/ai-guide', TITLE, DESCRIPTION), organization] }}
      />

      <div ref={topRef} className="scroll-mt-14 bg-[#4CC3F5]">
        <div className={`${wrap} flex flex-col gap-6 pt-[clamp(24px,3vw,40px)]`}>
          <ToolsTabs />
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <h1 className={pageTitle}>Tools</h1>
            <p className="max-w-[24em] pb-2 text-[clamp(18px,1.5vw,21px)] leading-[1.6]">
              무엇을 만들고 싶으세요? 고르면 쓸 만한 도구만 알려 드립니다.
            </p>
          </div>
        </div>
        <Scene
          load={loadTools(input)}
          watch={index}
          label={`도구 모형이 도는 3D 모션, 지금은 ${job.label}`}
          className="h-[clamp(260px,34vw,500px)]"
        />
        <div className={`${wrap} pb-8 pt-4`}>
          <div role="group" aria-label="하려는 일" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {JOBS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`min-h-[52px] border-2 border-night px-2 text-[17px] font-bold ${
                  i === index ? 'bg-night text-white' : 'hover:bg-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section aria-live="polite" aria-labelledby="job-answer">
        <div className={`${wrap} flex flex-col gap-9 pb-[clamp(56px,7vw,104px)] pt-[clamp(40px,5vw,72px)]`}>
          <h2 id="job-answer" className={`${bandTitle} max-w-[22em]`}>
            {job.answer}
          </h2>
          <div>
            <ul>{job.tools.map((tool) => <ToolRow key={tool.name} tool={tool} />)}</ul>
            {/* 일을 바꾸면 다시 접힌 채로 시작합니다. */}
            <details key={job.id} className="group border-y-2 border-night">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 text-[21px] font-extrabold hover:text-magenta-deep [&::-webkit-details-marker]:hidden">
                {job.label} 도구 {job.more.length}개 더 보기
                <FoldMark />
              </summary>
              <ul>{job.more.map((tool) => <ToolRow key={tool.name} tool={tool} />)}</ul>
            </details>
          </div>
          {job.id === 'web3d' && (
            <Link to="/ai-guide/skills" className={`${textLink} self-start`}>
              Three.js와 Blender를 AI에게 잘 시키는 Skill 10개 보기
            </Link>
          )}
          <p className="text-[15px] leading-[1.6] text-[#565B69]">
            {CHECKED}에 확인한 내용입니다. 요금은 자주 바뀌어 적지 않았습니다. 공식 사이트에서 확인하세요.
          </p>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className={`${wrap} flex flex-col gap-10 py-[clamp(64px,8vw,120px)]`}>
          <h2 className={bandTitle}>이 사이트는 이렇게 만들었습니다</h2>
          <dl className="grid gap-x-14 md:grid-cols-2">
            {BUILT_WITH.map((item) => (
              <div key={item.part} className="grid grid-cols-[104px_1fr] gap-x-5 border-t border-white/40 py-6">
                <dt className="leading-[1.8] text-[#D5D8E2]">{item.part}</dt>
                <dd>
                  <p className="text-[21px] font-extrabold leading-[1.4]">{item.tool}</p>
                  <p className="mt-1 text-[17px] leading-[1.65] text-[#D5D8E2]">{item.how}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-fog">
        <div className={`${wrap} flex flex-col gap-9 py-[clamp(64px,8vw,120px)]`}>
          <div className="flex flex-col gap-3">
            <h2 className={bandTitle}>문을 닫았거나 멈춘 도구</h2>
            <p className={`${body} text-[#444855]`}>추천 글에는 아직 나오지만 새로 시작하지 않는 편이 좋습니다.</p>
          </div>
          <ul>
            {GONE.map((item) => (
              <li key={item.name} className="grid gap-x-10 gap-y-1 border-t-2 border-night py-6 md:grid-cols-[3fr_3fr_5fr_160px] md:items-baseline">
                <h3 className={itemTitle}>
                  <s className="decoration-magenta decoration-[3px]">{item.name}</s>
                </h3>
                <p className="text-[17px] font-bold">{item.when}</p>
                <p className={`${body} text-[#444855]`}>{item.what}</p>
                <button type="button" onClick={() => goTo(item.to)} className={`${textLink} justify-self-start`}>
                  {item.next}
                </button>
              </li>
            ))}
          </ul>
          <Link to="/insights/ai-tools-that-closed" className={`${textLink} self-start`}>
            언제 닫혔고 어디로 옮길지 읽기
          </Link>
        </div>
      </section>
    </main>
  )
}
