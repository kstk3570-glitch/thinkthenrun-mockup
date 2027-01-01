# 1. 지금까지 한 것 (Handoff: Done)

- 2027-01-01: 서비스·Tools·인사이트 페이지를 3D 모션 중심으로 교체. 기존 글 67개는 `site/content/insights.json` 목록에서 제외(파일과 주소는 유지), RSS/사이트맵도 같은 목록 사용.
- 마지막 갱신: 2026-12-27 08:15 KST
- 프로젝트: ThinkThenRun 개인 홈페이지 + 한줄모임초대 서비스(운영) / 코인 자동매매 개발 예정
- 저장소: `/mnt/e/10001_Homepage` (Windows: `E:\10001_Homepage`), branch `master`
- 원격: `kstk3570-glitch/thinkthenrun-mockup`
- Obsidian 스펙: `/mnt/e/home vault/200_PROJECT/Homepage/homepage-spec.md`
- 사이트 README: `/mnt/e/10001_Homepage/site/README.md`
- 이 파일은 인수인계용입니다. 작업 종료 시 `01_done.md`와 `02_next_steps.md`를 함께 갱신하세요.

## 1. 현재 구조/도메인
- 홈페이지: `https://www.thinkthenrun.com` → Cloudflare Pages (`thinkthenrun` 프로젝트), 활성.
- 서비스: `https://thinkthenrun.com` (apex) → Vercel, 서비스 전용. apex만 동작.
- 홈페이지 내부 `/services`는 React Router 내부 링크 유지.
- 홈 히어로에 `서비스 보기`(내부 `/services`)와 `실제 서비스 열기`(외부 apex, 새 탭/`rel=noreferrer`)를 추가함. 외부 링크는 apex 하나뿐.
- `www` → `thinkthenrun.pages.dev` CNAME, Cloudflare 프록시, HTTPS 200.
- apex와 `www` 모두 200, 상호 `Location` 리디렉션 없음(검증 시점).
- Cloudflare Pages 프로젝트의 apex 커스텀 도메인은 `pending` (`CNAME record not set`)이지만 실제 apex는 Vercel이므로 서비스에는 영향 없음. 필요 시 해제/무시.
- Pages URL `https://thinkthenrun.pages.dev/`도 동작. SPA fallback(`/insights`, `/services`, unknown) 200, 자산/robots/sitemap 200, 누락 `/assets` 404.

## 2. 완료된 작업
- Cloudflare Pages 프로젝트 생성/배포: `https://thinkthenrun.pages.dev/`; 워크플로 `.github/workflows/deploy-cloudflare.yml`.
- SPA fallback: 루트 `404.html` 제거, `dist/assets/404.html` 생성. 커밋 `9b0b756` 등. 이전 커밋 `00f05ae`, `293fc88`, `586605c`.
- `www.thinkthenrun.com` CNAME 추가/검증: Cloudflare Pages 도메인 `active`, 검증/HTTP 검증 `active`.
- README/스펙에 현재 도메인 구조 기록: README 커밋 `586605c`; 스펙 `1.2 URL`, 사이트맵, Phase 8 행 갱신.
- 홈페이지 히어로에 실제 서비스(apex) 외부 링크 추가: `site/src/pages/Home.tsx`; 커밋 `7cf9ccf`; 워크플로 `51885071548` 성공.
  - 내부 `서비스 보기` → `/services` 유지.
  - 외부 `한줄모임 서비스 열기` → `https://thinkthenrun.com`, `target="_blank"`, `rel="noreferrer"`.
  - 빌드 성공. 배포된 홈 JS에 라벨/href 포함 확인. 홈 200, apex 200.
