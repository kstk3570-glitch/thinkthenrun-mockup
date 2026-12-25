# ThinkThenRun Site

Vite + React + TypeScript + Tailwind CSS 기반 홈페이지 스캐폴드.

## 개발

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
npm run preview
```

## 구조

- `src/pages/Home.tsx` — 히어로, 카드 레일, 3D 가이드 컴포넌트, 인사이트 미리보기, 연락처
- `src/pages/Services.tsx` — 서비스 소개
- `src/pages/Insights.tsx` — 인사이트 목록(`src/content/generated.ts` 사용)
- `src/pages/PostPage.tsx` — 글 상세
- `content/posts/*.md` — 글 원문/프런트매터
- `scripts/build-content.mjs` — Markdown → `src/content/generated.ts` 생성
- `src/content/generated.ts` — 빌드 시 자동 생성
- `src/components/Mannequin.tsx` — 3D 가이드 React 컴포넌트 (4단계, 카메라/테마/속도/재생/자동 순환, 카드→3D 단계 동기화, `prefers-reduced-motion` 초기값)
- `src/three.d.ts` — three 0.128 타입 선언
- `public/mannequin.html` — 기존 3D 가이드 모션(Motion.zip) 단독 데모/폴백
- 라우팅: `/`, `/services`, `/insights`, 404

## 콘텐츠

- `content/posts/*.md`에 글을 추가합니다. 프런트매터: `title`, `date`, `tags`, `summary`.
- `npm run content` → `src/content/generated.ts` 생성
- `npm run dev` / `npm run build` 시 자동 실행
- `/insights` 목록, `/insights/:slug` 상세 페이지

## 배포

Cloudflare Pages 기준:
- Build command: `npm run build`
- Build output: `dist`
- Root: `site` (저장소 루트에 두는 경우)

## 다음 단계

1. ✅ 3D 가이드를 `Mannequin.tsx`로 이관하고 카드→3D 동기화/모션 줄이기를 적용. 3D 번들이 약 708KB(gzip 194KB)라 향후 `React.lazy`/코드 스플리팅 검토
2. ✅ Markdown 콘텐츠 파이프라인 + 첫 3편 초안 발행(`2445175`)
3. 코인자동매매 페이퍼 트레이딩 서비스는 별도 저장소로 분리
4. Cloudflare Pages 배포 및 `thinkthenrun.com` 연결
