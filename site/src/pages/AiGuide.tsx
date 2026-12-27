import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'
import { TOOL_CATEGORIES, type ToolFormat } from '../lib/toolsTaxonomy'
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

export default function AiGuide() {
  const toolPosts = useMemo(
    () => posts.filter((p) => p.category === 'tools' && p.ai !== false),
    []
  )

  const covered = new Set(TOOL_CATEGORIES.map((c) => c.id))
  const unclassified = toolPosts.filter(
    (p) => !covered.has((p as Post & { subcategory?: string }).subcategory ?? '')
  )

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="Tools | ThinkThenRun"
        description="AI 도구/가이드 16개를 카테고리별로 정리한 Tools 페이지입니다. 비교, 가이드, 튜토리얼 형식으로 도구별 용도와 특징을 확인할 수 있습니다."
        image="/og/tools.png"
        imageAlt="Tools"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/ai-guide',
              'Tools | ThinkThenRun',
              'AI 도구/가이드 16개를 카테고리별로 정리한 Tools 페이지입니다.',
              toolPosts.map(({ slug, title }) => ({ slug, title }))
            ),
            organization,
          ],
        }}
      />

      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Tools</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Tools</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        AI 도구/가이드 {toolPosts.length}개를 카테고리별로 정리했습니다. 비교, 가이드, 튜토리얼 형식으로
        도구별 용도와 특징을 확인하고, 실제 글은 각 링크를 열면 됩니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/insights" className="font-semibold text-rose-700 underline underline-offset-2">
          인사이트 전체로
        </Link>
        <span className="text-muted">·</span>
        <span className="text-muted">도구/가이드 {toolPosts.length}개</span>
        <span className="text-muted">·</span>
        <span className="text-muted">분류체계 1</span>
      </div>

      {unclassified.length > 0 && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          카테고리에 배정되지 않은 도구 가이드: {unclassified.map((p) => p.slug).join(', ')}
        </div>
      )}

      <section className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TOOL_CATEGORIES.filter((c) => c.ai).map((cat) => {
          const list = toolPosts.filter(
            (p) => (p as Post & { subcategory?: string }).subcategory === cat.id
          )
          return (
            <article key={cat.id} className="rounded-2xl border border-line bg-white/70 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span aria-hidden className="text-lg">{cat.icon}</span>
                    <h2 className="text-sm font-extrabold">{cat.title}</h2>
                  </div>
                  <span className="mt-1 inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                    {cat.group}
                  </span>
                </div>
                <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
                  {list.length}
                </span>
              </div>

              {list.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {list.map((post) => (
                    <li key={post.slug}>
                      <Link
                        to={`/insights/${post.slug}`}
                        className="flex items-center gap-2 rounded-xl border border-transparent p-1.5 transition hover:border-line hover:bg-white"
                      >
                        <img
                          src={post.thumbnail || '/og-default.png'}
                          alt={post.title}
                          width={64}
                          height={64}
                          loading="lazy"
                          decoding="async"
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold leading-relaxed text-ink">
                            {post.title}
                          </span>
                          <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-wide text-muted">
                            {formatBadge((post as Post & { format?: string }).format ?? 'guide')}
                          </span>
                        </div>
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
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-white/70 p-5">
        <h2 className="text-sm font-extrabold">가이드 기준</h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
          <li>· 분류체계 1: AI 도구/가이드 — 도구 비교·가이드·튜토리얼.</li>
          <li>· 하나의 도구는 하나의 하위 카테고리에 배정합니다.</li>
          <li>· 가격/추천은 시점·플랜에 따라 달라질 수 있어 각 글의 최신 정보를 확인하세요.</li>
          <li>· AI 활용/인사이트 콘텐츠는 인사이트에서 도메인별로 볼 수 있습니다.</li>
        </ul>
      </section>
    </main>
  )
}