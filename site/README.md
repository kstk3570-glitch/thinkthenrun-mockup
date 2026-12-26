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
- `src/pages/Services.tsx`: 서비스 목록
- `src/pages/Insights.tsx`: 검색/카테고리/태그/페이지네이션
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
- `/insights` 목록, `/insights/:slug` 상세 페이지
- `##`/`###` 제목은 목차/앵커로 자동 생성

## 자동화 (Phase 6)

- 수집: `site/scripts/collect-github.mjs`, `collect-arxiv.mjs`, `collect-rss.mjs`
- AI 요약: `site/scripts/ai-summarize.mjs` (`--dry-run` 지원)
- 초안 생성: `site/scripts/make-draft.mjs` → `content/_drafts/` (검토 후 `content/posts/`로 복사)
- 워크플로: `.github/workflows/automation.yml` (매일 18:00 UTC/수동, 시크릿이 있을 때만 RSS/요약 실행)
- 상세: `site/docs/automation.md`
- 실행 결과(2026-12-26): `RSS_URL` 시크릿 설정 후 워크플로 실행 → GitHub 1개, ArXiv 10편, RSS 10건 수집. AI 요약/초안은 AI 키/URL이 없어 skipped

## 배포 (GitHub Pages)

- `.github/workflows/deploy-pages.yml`: `master` push 시 `site` 빌드 → `gh-pages` 브랜치 배포.
- GitHub Pages source: `gh-pages` / `/`.
- 라이브: https://kstk3570-glitch.github.io/thinkthenrun-mockup/
- 하위 경로 배포를 위해 `base=/thinkthenrun-mockup/`, 라우터 `basename`, `404.html` SPA 폴백을 사용합니다.
- Cloudflare Pages: `https://thinkthenrun.pages.dev/` 배포 완료. SPA fallback(`/insights`, `/services`, unknown) 200, assets/robots/sitemap 200, missing `/assets` 404. 커스텀 도메인 `thinkthenrun.com`은 Pages 프로젝트에 연결됐으나 Cloudflare zone/DNS 미확인으로 기존 사이트가 응답; nameservers/DNS 이동 필요.
- 커스텀 도메인은 Cloudflare zone/DNS 이동 후 연결(현재 대기).