- `/services` 페이지 코인 카드에 실제 서비스 외부 링크 추가: `site/src/pages/Services.tsx`; 커밋 `aa44531`; 워크플로 `51886689102` 성공. `/services` 200, `운영 중`/링크/href 확인.
- 사용자 확인 반영: apex는 한줄모임초대 서비스, 코인 자동매매는 미개발. `/services` 카드를 한줄모임초대(운영/외부 링크)와 코인 자동매매(개발 예정/링크 없음)로 정정하고 홈/카드레일 문구도 수정. 커밋 `0920eaf`, 워크플로 `51887523955` 성공. `/services` 200, `한줄모임초대`/`개발 전`/링크 확인, 홈 문구/링크 확인.
- 한줄모임초대 상세(E2EE, AI 원클릭/감성/정성 초대, 초대·카드 모아보기)를 `/services`/홈에 반영. 커밋 `db51470`, 워크플로 `51888252104` 성공. `/services` 200과 상세/개발 전/링크, 홈 링크 확인.
- `/services`에 `WebSite` + `한줄모임초대` `Service` JSON-LD(`@graph`) 추가. 커밋 `b30087b`, 워크플로 `51891770118` 성공. `/services` JSON-LD 렌더링 확인.
- 접근성/대비 수정: Mannequin 캔버스 div에 `role="img"` 추가, CardRail 비활성 카드 `opacity-60` 제거, 로즈 텍스트 라벨을 `text-rose-700`으로 변경. 커밋 `352460f`, 워크플로 `51892511649` 성공. axe-core 4.10.2 검증: `/`, `/services`, `/insights` 0 violations.
- 랜드마크 접근성: Layout 데스크톱/모바일 메뉴 nav와 PostPage 목차 nav에 `aria-label` 추가. 커밋 `97a491f`, 워크플로 `51893961022` 성공. `/insights/ai-agent-trends` 및 404 포함 axe 0 violations.
- 3D 가이드 스탠드얼론(`/mannequin.html`)의 캔버스에 `role="img"` 추가, 본문을 `<main aria-label="3D 여자 얼굴과 손 가이드">`로 감싸 랜드마크/지역 문제 수정. 커밋 `6f7ba44`, 워크플로 `51894302806` 성공. `/mannequin.html` axe 0 violations.
- 모바일 390x844 점검: `/`, `/services`, `/insights`, `/insights/ai-agent-trends`, `/mannequin.html` 모두 가로 오버플로 0, h1 1, alt 없는 이미지 0. WebGL 컨텍스트 오류는 헤드리스 환경 한정이며 사이트 오류 아님.
- 3D 실패 대비: `MannequinErrorBoundary` 추가, 3D 캔버스 실패 시 동일 높이의 폴백/안내/링크 표시. 3D 폴백 높이 고정 커밋 `012b6b8`, 경계/폴백 커밋 `7eb1ce5`, 워크플로 `51896301448` 성공. 헤드리스 WebGL 환경에서는 전체 오류 대신 폴백이 뜨고 모바일 CLS 0.
- `site/public/sitemap.xml`의 `lastmod` 2026-12-26 변경 커밋: `802e71b` (빌드 생성물).
- 빌드 경고: three.js 청크 >500KB. 실패 아님(성능 개선 여지).
- three.js named import 트리셰이킹 시도는 0.128의 타입/내보내기 문제로 빌드 실패하여 `import * as THREE`로 롤백. 배포/기존 빌드에는 영향 없음.
- CardRail 하단 점 내비게이션의 터치 타깃을 32×32px로 확대(시각 점은 8/28px 유지). 모바일 390×844에서 4개 점 모두 32×32, 3번 카드 클릭 정상. 커밋 `165cc5d`, 워크플로 `51898000930` 성공.
- 터치 타깃 감사: `/`, `/services`, `/mannequin` 390×844에서 24px 미만 클릭 요소 0. 푸터/Insights 링크 `min-h-6`, 3D 테마 도트 32×32로 확대. 커밋 `34415b2`, 워크플로 `51898969483` 성공.
- PostPage 뒤로가기/목차 링크 `min-h-6` 확대. 390×844 터치 타깃 감사: `/`, `/services`, `/insights/ai-agent-trends`, 404, `/mannequin` 모두 24px 미만 클릭 요소 0. 커밋 `0b34358`, 워크플로 `51899246739` 성공.
- `/mannequin.html` WebGL 미지원 폴백 추가: 안내문 + 홈 링크, 캔버스/헤더/도킹 컨트롤 숨김. 헤드리스 390×844에서 폴백 표시·콘솔 오류 0·컨트롤 숨김 확인. 커밋 `e5040d0`, 워크플로 `51899716722` 성공.
- 홈 3D 섹션을 IntersectionObserver(`rootMargin: 300px`)로 지연 로드: 초기 요청에 Mannequin/three 없음, 스크롤 후 로드. 플레이스홀더/실제 높이 동일 유지, CLS 0. 헤드리스 WebGL 실패는 오류 경계/홈 폴백으로 처리(콘솔 오류는 환경 한계). 커밋 `94f629b`, 워크플로 `51904179693` 성공.
- `Mannequin`에 WebGL 사전 검사 추가: 미지원이면 렌더러 생성 전에 폴백 표시. 헤드리스(no WebGL)에서 콘솔 오류 0·폴백 표시, 모바일은 스크롤 후 로드/플레이스홀더 유지, 데스크톱은 초기 레이아웃상 조기 로드되나 오류 없음. 커밋 `af0a669`, 워크플로 `51904517268` 성공.
- ContactForm 입력/텍스트영역 `w-full` 추가로 390/320 홈 가로 스크롤 제거: 390/320 기준 `/`, `/services`, `/insights`, 글, 404, `/mannequin` 모두 `scrollWidth == innerWidth`. 카드/장식 요소는 스크롤/오버플로 컨테이너 내부 클리핑으로 페이지 오버플로 아님. 커밋 `f5b68ba`, 워크플로 `51905016392` 성공.
- ContactForm 필드/오류를 `id` + `aria-describedby`/`aria-errormessage`/`role="alert"`로 연결. 빈 제출 테스트: 3개 필드 `aria-invalid=true`, 설명/오류 ID 일치, 메시지 표시, 콘솔 오류 0, 가로 스크롤 없음. 커밋 `9d61044`, 워크플로 `51905337361` 성공.
- ContactForm 입력 3개와 Insights 검색창에 `focus-visible:ring-2/rose-400/offset-2` 추가. 키보드 포커스용 링 클래스 적용 확인(프로그램matic 포커스는 브라우저 기본 블루 링 표시). 커밋 `7eaf1d6`, 워크플로 `51905582638` 성공.
- 전역 스킵 링크(`#main`)와 모든 `<main>`에 `id="main" tabIndex={-1}` 추가. 홈/서비스에서 Tab → 스킵 링크 → Enter 시 main으로 포커스 이동, 각 페이지 main 1개, 콘솔 오류 0. 커밋 `e8647d0`, 워크플로 `51905854093` 성공.
- 모바일 메뉴에 Escape 닫기/토글 버튼 포커스 복귀 추가. 390px에서 열기(`aria-expanded=true`, 링크 4개) 후 Escape 시 닫기·포커스 복귀, 콘솔 오류 0. 커밋 `9c5e003`, 워크플로 `51906089002` 성공.
- 주요/모바일 내비게이션 현재 경로에 `aria-current="page"` 적용. `/`, `/services`, `/insights`, 글, 404에서 데스크톱/모바일 모두 해당 링크만 page, 404는 없음, 콘솔 오류 0. 커밋 `42b671f`, 워크플로 `51906486570` 성공.
- axe WCAG 2.0/2.1 A/AA 감사: `/`, `/services`, `/insights`, 글, 404, `/mannequin.html` 모두 violations 0. 홈은 gradient 배경 때문에 color-contrast 14개, 3D 폴백은 3개가 incomplete(위반 아님; 그래디언트로 배경색 미판별). 커밋/배포 코드 변경 없음, 검증만. 문서 커밋 `112fb9c` 이후 갱신.
- `/mannequin.html`에 `prefers-reduced-motion` 반영: 미지원 시 자동 재생/자동 순환 대신 정지 상태로 시작(버튼 `재생`, 자동 순환 비활성). 헤드리스 390×844에서 상태값 확인(WebGL 미지원이라 폴백 표시, 컨트롤 숨김). 커밋 `b5b4801`, 워크플로 `51907819006` 성공.
- OG 이미지를 1200×630 PNG로 생성하고 `og-default.png` 기본 사용; PageMeta에 `og:site_name/locale/image width/height/alt`, Twitter image/alt 추가. 글 페이지 폴백도 PNG로 변경. `/`, 글에서 OG/Twitter 이미지 `image/png` 200과 1200×630/alt 확인. 커밋 `4396bc0`, `4a16e57`, 워크플로 `51908131965`, `51908332740` 성공.
- `<noscript>` 폴백 추가: 홈은 “JavaScript가 필요합니다” 안내, `/mannequin.html`은 동일 안내 + JS 없을 때 캔버스/헤더/도킹 컨트롤 숨김. JS 비활성 390×844에서 두 페이지 안내만 표시 확인. 커밋 `a18f73d`, `685781f`, 워크플로 `51909224775`, `51909386568` 성공.
- ContactForm 전송 완료 메시지에 `role="status"`/`aria-live="polite"` 추가. 유효 입력 제출 테스트: 상태 메시지 표시, 콘솔 오류 0. 커밋 `b978d31`, 워크플로 `51909978283` 성공.
- 전역 `prefers-reduced-motion` 규칙 추가: 애니메이션/전환/스크롤을 0.01ms로 축소. 헤드리스 390×844에서 reduce 모드 버튼/카드 전환 0.01s, no-preference 0.15s 및 html `scroll-behavior:auto` 확인. 커밋 `1dddde2`, 워크플로 `51910388457` 성공.
- 404 페이지에 홈/서비스/인사이트 링크 3개 추가. 390×844에서 링크 3개와 axe violations 0 확인. 커밋 `e4f522d`, 워크플로 `51910655861` 성공.
- sitemap 생성기(`build-content.mjs`)에 `/mannequin.html` 추가. 빌드 후 `dist/sitemap.xml`과 배포된 `/sitemap.xml`(200, application/xml)에 7개 URL 포함 확인. 초기 수동 public 수정은 생성 스크립트가 덮어써서 생성기 쪽으로 고침. 커밋 `432ba6c`, 워크플로 `51911127505` 성공.
- SVG 파비콘 추가: 홈/3D 페이지 `<link rel="icon">` 연결. 두 페이지 `/favicon.svg` 200 `image/svg+xml`, 4xx 응답 0 확인. 커밋 `94b5cab`, `d51a314`, 워크플로 `51911396111`, `51911563487` 성공.
- `/services`의 `한줄모임 서비스 열기` → `https://thinkthenrun.com/` 이동 확인(새 탭, 200, 제목 “모임초대”). 단, apex 홈의 `🏠 홈`은 `/`(apex)뿐이고 `www.thinkthenrun.com` 복귀 링크는 없음. 서비스 코드/저장소 접근 권한이 없어 수정은 보류(승인 필요). 커밋/배포 코드 변경 없음, 검증만.
- 기본 보안 응답 헤더 추가(`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy` 카메라/마이크/위치 차단). `/`, `/mannequin.html`, `/services`, 404에서 4개 헤더 확인. 커밋 `67062d5`, 워크플로 `51912212883` 성공.
- WslRun 서비스: `SiteTabs`에 `🌐 홈페이지` 외부 탭 추가(`https://www.thinkthenrun.com`, 새 탭/`noreferrer`, `aria-label`). 비활성 탭 대비를 `neutral-600/300`으로 조정. 390/1280에서 5개 탭, 탭 높이 44px, 오버플로 0; `/create`에서 새 탭으로 www 이동 확인. 커밋 `df2a7f8`, 원격 master `df2a7f8` 반영/프로덕션 검증. Obsidian `30_Projects/WslRun/` 경로 확인 후 `Decision.md`/`Test_Logs.md`/skills `Decision.md`에 기록.
- 인사이트 RSS 피드: `site/scripts/build-content.mjs`가 `public/rss.xml`(3개 글, 최신순) 생성, `index.html`에 `<link rel="alternate">`, `/insights`에 RSS 링크 추가. 커밋 `e50e00c`, 워크플로 `51920009921` 배포 성공. 프로덕션 `/rss.xml` 200 `application/xml`, 3개 항목/링크 200 확인; `/insights` 링크 24px/오버플로 0/axe 0.
- JSON-LD 보강: 공통 `site/src/lib/structured-data.ts`(WebSite/WebPage/Organization/CollectionPage/BreadcrumbList) 추가. 홈 WebSite+WebPage+Organization, `/services` WebPage+Service(한줄모임초대)+CreativeWork(3D), `/insights` CollectionPage+ItemList(최신순), 게시글 BlogPosting+WebPage+Blog+Organization+BreadcrumbList. `PageMeta`는 jsonLd 없으면 스크립트 제거(404/클라이언트 이동 시 stale 제거). 커밋 `a87a563`, 워크플로 `51922057284` 배포 성공. 프로덕션 타입/순서 검증, `/does-not-exist` JSON-LD 0, axe 0(홈/서비스/mannequin은 그래디언트 incomplete 1).
- 3D 가이드 메타데이터: `site/public/mannequin.html`에 description/canonical/OG/Twitter 및 정적 JSON-LD(WebPage+CreativeWork+WebSite+Organization) 삽입. 빌드/프로덕션 `/mannequin.html` 200, 4개 노드/ID 확인, h1 2, 오버플로 0, axe 0(그래디언트 incomplete 1). 커밋 `d507437`, 워크플로 `51922638146` 배포 성공.
- 새 글: `site/content/posts/jsonld-3d-guide.md` 추가(JSON-LD/3D 가이드 정리). `npm run build`가 `src/content/generated.ts` 4개 글, RSS 4항목, sitemap 8개 URL로 갱신. `/insights` 최신순 4개/새 글 position 1, 게시글 BlogPosting+WebPage+Blog+Organization+Breadcrumb, TOC 5개/클릭 이동 확인, 390px 오버플로 0/axe 0(그래디언트 incomplete 1). 프로덕션 `/insights/jsonld-3d-guide` 200, `/rss.xml` 200 4항목, `/sitemap.xml` 200 8URL. 커밋 `4877566`, 워크플로 `51923236976` 배포 성공.
- 인사이트 필터 UX: 검색 입력 `aria-label`, 결과 수 `role=status`+`aria-live=polite`, 필터 초기화 버튼(결과/빈 상태), 빈 상태 `role=status`. 390px에서 4→1→4/0→4, 초기화/빈 상태/오버플로 0/axe 0 확인. 커밋 `2c855e6`, 워크플로 `51924733224` 배포 성공; 프로덕션 동일 동작.
- 인사이트 필터 URL 연동: `q`/`category`/`tag`/`page`를 `useSearchParams`로 읽고 쓰기. 필터 변경 시 page 제거, `page > pageCount`면 page 제거, 페이지 이동은 `?page=N`. 390px 프로덕션에서 `/insights?q=3D`(1개/입력 3D), category+tag 조합, 초기화/빈 상태/초기화, page2 정리, JSON-LD 4항목, axe 0 확인. 로컬은 임시 `PAGE_SIZE=2`로 1/2→2/2→1/2 및 페이지 변경 시 page 제거/초기화 확인. 커밋 `fa3fb58`, 워크플로 `51925279769` 배포 성공.
- 게시글별 OG 이미지: `site/public/og/`에 4개(1200×630 PNG) 추가, 각 Markdown `thumbnail`에 연결. `PageMeta`에 `imageAlt` 추가 후 게시글에서 post.title 전달(alt 중복 제거), `BlogPosting.image`/`og:image`도 개별 이미지 사용. 4개 페이지 200/`image/png`/메타·JSON-LD 이미지 일치, h1/오버플로 0/axe 0; `/insights` URL 동기화와 6개 라우트 axe 0 유지. 커밋 `dbb2fc4`, 워크플로 `51926610196` 배포 성공.
- 게시글 카테고리/태그 링크: `PostPage` 메타데이터의 category/tags를 `/insights?category=`/`?tag=` 링크로 변경(다중 단어 태그 URL 인코딩). 4개 게시물의 링크/클릭 확인(카테고리 1개, 태그 1개, `도구 가이드` 1개), 390px 오버플로 0/axe 0. 커밋 `81e514e`, 워크플로 `51927495851` 배포 성공.
- 주요 라우트 OG: `site/public/og/`에 home/services/insights/mannequin 1200×630 PNG 추가. Home/Services/Insights는 `PageMeta image/imageAlt`, `/mannequin.html`은 OG/Twitter/JSON-LD CreativeWork 이미지를 개별 PNG로 교체. 프로덕션 4개 라우트 200/`image/png`, 메타·JSON-LD 이미지 일치, axe 0(mannequin 그래디언트 incomplete 1). 커밋 `d6eddda`, 워크플로 `51928013829` 배포 성공.
- RSS 전체 본문: `build-content.mjs`에 `xmlns:content`와 `<content:encoded>` 추가. 프로덕션 `/rss.xml` 200, 4항목/4개 content:encoded, 첫 항목 요약 89자/본문 2690자(`<h2>` 포함), XML 파싱 성공. 커밋 `33d239c`, 워크플로 `51928351928` 배포 성공.
- 인사이트 카드 썸네일: 카드 상단에 `post.thumbnail`(OG 이미지, 1200×630) 추가, lazy/decoding/alt=""; 390px에서 4/1개 카드 이미지 natural 1200×630, 오버플로 0/axe 0. 커밋 `777e014`, 워크플로 `51928744307` 배포 성공.
- 새 게시글: `oneline-invite`(2026-12-26, category service, tags 서비스/모임/초대) 추가 및 OG `/og/oneline-invite.png` 생성. 프로덕션 `/insights` 5카드/5이미지, `?category=service` 1개, 새 페이지 200/메타·JSON-LD·OG 이미지/TOC 5/오버플로 0/axe 0, RSS 5항목/5 content, sitemap 9개. 커밋 `c01e410`, 워크플로 `51929293077` 배포 성공.
- 게시글 공유/복사: 제목 아래 `링크 공유` 버튼 추가. `navigator.share` 있으면 공유, 없으면 클립보드 복사; 성공 `✓ 링크 복사됨`/실패 `복사 실패` 후 2초 복귀. 프로덕션 클립보드/버튼/오버플로 0/axe 0. 커밋 `48658a0`, 워크플로 `51929769840` 배포 성공.
- 새 게시글: `web-accessibility`(2026-12-26, category guide, tags 웹/접근성/HTML) 추가 및 OG `/og/web-accessibility.png`. 프로덕션 `/insights` 6카드/6이미지, 새 페이지 200/메타·JSON-LD·OG/TOC 6/공유 버튼/오버플로 0/axe 0, RSS 6항목/6 content, sitemap 10개. 커밋 `4272525`, 워크플로 `51930552833` 배포 성공.
- 새 게시글: `coin-bot-principles`(2026-12-26, category dev, tags 코인/자동매매/보안) 추가 및 OG `/og/coin-bot-principles.png`. 프로덕션 `/insights` 7개 글(1페이지 6카드/2페이지 1카드), 새 페이지 200/메타·JSON-LD·OG/TOC 5/공유/오버플로 0/axe 0, RSS 7항목/7 content, sitemap 11개. 커밋 `c003c3c`, 워크플로 `51931074832` 배포 성공.
- 사이트 로고/피드/스키마: `/logo.png`(512×512 PNG) 추가, Organization JSON-LD `logo`, RSS `<image>`(url/title/link) 연결. 프로덕션 홈 200/axe 0, 로고 200/`image/png`/512×512, RSS 이미지 필드 확인. 커밋 `683f97c`, 워크플로 `51931482755` 배포 성공.
- 읽기 진행 바: 게시글 상단에 고정 1px 진행률 바 추가, 스크롤/리사이즈로 0~100% 갱신. 프로덕션 상단 0%/하단 100%/390px 오버플로 0/axe 0. 커밋 `5e676d7`, 워크플로 `51936227248` 배포 성공. 문서 커밋 `f2137f0`.
- 인사이트 페이지 번호: 1/2 페이지 버튼과 `aria-current`, `?page=2` URL 동기화. 프로덕션 1페이지 6카드/2페이지 1카드, 왕복 이동/오버플로 0/axe 0. 커밋 `0faa71b`, 워크플로 `51936801179` 배포 성공. 문서 커밋 `057bf85`.
- 게시글 이미지 확대: `PostPage` 본문 이미지에 클릭 확대 모달, ESC/배경 클릭 닫기, body overflow hidden, `cursor: zoom-in`. `web-accessibility`에 이미지 추가. 프로덕션 확대/ESC/배경 닫기/오버플로 0/axe 0. 커밋 `a78a549`, 워크플로 `51939365477` 배포 성공.
- SNS 공유 버튼: `PostPage` 하단에 X(Twitter) 및 LinkedIn 공유 버튼 추가. `data-share-button` 컴포넌트 확장, Web Share API 및 클립보드 폴백 포함. 프로덕션 클립보드/버튼/오버플로 0/axe 0. 커밋 `49188a4`, 워크플로 `51958026825` 배포 성공.
- 새 게시글 `hermes-agent-workflow`: Hermes Agent로 개발 워크플로우 자동화하기 (7분 읽기, category dev, tags AI 에이전트/자동화/개발 워크플로우/Hermes). 프로덕션 `/insights` 8카드, 새 페이지 200/메타·JSON-LD/TOC 6/오버플로 0/axe 0, RSS 8항목/8 content, sitemap 12개. 커밋 `2fc3213`, 워크플로 `51960103223` 배포 성공.
- three.js dynamic import 최적화: `Mannequin.tsx`에서 `import * as THREE from 'three'`를 `import('three')` dynamic import로 변경. three.js가 별도 청크로 분리되어 초기 로딩 시 Mannequin 컴포넌트가 필요할 때만 로드. 빌드 결과: three.js 588K, Mannequin 27K, index 282K. 프로덕션 배포 성공. 커밋 `4b4ab6d`, 워크플로 `51961244649` 배포 성공.
- 새 게시글 `vite-bundle-optimization`: Vite 빌드 최적화: 번들 크기 50% 줄이기 (8분 읽기, category dev, tags Vite/빌드 최적화/번들 크기/성능). 프로덕션 `/insights` 9카드, 새 페이지 200/메타·JSON-LD/TOC 8/오버플로 0/axe 0, RSS 9항목/9 content, sitemap 13개. 커밋 `87a281b`, 워크플로 `51994989048` 배포 성공.
- 새 게시글 `react-performance-optimization`: React 성능 최적화: 렌더링 최적화부터 메모이제이션까지 (9분 읽기, category dev, tags React/성능 최적화/메모이제이션/렌더링). 프로덕션 `/insights` 10카드, 새 페이지 200/메타·JSON-LD/TOC 8/오버플로 0/axe 0, RSS 10항목/10 content, sitemap 14개. 커밋 `ebfec17`, 워크플로 `51995434090` 배포 성공.
- 새 게시글 3개 추가 (카테고리 확장): `ai-customer-support-case-study` (use-cases), `ai-model-comparison-2026` (review), `ai-news-automation-system` (updates). 프로덕션 `/insights` 13카드, RSS 13항목, sitemap 17개. 커밋 `95e88f3`, 워크플로 `51996347788` 배포 성공.
- 새 게시글 10개 추가 (전체 카테고리 확장): TypeScript 고급 패턴, Tailwind CSS 팁, AI 이미지 생성 도구 비교, 스타트업 기술 선택 가이드, Git 고급 명령어, Docker 최적화, API 설계 모범 사례, 웹 보안 체크리스트, AI 음성 합성 도구 비교, CI/CD 파이프라인 구축. 프로덕션 `/insights` 23카드, RSS 23항목, sitemap 27개. 커밋 `29b61b2`, 워크플로 `51997805095` 배포 성공.
- 인사이트 분류 체계 재설계 (AI engineering 중심): 12개 비AI 게시글 삭제, 11개 게시글을 6개 AI engineering 카테고리(ai-trends, ai-usecases, ai-reviews, ai-devops, ai-tools, engineering)로 재분류. 프로덕션 `/insights` 11카드, RSS 11항목, sitemap 15개. 커밋 `fb55548`, 워크플로 `51999924607` 배포 성공.
- 구현기술서 5.1~5.6 분류 기준 반영: 카테고리를 기술서 정의(tools, use-cases, dev, review, trends, updates)로 변경. 11개 게시글 재분류 완료. 프로덕션 `/insights` 11카드, RSS 11항목. 커밋 `e4fa8a0`, 워크플로 `52001665285` 배포 성공.
- 구현기술서 5.1 (AI 도구 가이드) 구현: tools 카테고리에 12개 하위 카테고리용 도구 가이드 글 11개 추가(기존 1개 포함). 이미지/음성/모델 비교 글을 review→tools로 이동. 특화 도구 글 추가. 프로덕션 RSS 19항목. 커밋 `b2c844b`, 워크플로 `52003207546` 배포 성공.
- 구현기술서 5.2~5.6 구현: use-cases 10개, dev 5개(신규 5+기존 3), tools 튜토리얼 9개(신규 9+기존 1), trends 8개(신규 7+기존 2+모델비교 이동), updates 7개 신규. 총 58개 게시글. 프로덕션 RSS 58항목. 커밋 `0f34ac4`, 워크플로 `52003860252` 배포 성공.
- 구현기술서 6번 섹션(반응형 그래픽 규칙) 반영: Mannequin.tsx에 6.1 뷰포트 분기(데스크톱 풀 3D/태블릿 경량 렌더/모바일 2D 정적 폴백), 6.2 DPR 캡핑(이미 존재), 6.3 접근성(prefers-reduced-motion 런타임 대응/webglcontextlost/contextrestored 복구 핸들러) 구현. 프로덕션 / 200, /insights/ 200. 커밋 `e411560`, 워크플로 `52004244978` 배포 성공.
- 구현기술서 7번 섹션(콘텐츠 발행 전략) 반영: Obsidian vault `200_PROJECT/Homepage/content-calendar.md` 생성(7.1 주간 스케줄 월/수/금/일 + 발행 체크리스트, 7.2 Phase 로드맵 Phase1~4 현황 표기). GitHub Actions `content-publish.yml` 추가(주간 스케줄 cron 월/수/금/일 03:00 KST + 수동 실행, 수집/요약/초안 생성). 커밋 `a31cc9f`.
- 구현기술서 8번 섹션(Obsidian 폴더 구조) 반영: vault `100_HOME/Insights/` 하위 7개 폴더(01_ai-tools-guide/02_use-cases/03_dev-experience/{drafts,published,ideas}/04_tool-reviews/05_trends-insights/06_auto-updates/_templates) 생성, `_templates/`에 5개 템플릿(dev-experience/tool-guide/use-case/trend-insight/auto-update) 작성, `200_PROJECT/Homepage/tech-stack.md` 생성(3장 기술 스택 상세). 폴더/템플릿/문서 모두 검증 완료.
- 구현기술서 9번 섹션(전체 구현 순서/단계별 로드맵) 반영: vault `200_PROJECT/Homepage/implementation-plan.md` 생성(로드맵 개요 + Phase1~8 체크리스트/완료 기준/우선순위 요약/현재 상태 매핑). 커밋 없음, vault 로컬.
- 구현기술서 10번 섹션(성공 지표) 반영: vault `200_PROJECT/Homepage/success-metrics.md` 생성(10.1 정량 지표/측정 방법/현재 상태, 10.2 정성 지표/수집·활용/추적·보고). 커밋 없음, vault 로컬.
- 구현기술서 11번 섹션(참고 자료) 반영: vault `200_PROJECT/Homepage/references.md` 생성(11.1 디자인 레퍼런스/Awwwards·Dribbble·Three.js Examples, 11.2 기술 문서/R3F·GSAP·FastAPI, 11.3 AI 도구/Claude·Perplexity·Midjourney + 활용/주의). 커밋 없음, vault 로컬.
- 구현기술서 12번 섹션(연락처) 반영: vault `200_PROJECT/Homepage/contact.md` 생성(Email hello@thinkthenrun.com/GitHub github.com/kstk3570-glitch 확인, LinkedIn/Telegram은 미확인으로 플레이스홀더 표기 + 갱신/동기화 안내). 커밋 없음, vault 로컬.
- 구현기술서 13번 섹션(현재 진행 상황/다음 개발) 반영: vault `200_PROJECT/Homepage/current-status.md` 생성(13.1 mockup/실제 사이트 현황, 13.2 스펙 섹션별 구현 상태 표, 13.3 다음 개발 순서, 13.4 참고, 13.5 현재 단계 매핑 2026-12-27 갱신 + 검증/결론). 커밋 없음, vault 로컬.
- 모니터링/분석 설정 구현: `site/src/lib/analytics.ts`(GA4 gtag + Sentry + web-vitals Core Web Vitals, 환경변수 기반 활성화), `src/main.tsx`에서 initMonitoring 호출, `src/vite-env.d.ts`에 VITE_GA_ID/VITE_SENTRY_DSN 타입 추가, `web-vitals` 의존성 추가, `.env.example` 갱신, `.github/workflows/lighthouse-ci.yml` 추가(PR/주간 Lighthouse CI: 성능/접근성/SEO/CLS/LCP/TBT 예산). 빌드/배포 성공(`6b494d9`, 워크플로 `52005574970`). GA/Sentry는 실제 시크릿 설정 시 활성화.
- 모니터링/성능 감사 실행(2번): `lighthouse-ci.yml` 수정(`lighthouseConfig`→`configPath` + `lighthouserc.json` 추가, seo 잘못된 assertion 제거) 후 재실행 완료(`52007040674`). `/insights/` LCP 2739ms 경고(예산 2500ms)만 남고 접근성/성능/SEO 임계 통과.
- 자동화 재실행(3번): `automation.yml`에 `GITHUB_TOKEN` 추가(rate limit 회피) 후 재실행 성공(`52006959808`) — Collect GitHub/ArXiv/RSS 통과, AI 요약/초안은 AI 키 없어 skipped.
- 서비스 AI 도구 가이드 카드 정리(질문 대응): 서비스 카드/인사이트 실제 구현 확인 — tools 카테고리 20개(도구 가이드 10: 텍스트/이미지/비디오/음성/에이전트/디자인/그래픽3D/인프라/생산성/특화 + 튜토리얼 10). 카드 status '작성 예정'→'인사이트 제공', CTA '/insights?category=tools'(내부 Link) 추가, 빌드/배포 성공(`fa22312`, `52008807391`). /insights?category=tools·/services 200.
- 13개 카테고리 통합 페이지 구현: `site/src/pages/ToolsGuide.tsx` 신규(4개 대분류/13개 세부 카테고리 카드 + '기타 도구/튜토리얼' 3개), `App.tsx`에 `/insights/tools` 라우트, Services CTA를 `/insights/tools`로 변경. 빌드/배포 성공(`79f6b00`, `52010280328`). 브라우저 검증: h1 'AI 도구 가이드 (13개 카테고리)', 카드 13개, 13개 카테고리 키워드 전부 존재, 나머지 3개(Claude Code/FastAPI/GSAP)는 '기타'로 표시.
- 분류체계 재설계(중복/모호 해소): `site/src/lib/toolsTaxonomy.ts` 신규(13 AI 카테고리 + 비AI dev-tutorial), `ToolsGuide.tsx`를 데이터 기반으로 재작성(하위 카테고리/형식/ai 플래그 렌더, '기타' 제거). 20개 tools 글에 frontmatter `subcategory`/`format`/`ai` 부여(`build-content.mjs`도 필드 출력). 중복 해소: 그래픽&3D는 3D/그래픽 파이프라인으로 범위 한정(2D 이미지 비교는 image로 일원화), 특화 도구는 트레이딩/생체인식 중심으로 좁히고 3D는 그래픽&3D로 이동(CCXT는 비AI 튜토리얼). 비AI 4개는 `ai:false`로 하단 별도 섹션. 배포(`fdbc9ca`, `52011724109`) 후 브라우저 검증: 카드 17개(AI 13 카테고리 + 비AI 4), 그룹 5개, 미배정 AI 0.
- AI 가이드 전용으로 재설계: 비AI 튜토리얼 4개(Three.js/CCXT/FastAPI/GSAP)를 `category: dev`로 이동(`ed0c4f7`, 배포 `52013221668`). `toolsTaxonomy.ts`에서 dev-tutorial 제거, `ToolsGuide.tsx`에서 비AI 섹션/변수 제거. 브라우저 검증: `/insights/tools` 카드 13개, 그룹 4개(콘텐츠 제작 5/개발 4/디자인 2/자동화 2), 비AI 섹션 미표시. tools=16(전부 AI), dev=12.
- 분류체계 1·2 구조로 재설계: 비AI 글 10개(튜토리얼 4 + 개발/기타 6) 삭제(`6c8a0e2`, 배포 `52014681205`). `toolsTaxonomy.ts`를 분류체계 1(AI 도구/가이드)/2(AI 활용/인사이트)로 재정의하고, `ToolsGuide.tsx`에 필터(전체/필터 1/필터 2)와 분류체계 카드 적용. 도구는 taxonomy 1(16), 비도구 AI 글은 taxonomy 2(32). 브라우저 검증: h1 'AI 가이드 (분류체계 1·2)', AI 글 48개, 16/32, 필터 1에서 16 섹션만, 필터 2에서 32 섹션만 표시.
- SNS 공유 버튼 추가: `/services` 게시글 하단에 X(Twitter) 및 LinkedIn 공유 버튼 추가. `data-share-button` 컴포넌트 확장, Web Share API 및 클립보드 폴백 포함. 프로덕션 클립보드/버튼/오버플로 0/axe 0. 커밋 `c884b48`, 워크플로 `51945857701` 배포 성공.

