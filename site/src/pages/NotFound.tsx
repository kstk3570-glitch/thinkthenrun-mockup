import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta'

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-5 py-20 text-center">
      <PageMeta
        title="페이지를 찾을 수 없습니다 | ThinkThenRun"
        description="요청한 페이지를 찾을 수 없습니다."
        noindex
      />
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose-700">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">페이지를 찾을 수 없습니다</h1>
      <p className="mt-2 text-muted">주소가 바뀌었거나 삭제된 페이지입니다.</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <Link to="/" className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white">
          홈으로 돌아가기
        </Link>
        <Link to="/services" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
          서비스 보기
        </Link>
        <Link to="/insights" className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
          인사이트 보기
        </Link>
      </div>
    </main>
  )
}
