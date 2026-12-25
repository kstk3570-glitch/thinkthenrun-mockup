import { Link, useParams } from 'react-router-dom'
import { posts } from '../content/generated'

export default function PostPage() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <main className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">404</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight">글을 찾을 수 없습니다</h1>
        <Link to="/insights" className="mt-6 inline-block rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">
          인사이트로 돌아가기
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-3xl px-5 py-12">
      <Link to="/insights" className="inline-flex items-center gap-1 text-sm font-bold text-muted hover:text-ink">
        ← 인사이트
      </Link>

      <p className="mt-8 text-[11px] font-semibold text-muted">
        {post.tags.join(' · ')} · {post.date}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{post.title}</h1>

      <div className="post-content mt-8" dangerouslySetInnerHTML={{ __html: post.content }} />

      <div className="mt-10 rounded-2xl border border-line bg-white/70 p-4">
        <p className="text-sm font-bold text-ink">다음 기록</p>
        <p className="mt-1 text-sm text-muted">
          콘텐츠 파이프라인이 자리 잡으면 새 글을 같은 방식으로 추가할 수 있습니다.
        </p>
        <Link to="/insights" className="mt-3 inline-block text-sm font-bold text-rose hover:underline">
          인사이트 목록으로 →
        </Link>
      </div>
    </main>
  )
}