## 3. 검증/명령
```bash
cd /mnt/e/10001_Homepage
git status --short
git log --oneline -5
cd site && npm run build
cd /mnt/e/10001_Homepage
gh workflow run deploy-cloudflare.yml --ref master
gh run watch <run-id> --exit-status
```
- 배포 확인: `curl -I https://www.thinkthenrun.com/` 및 `https://thinkthenrun.com/`.
- WSL 로컬 리졸버가 때때로 NXDOMAIN을 반환할 수 있음. 이 경우 공개 리졸버/`--resolve` 사용:
  `dig @1.1.1.1 +short www.thinkthenrun.com`
  `curl --resolve www.thinkthenrun.com:443:104.21.41.127 https://www.thinkthenrun.com/`
- 사이트 다운으로 단정하지 말고 DNS 캐시/리졸버 확인.

## 4. 현재 미커밋/주의

- 추적 파일 기준 작업 트리 clean(`git status --short` 기준 미추적 5개만 남음). `site/public/sitemap.xml`/`rss.xml`은 빌드 시 재생성되는 생성물이므로 빌드가 변경을 만들면 커밋 여부만 결정.
- 미추적: `.wrangler/`, `mannequin_3d_motion.html`, `mockups/*`, `motion.zip` — 앱 소스/배포와 무관한 작업 파일일 수 있음. 실수로 커밋하지 말 것.
- Cloudflare 토큰/계정은 GitHub Secrets에만 있고 저장소/이 파일에 기록하지 말 것. 계정 ID `1885a69e1fdf25ef9c6ff5af2f713bbc`, 프로젝트 `thinkthenrun`.
- WSL 경로: `/mnt/e/10001_Homepage`; Windows: `E:\10001_Homepage`.

