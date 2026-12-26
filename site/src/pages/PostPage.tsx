import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import {
  ORGANIZATION_ID,
  SITE_URL,
  absoluteUrl,
  breadcrumbList,
  organization
} from '../lib/structured-data'

export default function PostPage() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)
  const contentRef = useRef<HTMLDivElement>(null)
  const [shareLabel, setShareLabel] = useState('공유')
  const [progress, setProgress] = useState(0)
  const [zoomImage, setZoomImage] = useState<string | null>(null)

  useEffect(() => {
    if (!post) return
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [post])

  useEffect(() => {
    if (!post) return
    const root = contentRef.current
    if (!root) return
    const imgs = root.querySelectorAll('img')
    const handlers: Array<[HTMLImageElement, () => void]> = []
    imgs.forEach((img) => {
      const handler = () => setZoomImage(img.src)
      img.addEventListener('click', handler)
      img.style.cursor = 'zoom-in'
      handlers.push([img, handler])
    })
    return () => handlers.forEach(([i, h]) => i.removeEventListener('click', h))
  }, [post])

  useEffect(() => {
    if (!zoomImage) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomImage(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoomImage])

  useEffect(() => {
    if (!post) return
    const root = contentRef.current
    if (!root) return

    root.querySelectorAll('pre').forEach((pre) => {
      if (pre.querySelector('.code-copy-button')) return
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'code-copy-button float-right m-1 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-bold text-slate-700'
      button.textContent = '복사'
      button.addEventListener('click', async () => {
        const code = pre.querySelector('code')?.textContent ?? ''
        try {
          await navigator.clipboard.writeText(code)
          button.textContent = '복사됨'
          window.setTimeout(() => {
            button.textContent = '복사'
          }, 1500)
        } catch {
          button.textContent = '실패'
        }
      })
      pre.appendChild(button)
    })
  }, [post])

  if (!post) {
    return (
      <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-5 py-20 text-center">
        <PageMeta
          title="글을 찾을 수 없습니다 | ThinkThenRun"
          description="요청한 글을 찾을 수 없습니다."
          noindex
        />
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">글을 찾을 수 없습니다</h1>
        <Link to="/insights" className="mt-6 inline-block rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">
          인사이트로 돌아가기
        </Link>
      </main>
    )
  }

  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date))
  const index = sorted.findIndex((item) => item.slug === post.slug)
  const previous = sorted[index - 1]
  const next = sorted[index + 1]
  const related =
    posts
      .filter((item) => item.slug !== post.slug && item.tags.some((tag) => post.tags.includes(tag)))
      .slice(0, 2)
  const relatedPosts = related.length > 0 ? related : posts.filter((item) => item.slug !== post.slug).slice(0, 2)
  const postUrl = `${SITE_URL}/insights/${post.slug}`
  const sharePost = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, url: postUrl })
        return
      }
      await navigator.clipboard.writeText(postUrl)
      setShareLabel('링크 복사됨')
      window.setTimeout(() => setShareLabel('공유'), 2000)
    } catch {
      setShareLabel('복사 실패')
      window.setTimeout(() => setShareLabel('공유'), 2000)
    }
  }
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#blog`,
        url: postUrl,
        headline: post.title,
        description: post.summary || post.title,
        image: absoluteUrl(post.thumbnail || '/og-default.png'),
        datePublished: post.date,
        dateModified: post.updated,
        author: { '@type': 'Person', name: 'ThinkThenRun', url: SITE_URL },
        publisher: { '@id': ORGANIZATION_ID },
        mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
        isPartOf: { '@id': `${SITE_URL}/insights#blog` },
        inLanguage: 'ko',
        articleSection: post.category,
        keywords: post.tags
      },
      {
        '@type': 'WebPage',
        '@id': postUrl,
        url: postUrl,
        name: post.title,
        description: post.summary || post.title,
        inLanguage: 'ko',
        isPartOf: { '@id': `${SITE_URL}/insights#blog` },
        publisher: { '@id': ORGANIZATION_ID }
      },
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/insights#blog`,
        name: 'ThinkThenRun 인사이트',
        url: `${SITE_URL}/insights`,
        inLanguage: 'ko'
      },
      organization,
      breadcrumbList([
        { name: '홈', url: `${SITE_URL}/` },
        { name: '인사이트', url: `${SITE_URL}/insights` },
        { name: post.title, url: postUrl }
      ])
    ]
  }

  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-5 py-12">
      <div aria-hidden="true" data-reading-progress="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-line">
        <div className="h-full bg-rose-600 transition-[width] duration-150 ease-out" style={{ width: `${progress}%` }} />
      </div>
      <PageMeta
        title={`${post.title} | ThinkThenRun`}
        description={post.summary || post.title}
        image={post.thumbnail || '/og-default.png'}
        imageAlt={post.title}
        type="article"
        jsonLd={jsonLd}
      />
      <Link to="/insights" className="inline-flex min-h-6 items-center gap-1 text-sm font-bold text-muted hover:text-ink">
        ← 인사이트
      </Link>

      <div className="mt-6 lg:grid lg:grid-cols-[14rem,1fr] lg:gap-10">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">목차</p>
          {post.toc.length > 0 ? (
            <nav aria-label="글 목차" className="mt-2 space-y-1 text-sm">
              {post.toc.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block min-h-6 text-muted transition hover:text-ink ${
                    item.level === 3 ? 'pl-3 text-xs' : ''
                  }`}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          ) : (
            <p className="mt-2 text-sm text-muted">목차가 없습니다.</p>
          )}

          <div className="mt-6 rounded-2xl border border-line bg-white/70 p-3 text-xs text-muted">
            <p>{post.readingTime}분 읽기</p>
            <p className="mt-1">수정 {post.updated}</p>
          </div>
        </aside>

        <div>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-muted">
            <Link
              to={`/insights?category=${encodeURIComponent(post.category)}`}
              className="inline-flex min-h-6 items-center rounded underline underline-offset-2 hover:text-rose-700"
            >
              {post.category}
            </Link>
            <span aria-hidden="true">·</span>
            {post.tags.map((tag, index) => (
              <span key={tag} className="inline-flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">·</span>}
                <Link
                  to={`/insights?tag=${encodeURIComponent(tag)}`}
                  className="rounded underline underline-offset-2 hover:text-rose-700"
                >
                  {tag}
                </Link>
              </span>
            ))}
            <span aria-hidden="true">·</span>
            <span>{post.date}</span>
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={sharePost}
              data-share-button="true"
              className="inline-flex min-h-9 items-center gap-1 rounded-full border border-line bg-white/80 px-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              {shareLabel === '링크 복사됨' ? '✓ 링크 복사됨' : shareLabel === '복사 실패' ? '복사 실패' : '링크 공유'}
            </button>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="X(Twitter)로 공유"
              className="inline-flex min-h-9 items-center rounded-full border border-line bg-white/80 px-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn으로 공유"
              className="inline-flex min-h-9 items-center rounded-full border border-line bg-white/80 px-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              LinkedIn
            </a>
          </div>

          <div
            ref={contentRef}
            className="post-content mt-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {previous && (
              <Link to={`/insights/${previous.slug}`} className="rounded-2xl border border-line bg-white/70 p-4 text-sm text-muted transition hover:bg-white">
                ← 이전 글
                <span className="mt-1 block font-bold text-ink">{previous.title}</span>
              </Link>
            )}
            {next && (
              <Link to={`/insights/${next.slug}`} className="rounded-2xl border border-line bg-white/70 p-4 text-right text-sm text-muted transition hover:bg-white">
                다음 글 →
                <span className="mt-1 block font-bold text-ink">{next.title}</span>
              </Link>
            )}
          </div>

          {relatedPosts.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-extrabold tracking-tight">관련 글</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedPosts.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/insights/${item.slug}`}
                    className="rounded-2xl border border-line bg-white/70 p-4 transition hover:bg-white"
                  >
                    <p className="text-[11px] font-semibold text-muted">
                      {item.category} · {item.readingTime}분
                    </p>
                    <h3 className="mt-1 font-extrabold">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="이미지 확대"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setZoomImage(null)}
          data-zoom-backdrop="true"
        >
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setZoomImage(null)}
            className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-ink"
          >
            닫기
          </button>
          <img
            src={zoomImage}
            alt=""
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}
