const posts = [
  { title: 'Binance 봇 개발기', tag: '개발 경험', desc: '테스트넷에서 시작하는 자동매매 설계', date: '준비 중' },
  { title: 'Claude Code 완전 가이드', tag: '도구 가이드', desc: '설치부터 워크플로까지', date: '준비 중' },
  { title: 'AI 에이전트 트렌드', tag: '트렌드', desc: '2025 에이전틱 흐름 정리', date: '준비 중' },
  { title: 'Three.js + R3F 시작 가이드', tag: '튜토리얼', desc: '3D 웹 입문', date: '준비 중' }
]

export default function Insights() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-rose">Insights</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">인사이트</h1>
      <p className="mt-2 max-w-2xl text-muted">
        도구 가이드, 개발 경험, 리뷰, 트렌드, 실전 사례를 모읍니다. 콘텐츠는 Obsidian에서 작성하고 빌드 파이프라인으로 발행합니다.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {posts.map((p) => (
          <div key={p.title} className="rounded-2xl border border-line bg-white/70 p-4">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-muted">
              <span>{p.tag}</span>
              <span>{p.date}</span>
            </div>
            <h2 className="mt-1 font-extrabold">{p.title}</h2>
            <p className="mt-1 text-sm text-muted">{p.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