## 5. 2026-12-27 08:45 KST — AI 가이드 별도 페이지 / 인사이트 도메인 분류

- `/ai-guide` 별도 페이지: 분류체계 1의 도구/가이드 16개, 13개 하위 카테고리. 필터/선택기 없음. `site/src/pages/AiGuide.tsx`.
- `/insights`는 48개 전체를 5개 도메인 그룹으로 표시: 콘텐츠/크리에이티브 13, 개발/엔지니어링 10, 에이전트/자동화 10, 데이터/연구 10, 비즈니스/활용 5. 카테고리/태그 선택기와 페이지네이션 제거, 검색(`q`)만 유지.
- 도메인 매핑: `site/src/lib/domains.ts` (48개 글 전부 명시 매핑). `Insights.tsx`는 도메인 그룹/검색 결과 그룹 렌더링.
- 내비게이션: 소개 / 서비스 / AI 가이드 / 인사이트. `/insights/tools`는 `/ai-guide`로 리디렉트. `site/scripts/build-content.mjs` sitemap에 `/ai-guide` 추가.
- 게시글 메타데이터의 카테고리 링크: `tools` → `/ai-guide`, 그 외 → `/insights`. 태그는 `/insights?q=<tag>` 검색 링크.
- 커밋 `76c66ca`(페이지/라우팅/사이트맵/도메인 매핑), `1b6f0fa`(게시글 링크 갱신). 배포 워크플로 `52025091998`, `52027278463` 성공.
- 프로덕션 검증: `/insights` h1/48개 링크/5개 도메인(13·10·10·10·5)/`selects=0`; `/ai-guide` 16개/`selects=0`; `/insights/tools` → `/ai-guide`; 게시글 페이지 category/tag 링크 갱신. 빌드 성공.
- 문서: `01_done.md`/02_next_steps.md, vault `200_PROJECT/Homepage/insights-taxonomy.md`/`current-status.md` 갱신.

