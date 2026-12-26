import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'
import {
  INSIGHT_CATEGORIES,
  TAXONOMIES,
  TOOL_CATEGORIES,
  type ToolFormat,
} from '../lib/toolsTaxonomy'
import type { Post } from '../content/generated'

const FORMAT_LABEL: Record<ToolFormat, string> = {
  comparison: '비교',
  guide: '가이드',
  tutorial: '튜토리얼',
}

function formatBadge(format: string) {
  const key = (Object.keys(FORMAT_LABEL) as ToolFormat[]).includes(format as ToolFormat)
    ? (format as ToolFormat)
    : 'guide'
  return FORMAT_LABEL[key]
}

const filterOptions = [
  { value: 'all', label: '전체' },
  { value: '1', label: '필터 1 — AI 도구/가이드' },
  { value: '2', label: '필터 2 — AI 활용/인사이트' },
] as const

type FilterValue = (typeof filterOptions)[number]['value']

export default function ToolsGuide() {
  const [filter, setFilter] = useState<FilterValue>('all')

  const aiPosts = useMemo(
    () => posts.filter((p) => p.ai !== false),
    []
  )

  const taxonomy1Posts = useMemo(
    () => aiPosts.filter((p) => p.category === 'tools'),
    [aiPosts]
  )
  const taxonomy2Posts = useMemo(
    () => aiPosts.filter((p) => p.category !== 'tools'),
    [aiPosts]
  )

  const visible = filter === 'all' ? aiPosts : filter === '1' ? taxonomy1Posts : taxonomy2Posts
  const covered1 = new Set(TOOL_CATEGORIES.map((c) => c.id))
  const covered2 = new Set(INSIGHT_CATEGORIES.map((c) => c.id))
  const unclassified = visible.filter((p) => {
    if (p.category === 'tools') return !covered1.has((p as Post & { subcategory?: string }).subcategory ?? '')
    return !covered2.has(p.category)
  })

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="AI 가이드 (분류체계 1·2) | ThinkThenRun"
        description="AI 가이드를 분류체계 1(AI 도구/가이드)과 분류체계 2(AI 활용/인사이트)로 정리한 통합 페이지입니다. 필터로 각 분류체계를 선택해 볼 수 있습니다."
        image="/og/tools.png"
        imageAlt="AI 가이드 분류체계 1·2"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights/tools',
              'AI 가이드 (분류체계 1·2) | ThinkThenRun',
              'AI 가이드를 분류체계 1(AI 도구/가이드)과 분류체계 2(AI 활용/인사이트)로 정리한 통합 페이지입니다.',
              aiPosts.map(({ slug, title }) => ({ slug, title }))
            ),
            organization
          ]
        }}
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights / AI Guide</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">AI 가이드 (분류체계 1·2)</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        분류체계 1은 AI 도구/가이드(도구 비교·가이드·튜토리얼), 분류체계 2는 AI 활용/인사이트(개발 경험·트렌드·업데이트·활용 사례)입니다.
        필터로 각 분류체계를 선택해 볼 수 있습니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/insights" className="font-semibold text-rose-700 underline underline-offset-2">← 인사이트 전체</Link>
        <span className="text-muted">·</span>
        <span className="text-muted">AI 글 {aiPosts.length}개</span>
        <span className="text-muted">·</span>
        <span className="text-muted">분류체계 1 {taxonomy1Posts.length}개 / 분류체계 2 {taxonomy2Posts.length}개</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="분류체계 필터">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            aria-pressed={filter === option.value}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              filter === option.value
                ? 'border-rose-600 bg-rose-600 text-white'
                : 'border-line bg-white/70 text-muted hover:border-rose-300 hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {unclassified.length > 0 && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          분류체계에 배정되지 않은 AI 글: {unclassified.map((p) => p.slug).join(', ')}
        </div>
      )}

      <section className="mt-8 grid gap-3 sm:grid-cols-2">
        {TAXONOMIES.map((taxonomy) => {
          const count = taxonomy.id === '1' ? taxonomy1Posts.length : taxonomy2Posts.length
          return (
            <button
              key={taxonomy.id}
              type="button"
              onClick={() => setFilter(taxonomy.id as FilterValue)}
              className="rounded-2xl border border-line bg-white/70 p-5 text-left transition hover:border-rose-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl" aria-hidden>{taxonomy.icon}</span>
                <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">{count}개</span>
              </div>
              <h2 className="mt-3 text-sm font-extrabold">분류체계 {taxonomy.no} · {taxonomy.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">{taxonomy.desc}</p>
            </button>
          )
        })}
      </section>

      {filter !== '2' && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <span aria-hidden>🧰</span> 분류체계 1 · AI 도구/가이드
            <span className="text-sm font-semibold text-muted">({taxonomy1Posts.length})</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_CATEGORIES.filter((c) => c.ai).map((cat) => {
              const list = taxonomy1Posts.filter(
                (p) => (p as Post & { subcategory?: string }).subcategory === cat.id
              )
              return (
                <article key={cat.id} className="rounded-2xl border border-line bg-white/70 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-extrabold">
                      <span aria-hidden className="mr-1">{cat.icon}</span>
                      {cat.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
                      {list.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{cat.desc}</p>
                  {list.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {list.map((post) => (
                        <li key={post.slug} className="flex items-start justify-between gap-2">
                          <Link to={`/insights/${post.slug}`} className="text-xs font-semibold text-ink hover:underline">
                            {post.title}
                          </Link>
                          <span className="shrink-0 text-[10px] font-semibold uppercase text-muted">
                            {formatBadge((post as Post & { format?: string }).format ?? 'guide')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-[11px] text-muted">준비 중</p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      )}

      {filter !== '1' && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <span aria-hidden>💡</span> 분류체계 2 · AI 활용/인사이트
            <span className="text-sm font-semibold text-muted">({taxonomy2Posts.length})</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {INSIGHT_CATEGORIES.map((cat) => {
              const list = taxonomy2Posts.filter((p) => p.category === cat.id)
              return (
                <article key={cat.id} className="rounded-2xl border border-line bg-white/70 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-extrabold">
                      <span aria-hidden className="mr-1">{cat.icon}</span>
                      {cat.title}
                    </h3>
                    <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
                      {list.length}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{cat.desc}</p>
                  {list.length > 0 ? (
                    <ul className="mt-3 space-y-1.5">
                      {list.map((post) => (
                        <li key={post.slug}>
                          <Link to={`/insights/${post.slug}`} className="text-xs font-semibold text-ink hover:underline">
                            {post.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-[11px] text-muted">준비 중</p>
                  )}
                </article>
              )
            })}
          </div>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-line bg-white/70 p-5">
        <h2 className="text-sm font-extrabold">분류 기준</h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
          <li>· 분류체계 1: AI 도구/가이드 — 도구 비교·가이드·튜토리얼.</li>
          <li>· 분류체계 2: AI 활용/인사이트 — 개발 경험·트렌드·자동 업데이트·활용 사례.</li>
          <li>· 하나의 글은 하나의 분류체계에만 배정합니다 (중복 방지).</li>
          <li>· 가격/추천은 시점·플랜에 따라 달라질 수 있어 각 글의 최신 정보를 확인하세요.</li>
        </ul>
      </section>
    </main>
  )
}
