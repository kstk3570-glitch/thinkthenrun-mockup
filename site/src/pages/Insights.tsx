import { Link } from 'react-router-dom'
import { posts } from '../content/generated'

export default function Insights() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">Insights</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">인사이트</h1>
      <p className="mt-2 max-w-2xl text-muted">
        도구 가이드, 개발 경험, 리뷰, 트렌드, 실전 사례를 모읍니다. 콘텐츠는 Markdown에서 작성하고 빌드 파이프라인으로 발행합니다.
      </p>

      {posts.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-line bg-white/70 p-4 text-sm text-muted">
          아직 발행된 글이 없습니다. `content/posts`에 Markdown을 추가하고 빌드하면 이곳에 나타납니다.
        </p>
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {posts.map((p) => (
            <Link
              key={p.slug}
              to={`/insights/${p.slug}`}
              className="group rounded-2xl border border-line bg-white/70 p-4 transition hover:border-ink/20 hover:bg-white"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-muted">
                <span>{p.tags.join(' · ')}</span>
                <span>{p.date}</span>
              </div>
              <h2 className="mt-1 font-extrabold group-hover:text-rose">{p.title}</h2>
              <p className="mt-1 text-sm text-muted">{p.summary}</p>
              <span className="mt-3 inline-block text-sm font-bold text-ink group-hover:underline">읽기 →</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
