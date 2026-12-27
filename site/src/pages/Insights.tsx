import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'
import { DOMAINS, domainFor, type DomainId } from '../lib/domains'
import { TAXONOMIES } from '../lib/toolsTaxonomy'

type DomainFilter = 'all' | DomainId

export default function Insights() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>('all')

  const orderedPosts = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date)),
    []
  )

  const query = searchParams.get('q') ?? ''

  const filtered = useMemo(() => {
    let result = orderedPosts
    const q = query.trim().toLowerCase()
    if (q) {
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.summary.toLowerCase().includes(q) ||
          post.tags.some((item) => item.toLowerCase().includes(q))
      )
    }
    if (selectedDomain !== 'all') {
      result = result.filter((post) => domainFor(post) === selectedDomain)
    }
    return result
  }, [query, orderedPosts, selectedDomain])

  const domainCounts = useMemo(() => {
    const counts: Record<string, number> = { all: orderedPosts.length }
    DOMAINS.forEach((domain) => {
      counts[domain.id] = orderedPosts.filter((post) => domainFor(post) === domain.id).length
    })
    return counts
  }, [orderedPosts])

  const taxonomyGroups = useMemo(() => {
    return TAXONOMIES.map((taxonomy) => {
      const taxonomyPosts = filtered.filter((post) => post.taxonomy === taxonomy.id)
      const domainGroups = DOMAINS.map((domain) => ({
        ...domain,
        posts: taxonomyPosts.filter((post) => domainFor(post) === domain.id),
      })).filter((group) => group.posts.length > 0)
      return {
        ...taxonomy,
        posts: taxonomyPosts,
        domainGroups,
      }
    }).filter((group) => group.posts.length > 0)
  }, [filtered])

  const clearQuery = () => setSearchParams(new URLSearchParams(), { replace: true })

  const renderPostCard = (post: typeof posts[number]) => {
    const domainId = domainFor(post)
    const domain = DOMAINS.find((d) => d.id === domainId)
    return (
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
          <span className="flex items-center gap-1 rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-700">
            <span aria-hidden>{domain?.icon}</span>
            {domain?.title}
          </span>
          <span>{post.date}</span>
        </div>
        <h4 className="mt-2 text-lg font-extrabold leading-snug tracking-tight group-hover:text-rose-700 line-clamp-2">
          {post.title}
        </h4>
        <p className="mt-1 text-sm text-muted">{post.summary}</p>
        <p className="mt-2 text-[11px] font-semibold text-muted">
          {post.readingTime}분 읽기 · 수정 {post.updated}
        </p>
        <span className="mt-2 inline-block text-sm font-bold text-ink group-hover:underline">
          읽기 →
        </span>
      </Link>
    )
  }

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="인사이트 | ThinkThenRun"
        description="AI 도구 가이드, 개발 경험, 트렌드, 자동 업데이트, 활용 사례를 분류체계와 도메인별로 정리합니다."
        image="/og/insights.png"
        imageAlt="ThinkThenRun 인사이트"
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights',
              '인사이트 | ThinkThenRun',
              'AI 도구 가이드, 개발 경험, 트렌드, 자동 업데이트, 활용 사례를 분류체계와 도메인별로 정리합니다.',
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
        분류체계와 도메인별로 정리했습니다. 목록을 클릭하면 해당 분류의 카드만 표시됩니다.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <Link to="/ai-guide" className="font-semibold text-rose-700 underline underline-offset-2">
          Tools 보기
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

        <div className="mt-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="인사이트 도메인 필터">
            <button
              type="button"
              onClick={() => setSelectedDomain('all')}
              aria-pressed={selectedDomain === 'all'}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                selectedDomain === 'all'
                  ? 'border-rose-400 bg-rose-50 text-rose-700'
                  : 'border-line bg-white/80 text-muted hover:bg-white hover:text-ink'
              }`}
            >
              전체 ({domainCounts.all})
            </button>
            {DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedDomain(domain.id)}
                aria-pressed={selectedDomain === domain.id}
                className={`rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                  selectedDomain === domain.id
                    ? 'border-rose-400 bg-rose-50 text-rose-700'
                    : 'border-line bg-white/80 text-muted hover:bg-white hover:text-ink'
                }`}
              >
                {domain.title} ({domainCounts[domain.id]})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span>
            {filtered.length}개 글
            {selectedDomain !== 'all' && (
              <span> · {DOMAINS.find((d) => d.id === selectedDomain)?.title}</span>
            )}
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
      ) : selectedDomain === 'all' ? (
        <div className="mt-6 space-y-12">
          {taxonomyGroups.map((taxonomy) => (
            <section key={taxonomy.id} aria-labelledby={`taxonomy-${taxonomy.id}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id={`taxonomy-${taxonomy.id}`}
                  className="flex items-center gap-2 text-2xl font-extrabold"
                >
                  <span aria-hidden>{taxonomy.icon}</span>
                  {taxonomy.title}
                  <span className="text-base font-semibold text-muted">({taxonomy.posts.length})</span>
                </h2>
              </div>
              <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">{taxonomy.desc}</p>

              {taxonomy.domainGroups.length > 0 ? (
                <div className="mt-6 space-y-8">
                  {taxonomy.domainGroups.map((domain) => (
                    <div key={domain.id}>
                      <h3 className="flex items-center gap-2 text-lg font-extrabold">
                        <span aria-hidden>{domain.icon}</span>
                        {domain.title}
                        <span className="text-sm font-semibold text-muted">({domain.posts.length})</span>
                      </h3>
                      <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">{domain.desc}</p>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {domain.posts.map(renderPostCard)}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-muted">이 분류체계에 글이 없습니다.</p>
              )}
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-6">
          <h2 className="text-2xl font-extrabold">
            {DOMAINS.find((d) => d.id === selectedDomain)?.title}
          </h2>
          <p className="mt-1 max-w-3xl text-xs leading-relaxed text-muted">
            선택한 도메인의 카드만 표시됩니다.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map(renderPostCard)}
          </div>
        </div>
      )}
    </main>
  )
}