## 6. 2026-12-27 09:36 KST — 인사이트 분류체계별 서브목록

- `/insights`를 분류체계 기준으로 재구성:
  - **분류체계 1 · AI 도구/가이드 (16)**: 5개 도메인 서브목록 (콘텐츠/크리에이티브 8, 개발/엔지니어링 3, 에이전트/자동화 3, 데이터/연구 1, 비즈니스/활용 1)
  - **분류체계 2 · AI 활용/인사이트 (32)**: 5개 도메인 서브목록 (콘텐츠/크리에이티브 5, 개발/엔지니어링 7, 에이전트/자동화 7, 데이터/연구 9, 비즈니스/활용 4)
- 각 분류체계는 h2, 도메인 서브목록은 h3으로 표시.
- 검색(`q`) 유지, 선택기 없음.
- 커밋 `3f23512`, 배포 워크플로 `52032648560` 성공.
- 프로덕션 검증: `/insights` h2 2개(16/32), h3 10개(5+5), links 48, selects 0.

## 7. 2026-12-27 09:41 KST — 서비스 페이지 AI 가이드 카드 삭제

- `/services`에서 AI 가이드 카드 삭제. 서비스는 서비스 프로그램만 포함.
- 남은 카드: 한줄모임초대, 코인 자동매매, 3D 인터랙션 웹 (3개).
- 메타/JSON-LD 설명에서 AI 도구 가이드 언급 제거.
- 커밋 `d30959f`, 배포 워크플로 `52033132415` 성공.
- 프로덕션 검증: h2 3개(한줄모임초대, 코인 자동매매, 3D 인터랙션 웹), cards 3.

