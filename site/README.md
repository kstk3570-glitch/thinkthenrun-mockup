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

- `src/pages/Home.tsx` — 히어로, 카드 레일, 3D 가이드 안내, 인사이트 미리보기, 연락처
- `src/pages/Services.tsx` — 서비스 소개
- `src/pages/Insights.tsx` — 인사이트 목록(콘텐츠 파이프라인 전 임시 카드)
- `public/mannequin.html` — 기존 3D 가이드 모션(Motion.zip) 데모
- 라우팅: `/`, `/services`, `/insights`, 404

## 배포

Cloudflare Pages 기준:
- Build command: `npm run build`
- Build output: `dist`
- Root: `site` (저장소 루트에 두는 경우)

## 다음 단계

1. `mannequin.html`의 3D 가이드를 React 컴포넌트로 이관(또는 현재 링크 유지)
2. Obsidian Markdown → 빌드 파이프라인과 첫 콘텐츠 발행
3. 코인자동매매 페이퍼 트레이딩 서비스는 별도 저장소로 분리
4. Cloudflare Pages 배포 및 `thinkthenrun.com` 연결
