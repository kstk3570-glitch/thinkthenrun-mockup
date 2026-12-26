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

export default function ToolsGuide() {
  const aiPosts = posts.filter((p) => p.category === 'tools' && p.ai !== false)
  const devPosts = posts.filter((p) => p.category === 'tools' && p.ai === false)
  const covered = new Set(TOOL_CATEGORIES.map((c) => c.id))
  const unclassified = aiPosts.filter((p) => !covered.has((p as Post & { subcategory?: string }).subcategory ?? ''))

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="AI 도구 가이드 (13개 카테고리) | ThinkThenRun"
        description="AI 도구 가이드를 13개 카테고리로 정리한 통합 페이지. 콘텐츠 제작, 개발, 디자인/그래픽, 자동화/생산성별 도구 비교와 가격/추천 정보를 제공합니다."
        image="/og/tools.png"
        imageAlt="AI 도구 가이드 13개 카테고리"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights/tools',
              'AI 도구 가이드 (13개 카테고리) | ThinkThenRun',
              'AI 도구 가이드를 13개 카테고리로 정리한 통합 페이지입니다.',
              aiPosts.map(({ slug, title }) => ({ slug, title }))
            ),
            organization
          ]
        }}
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights / Tools</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">AI 도구 가이드 (13개 카테고리)</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        콘텐츠 제작 · 개발 · 디자인 &amp; 그래픽 · 자동화 &amp; 생산성 4개 대분류, 13개 하위 카테고리로 정리했습니다.
        각 글은 하나의 하위 카테고리에만 배정되어 중복 없이 조회됩니다.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/insights" className="font-semibold text-rose-700 underline underline-offset-2">← 인사이트 전체</Link>
        <span className="text-muted">·</span>
        <span className="text-muted">AI 도구 글 {aiPosts.length}개</span>
        <span className="text-muted">·</span>
        <span className="text-muted">비AI 개발 튜토리얼 {devPosts.length}개</span>
      </div>

      {unclassified.length > 0 && (
        <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
          하위 카테고리가 지정되지 않은 AI 글: {unclassified.map((p) => p.slug).join(', ')}
        </div>
      )}

      {(['콘텐츠 제작', '개발', '디자인 & 그래픽', '자동화 & 생산성'] as const).map((groupName) => {
        const cats = TOOL_CATEGORIES.filter((c) => c.group === groupName && c.ai)
        if (cats.length === 0) return null
        return (
          <section key={groupName} className="mt-10">
            <h2 className="flex items-center gap-2 text-xl font-extrabold">
              <span aria-hidden>{groupName === '콘텐츠 제작' ? '📝' : groupName === '개발' ? '💻' : groupName === '디자인 & 그래픽' ? '🎨' : '⚙️'}</span>
              {groupName}
              <span className="text-sm font-semibold text-muted">({cats.length})</span>
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cats.map((cat) => {
                const list = aiPosts.filter((p) => (p as Post & { subcategory?: string }).subcategory === cat.id)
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
        )
      })}

      {devPosts.length > 0 && (
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-extrabold">
            <span aria-hidden>🛠️</span> 개발 튜토리얼 (비AI)
            <span className="text-sm font-semibold text-muted">({devPosts.length})</span>
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            AI 도구가 아닌 개발/툴 튜토리얼입니다. AI 도구 가이드와 혼동하지 않도록 분리했습니다.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {devPosts.map((post) => (
              <article key={post.slug} className="rounded-2xl border border-line bg-white/70 p-5">
                <h3 className="text-sm font-extrabold">{post.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{post.summary}</p>
                <p className="mt-3">
                  <Link to={`/insights/${post.slug}`} className="text-xs font-semibold text-ink hover:underline">
                    읽기 <span aria-hidden>→</span>
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="mt-10 rounded-2xl border border-line bg-white/70 p-5">
        <h2 className="text-sm font-extrabold">분류 기준</h2>
        <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted">
          <li>· 하나의 글은 하나의 하위 카테고리에만 배정합니다 (중복 방지).</li>
          <li>· 형식: 비교(도구 간 비교) / 가이드(설치·사용법) / 튜토리얼(단계별 실습).</li>
          <li>· AI 도구와 비AI 개발 튜토리얼은 ai 플래그로 구분하며, 후자는 별도 섹션에 표시합니다.</li>
          <li>· 가격/추천은 시점·플랜에 따라 달라질 수 있어 각 글의 최신 정보를 확인하세요.</li>
        </ul>
      </section>
    </main>
  )
}