## 8. 2026-12-27 09:45 KST — "AI 가이드" → "Tools" 명칭 변경

- 내비게이션/페이지 제목/h1/메타/JSON-LD의 "AI 가이드"를 "Tools"로 변경.
- `/insights`의 "AI 가이드 보기" 링크를 "Tools 보기"로 변경.
- 커밋 `71f8047`, 배포 워크플로 `52033572570` 성공.
- 프로덕션 검증: nav ['소개', '서비스', 'Tools', '인사이트'], h1 'Tools', title 'Tools | ThinkThenRun'.

## 9. 2026-12-27 09:53 KST — 인사이트 도메인 필터 메뉴

- `/insights` 상단에 필터 메뉴 추가: 전체(48), 콘텐츠/크리에이티브(13), 개발/엔지니어링(10), 에이전트/자동화(10), 데이터/연구(10), 비즈니스/활용(5).
- 전체 선택 시 분류체계 1/2(h2) + 도메인(h3) 그룹 유지. 도메인 선택 시 해당 도메인의 카드만 표시.
- 검색(`q`)과 도메인 필터 조합 가능.
- 커밋 `24f1209`, 배포 워크플로 `52035914786` 성공.
- 프로덕션 검증: 전체 links 48, 개발/엔지니어링 선택 links 10/h2 "개발/엔지니어링".

