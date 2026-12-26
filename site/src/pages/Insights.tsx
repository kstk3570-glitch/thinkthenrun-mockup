import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import { collectionPage, organization, website } from '../lib/structured-data'

const PAGE_SIZE = 6

export default function Insights() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('전체')
  const [tag, setTag] = useState('전체')
  const [page, setPage] = useState(1)

  const categories = useMemo(
    () => ['전체', ...Array.from(new Set(posts.map((post) => post.category)))],
    []
  )
  const allTags = useMemo(
    () => ['전체', ...Array.from(new Set(posts.flatMap((post) => post.tags)))],
    []
  )
  const orderedPosts = useMemo(
    () => [...posts].sort((a, b) => b.date.localeCompare(a.date)),
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts
      .filter((post) => category === '전체' || post.category === category)
      .filter((post) => tag === '전체' || post.tags.includes(tag))
      .filter((post) => {
        if (!q) return true
        return (
          post.title.toLowerCase().includes(q) ||
          post.summary.toLowerCase().includes(q) ||
          post.tags.some((item) => item.toLowerCase().includes(q))
        )
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [query, category, tag])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const hasFilters = query.trim() !== '' || category !== '전체' || tag !== '전체'

  const resetFilters = () => {
    setQuery('')
    setCategory('전체')
    setTag('전체')
    setPage(1)
  }

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 py-12">
      <PageMeta
        title="인사이트 | ThinkThenRun"
        description="AI 도구 가이드, 개발 경험, 리뷰, 트렌드, 실전 사례를 모읍니다."
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            website,
            collectionPage(
              '/insights',
              '인사이트 | ThinkThenRun',
              'AI 도구 가이드, 개발 경험, 리뷰, 트렌드, 실전 사례를 모읍니다.',
              orderedPosts.map(({ slug, title }) => ({ slug, title }))
            ),
            organization
          ]
        }}
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">Insights</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">인사이트</h1>
      <p className="mt-2 max-w-2xl text-muted">
        도구 가이드, 개발 경험, 리뷰, 트렌드, 실전 사례를 모읍니다. 콘텐츠는 Markdown에서 작성하고 빌드 파이프라인으로 발행합니다.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <a
          href="/rss.xml"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-6 items-center font-semibold text-rose-700 underline underline-offset-2"
        >
          RSS 피드
        </a>
        <span className="text-muted">새 탭에서 열립니다.</span>
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-white/70 p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }}
            placeholder="제목/요약/태그 검색"
            aria-label="인사이트 검색"
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-rose-400 focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
          />
          <select
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setPage(1)
            }}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink"
            aria-label="카테고리"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <select
            value={tag}
            onChange={(event) => {
              setTag(event.target.value)
              setPage(1)
            }}
            className="rounded-xl border border-line bg-white px-3 py-2 text-sm text-ink"
            aria-label="태그"
          >
            {allTags.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <div className="flex flex-wrap items-center gap-2">
            <span role="status" aria-live="polite">
              {filtered.length}개 글
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-line px-2 py-1 font-semibold text-ink hover:bg-white"
              >
                필터 초기화
              </button>
            )}
          </div>
          {pageCount > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                className="rounded-lg border border-line px-2 py-1 font-semibold disabled:opacity-40"
              >
                이전
              </button>
              <span>
                {currentPage} / {pageCount}
              </span>
              <button
                type="button"
                disabled={currentPage === pageCount}
                onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                className="rounded-lg border border-line px-2 py-1 font-semibold disabled:opacity-40"
              >
                다음
              </button>
            </div>
          )}
        </div>
      </div>

      {visible.length === 0 ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-line bg-white/70 p-4 text-sm text-muted"
        >
          <p>조건에 맞는 글이 없습니다. 검색어나 필터를 조정해 보세요.</p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 rounded-lg border border-line px-2 py-1 font-semibold text-ink hover:bg-white"
            >
              필터 초기화
            </button>
          )}
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {visible.map((post) => (
            <Link
              key={post.slug}
              to={`/insights/${post.slug}`}
              className="group rounded-2xl border border-line bg-white/70 p-4 transition hover:border-ink/20 hover:bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-muted">
                <span className="rounded-full bg-rose-50 px-2 py-0.5 font-bold text-rose-700">{post.category}</span>
                <span>{post.tags.join(' · ')}</span>
                <span>{post.date}</span>
              </div>
              <h2 className="mt-2 font-extrabold group-hover:text-rose-700">{post.title}</h2>
              <p className="mt-1 text-sm text-muted">{post.summary}</p>
              <p className="mt-2 text-[11px] font-semibold text-muted">
                {post.readingTime}분 읽기 · 수정 {post.updated}
              </p>
              <span className="mt-2 inline-block text-sm font-bold text-ink group-hover:underline">읽기 →</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
