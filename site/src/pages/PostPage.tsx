import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { posts } from '../content/generated'
import PageMeta from '../components/PageMeta'
import PostMotion from '../components/PostMotion'
import { pageMain, textLink, wrap } from '../components/ui'
import { insightPosts } from '../lib/insights'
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

  // 아래에는 목록에 걸린 글 가운데 이 글 다음 것부터 세 개를 보여 줍니다.
  const at = insightPosts.findIndex((item) => item.slug === post.slug)
  const more = [...insightPosts.slice(at + 1), ...insightPosts.slice(0, Math.max(0, at))].slice(0, 3)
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
    <main id="main" tabIndex={-1} className={pageMain}>
      <div aria-hidden="true" data-reading-progress="true" className="fixed inset-x-0 top-0 z-50 h-1">
        <div className="h-full bg-magenta" style={{ width: `${progress}%` }} />
      </div>
      <PageMeta
        title={`${post.title} | ThinkThenRun`}
        description={post.summary || post.title}
        image={post.thumbnail || '/og-default.png'}
        imageAlt={post.title}
        type="article"
        noindex={at < 0}
        jsonLd={jsonLd}
      />
      <header className="bg-fog">
        <div className={`${wrap} flex flex-col items-start gap-5 pb-[clamp(36px,5vw,72px)] pt-6`}>
          <Link to="/insights" className={textLink}>
            인사이트 목록
          </Link>
          <h1 className="max-w-[18em] text-balance text-[clamp(34px,5vw,68px)] font-extrabold leading-[1.18] tracking-[-0.03em]">
            {post.title}
          </h1>
          {post.summary && <p className="max-w-[36em] text-[clamp(18px,1.5vw,21px)] leading-[1.65]">{post.summary}</p>}
          <p className="text-[#565B69]">
            <time dateTime={post.date}>{post.date.split('-').join('.')}</time>, {post.readingTime}분
          </p>
        </div>
      </header>

      <div className={`${wrap} grid gap-x-16 gap-y-8 py-[clamp(36px,5vw,72px)] lg:grid-cols-[1fr_260px]`}>
        {post.toc.length > 1 && (
          <nav aria-label="글 목차" className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
            <p className="font-extrabold">이 글의 순서</p>
            {post.toc
              .filter((item) => item.level === 2)
              .map((item) => (
                <a key={item.id} href={`#${item.id}`} className="block py-1.5 leading-[1.5] text-[#444855] hover:text-magenta-deep">
                  {item.text}
                </a>
              ))}
          </nav>
        )}
        <div className="min-w-0 max-w-[720px]">
          <div key={post.slug} ref={contentRef} className="post-content" dangerouslySetInnerHTML={{ __html: post.content }} />
          <PostMotion key={post.slug} root={contentRef} slug={post.slug} />
          <button
            type="button"
            onClick={sharePost}
            data-share-button="true"
            className="mt-10 min-h-[52px] border-2 border-night px-6 text-[17px] font-bold hover:bg-fog"
          >
            {shareLabel === '공유' ? '이 글 공유하기' : shareLabel}
          </button>
        </div>
      </div>

      <section className={`${wrap} pb-[clamp(56px,7vw,104px)]`}>
        <h2 className="text-[clamp(28px,3.2vw,44px)] font-extrabold tracking-[-0.03em]">이어서 읽기</h2>
        <div className="mt-6 grid gap-x-10 md:grid-cols-3">
          {more.map((item) => (
            <Link key={item.slug} to={`/insights/${item.slug}`} className="border-t-2 border-night py-6 hover:text-magenta-deep">
              <h3 className="text-[22px] font-extrabold leading-[1.4]">{item.title}</h3>
              <p className="mt-2 text-[17px] leading-[1.65] text-[#444855]">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>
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