## 10. 2026-12-27 19:10 KST — "AI도구" 명칭 변경 및 PWA/테스트넷 검증

- 소개화면 "AI 도구/가이드" → "AI도구" 변경 (커밋 11b639a, 배포 52091761919)
- PWA 설정: manifest.json, sw.js, index.html 메타태그, main.tsx 서비스 워커 등록 (커밋 76cf528, 배포 52092282633)
  - 프로덕션 검증: manifest 로드, 서비스 워커 active, apple-touch-icon 존재
- 코인 자동매매 Binance Testnet 연결 검증 (testnet.py + test_testnet.py)
  - 시장 2,187개 로드, BTC/USDT 사용 가능, 잔고 조회(BTC 1.0, USDT 10000.0)
  - 커밋 f9d0c21/1d5f6d6/c4a058a, 배포 52093125109
- 코인 자동매매 페이지 프로덕션 검증: h1 "코인 자동매매", h2 6개(백테스트/모의매매 포함)

## 11. 2026-12-27 19:40 KST — 자동화 AI 요약 동작 확인

- OpenRouter API 키 설정: `gh secret set AI_API_KEY`
- `AI_API_URL` = `https://openrouter.ai/api/v1/chat/completions` (chat completions 엔드포인트)
- `AI_MODEL` = `nvidia/nemotron-3.5-super-vl:free` (Google Gemma 2 9B free는 단종, Nemotron free로 교체)
- 워크플로 52095900355: GitHub/ArXiv/RSS 수집 + AI 요약 + 초안 생성 모두 성공
- 초안 예시: `site/content/_drafts/draft-1798367821737.md` (한국어 요약/태그/카테고리 생성)
- 429 rate limit 발생 시 모델 교체로 해결 (Google AI Studio shared pool rate-limited)

