import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'
import { DOMAINS, domainFor } from '../lib/domains'

export default function Insights() {
  const [searchParams, setSearchParams] = useSearchParams()

  const orderedPosts = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date)),
    []
  )

  const query = searchParams.get('q') ?? ''

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return orderedPosts
    return orderedPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((item) => item.toLowerCase().includes(q))
    )
  }, [query, orderedPosts])

  const groups = useMemo(
    () =>
      DOMAINS.map((domain) => ({
        ...domain,
        posts: filtered.filter((post) => domainFor(post) === domain.id),
      })).filter((group) => group.posts.length > 0),
    [filtered]
  )

  const clearQuery = () => setSearchParams(new URLSearchParams(), { replace: true })

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="인사이트 | ThinkThenRun"
        description="AI 도구 가이드, 개발 경험, 트렌드, 자동 업데이트, 활용 사례를 콘텐츠/크리에이티브, 개발/엔지니어링, 에이전트/자동화, 데이터/연구, 비즈니스/활용 도메인별로 정리합니다."
        image="/og/insights.png"
        imageAlt="ThinkThenRun 인사이트"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights',
              '인사이트 | ThinkThenRun',
              'AI 도구 가이드, 개발 경험, 트렌드, 자동 업데이트, 활용 사례를 도메인별로 정리합니다.',
              orderedPosts.map(({ slug, title }) => ({ slug, title }))
            ),
            organization,
          ],
        }}
      />

      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">인사이트</h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        AI 도구 가이드부터 개발 경험, 트렌드, 자동 업데이트, 활용 사례까지 {posts.length}개를
        도메인별로 정리했습니다. 콘텐츠는 Markdown에서 작성하고 빌드 파이프라인으로 발행합니다.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/ai-guide" className="font-semibold text-rose-700 underline underline-offset-2">
          AI 가이드 보기
        </Link>
        <span className="text-muted">·</span>
        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-rose-700 underline underline-offset-2"
        >
          RSS 피드
        </a>
        <span className="text-muted">새 탭에서 열립니다.</span>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white/70 p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto]">
          <input
            type="search"
            value={query}
            onChange={(event) => {
              const next = new URLSearchParams(searchParams)
              if (event.target.value) next.set('q', event.target.value)
              else next.delete('q')
              setSearchParams(next, { replace: true })
            }}
            placeholder="제목/요약/태그 검색"
            aria-label="인사이트 검색"
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
          />
          {query && (
            <button
              type="button"
              onClick={clearQuery}
              className="rounded-xl border border-line px-3 py-2 text-sm font-semibold text-muted transition hover:bg-white hover:text-ink"
            >
              검색 지우기
            </button>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>
            {filtered.length}개 글 · {groups.length}개 도메인
          </span>
          {query && <span className="font-semibold text-ink">검색 결과</span>}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-line bg-white/70 p-4 text-sm text-muted"
        >
          <p>검색 결과가 없습니다. 다른 검색어를 입력하거나 검색을 지워 보세요.</p>
          <button
            type="button"
            onClick={clearQuery}
            className="mt-2 rounded-lg border border-line px-2 py-1 font-semibold text-ink hover:bg-white"
          >
            검색 지우기
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-10">
          {groups.map((group) => (
            <section key={group.id} aria-labelledby={`domain-${group.id}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id={`domain-${group.id}`}
                  className="flex items-center gap-2 text-xl font-extrabold"
                >
                  <span aria-hidden>{group.icon}</span>
                  {group.title}
                  <span className="text-sm font-semibold text-muted">({group.posts.length})</span>
                </h2>
              </div>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">{group.desc}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {group.posts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/insights/${post.slug}`}
                    className="group rounded-2xl border border-line bg-white/70 p-4 transition hover:border-ink/20 hover:bg-white"
                  >
                    <img
                      src={post.thumbnail || '/og-default.png'}
                      alt=""
                      width={1200}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className="mb-3 h-32 w-full rounded-xl object-cover"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-muted">
                      <span className="rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-700">
                        {post.category}
                      </span>
                      <span>{post.tags.join(' · ')}</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-2 font-extrabold group-hover:text-rose-700">{post.title}</h3>
                    <p className="mt-1 text-sm text-muted">{post.summary}</p>
                    <p className="mt-2 text-[11px] font-semibold text-muted">
                      {post.readingTime}분 읽기 · 수정 {post.updated}
                    </p>
                    <span className="mt-2 inline-block text-sm font-bold text-ink group-hover:underline">
                      읽기 →
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  )
}