# ThinkThenRun Site

Vite + React + TypeScript + Tailwind. 콘텐츠는 Markdown → 생성 타입/HTML → 라우트 렌더링입니다.

## 명령

```bash
npm install
npm run content   # Markdown -> src/content/generated.ts
npm run dev       # 개발 서버
npm run build     # 콘텐츠 생성 + 타입 체크 + 빌드
npm run preview   # 빌드 결과 미리보기
```

## 구조

- `src/pages/Home.tsx`: 히어로/카드 레일/3D 매니퀸/About/Insights 미리보기/연락처 폼
- `src/pages/Services.tsx`: 한줄모임초대 3D 초대장, 코인 실험실 3D 차트
- `src/pages/AiGuide.tsx`: 하려는 일별 도구 추천(`src/lib/tools.ts`)
- `src/pages/Insights.tsx`: `content/insights.json`에 적은 글만 표시
- `src/pages/PostPage.tsx`: 목차/본문/이전·다음/관련 글/코드 복사
- `src/components/Mannequin.tsx`: 3D 가이드
- `src/components/PageMeta.tsx`: 라우트별 제목/OG/JSON-LD/캐노니컬
- `src/content/generated.ts`: 빌드 생성물 (직접 수정 금지)
- `content/posts/*.md`: 콘텐츠 소스
- `content/_templates/post.md`: 새 글 템플릿
- `docs/obsidian-workflow.md`: Obsidian 사용 흐름
- `public/sitemap.xml`, `public/robots.txt`: 빌드 시 생성
- `public/og-default.svg`: 공유 이미지

## 콘텐츠

- `content/posts/*.md`에 글을 추가합니다. 프런트매터: `title`, `date`, `updated`, `category`, `tags`, `summary`, `thumbnail`.
- `npm run content` → `src/content/generated.ts` 생성
- `npm run dev` / `npm run build` 시 자동 실행
- 목록/RSS/사이트맵에 보이려면 `content/insights.json`에도 추가합니다. 없으면 주소로만 열립니다.
- `/insights` 목록, `/insights/:slug` 상세 페이지
- `##`/`###` 제목은 목차/앵커로 자동 생성

## 자동화 (Phase 6)

- 수집: `site/scripts/collect-github.mjs`, `collect-arxiv.mjs`, `collect-rss.mjs`
- AI 요약: `site/scripts/ai-summarize.mjs` (`--dry-run` 지원)
- 초안 생성: `site/scripts/make-draft.mjs` → `content/_drafts/` (검토 후 `content/posts/`로 복사)
- 워크플로: `.github/workflows/automation.yml` (매일 18:00 UTC/수동, 시크릿이 있을 때만 RSS/요약 실행)
- 상세: `site/docs/automation.md`
- 실행 결과(2026-12-26): `RSS_URL` 시크릿 설정 후 워크플로 실행 → GitHub 1개, ArXiv 10편, RSS 10건 수집. AI 요약/초안은 AI 키/URL이 없어 skipped

## 배포/도메인

- GitHub Pages: 레거시 mockup(`https://kstk3570-glitch.github.io/thinkthenrun-mockup/`)용으로 유지.
- Cloudflare Pages: `https://thinkthenrun.pages.dev/` 배포 완료. `www.thinkthenrun.com`(Pages) 공개, SPA fallback(`/insights`, `/services`, unknown) 200, assets/robots/sitemap 200, missing `/assets` 404.
- 서비스: `https://thinkthenrun.com`(apex) → Vercel 서비스 전용. 홈페이지에서 서비스로, 서비스에서 홈페이지로 링크(상호 리디렉션 없음).
- 홈/서비스는 서로 다른 호스트를 사용하므로 상호 리디렉션/루프가 없어야 함. 단순 링크면 CORS/쿠키 추가 설정 없음.
- Pages 프로젝트의 apex 연결(pending)은 실제 서비스(DNS: Vercel)에 영향 없음. 정리하려면 해제 가능.