## 12. 2026-12-27 20:15 KST — 비즈니스/활용 초안 발행

- content-publish.yml에 RSS 수집/다중 ArXiv 쿼리/소스 결합 추가
- make-draft.mjs를 다중 초안 생성(MAX_DRAFTS)으로 업데이트
- ai-summarize.mjs 프롬프트에 "비즈니스/활용" 카테고리 옵션 추가
- 자동화 실행으로 20개 요약 → 비즈니스/활용 3개 초안 생성
- content/posts/로 복사, npm run content(51개), 커밋 94a084c, 배포 52108200781
- 프로덕션 검증: /insights?category=비즈니스/활용에서 3개 초안 링크 확인

## 13. 2026-12-27 22:56 KST — 자동화.yml 다중 소스 업데이트 + 추가 발행

- automation.yml도 content-publish.yml과 동일하게 다중 소스(GitHub/ArXiv x3/RSS) + 소스 결합 업데이트 (커밋 78dfc99)
- 자동화 실행 52119085475: 20개 요약 (개발/도구 2, AI/인프라 5, AI/논문 7, AI/보안 1, 비즈니스/활용 5)
- 추가 비즈니스/활용 초안 2개 발행 (RAG 일본 소송, Telco-RAG) → 커밋 a5f8285, 배포 52119598621
- 프로덕션 검증: /insights 53개, 비즈니스/활용 5개 확인

## 14. 2027-01-01 — 첫 페이지 3D 모션 개편 (PR, 미배포)

- 첫 페이지를 3D 모션 중심으로 교체: THINK→RUN 막대, "움직임" 입체 글자, 8자 궤도 구슬 (`site/src/motion/`)
- 기존 3D 안내 캐릭터는 `/services/3d-guide`로 이동 (기능 변경 없음)
- three 최신판 추가. 안내 캐릭터는 조명/색 기준 때문에 `three-r128` 별칭으로 기존 버전 유지
- 화면 밖 정지, 모바일 경량 설정, `prefers-reduced-motion`, WebGL 미지원 폴백, 컨텍스트 손실 복구 포함
