# 2. 앞으로 할 것 (Handoff: Next Steps)

- 2027-01-01: 새 글은 `site/content/posts/`에 추가한 뒤 `site/content/insights.json`에도 적어야 목록에 보임.
- 마지막 갱신: 2026-12-27 08:45 KST
- SNS 공유 버튼 및 콘텐츠 추가 workflow 최종 검증 완료.
- 현재 기준: 홈페이지 `www.thinkthenrun.com` = Cloudflare Pages, 한줄모임초대 서비스 `thinkthenrun.com` (apex) = Vercel. 코인 자동매매는 개발 전/향후 계획.
- 이 파일은 인수인계용입니다. 모든 작업 종료 시 `01_done.md`와 함께 갱신하세요.
- 마지막 배포: 워크플로 `52035914786`(인사이트 도메인 필터 메뉴) 성공; 코드 커밋 `24f1209`.
- 7번 섹션: vault `content-calendar.md` + 워크플로 `content-publish.yml` 추가(커밋 `a31cc9f`). 배포 워크플로 불필요(문서/워크플로 추가).
- 8번 섹션: vault `100_HOME/Insights/` 폴더 구조 + `_templates/` 5종 + `200_PROJECT/Homepage/tech-stack.md` 생성(커밋 없음, vault 로컬).
- 9번 섹션: vault `200_PROJECT/Homepage/implementation-plan.md` 생성(Phase1~8 로드맵/체크리스트/완료 기준/현재 상태) (커밋 없음, vault 로컬).
- 10번 섹션: vault `200_PROJECT/Homepage/success-metrics.md` 생성(정량/정성 지표/추적·보고) (커밋 없음, vault 로컬).
- 11번 섹션: vault `200_PROJECT/Homepage/references.md` 생성(디자인/기술/AI 도구 참고 자료 + 활용/주의) (커밋 없음, vault 로컬).
- 12번 섹션: vault `200_PROJECT/Homepage/contact.md` 생성(연락처: 이메일/GitHub 확인, LinkedIn/Telegram 플레이스홀더) (커밋 없음, vault 로컬).
- 13번 섹션: vault `200_PROJECT/Homepage/current-status.md` 생성(진행 상황/스펙 구현 상태/다음 개발/단계 매핑 2026-12-27) (커밋 없음, vault 로컬).
- 모니터링/분석 구현: analytics.ts(GA4/Sentry/web-vitals) + main 초기화 + Lighthouse CI 워크플로 (커밋 `6b494d9`, 배포 `52005574970`). GA/Sentry 시크릿 설정 시 활성화. UptimeRobot은 외부 계정 설정 필요.
- SNS 공유 버튼(Web Share API/클립보드 폴백) 프로덕션 검증 완료: 클립보드/버튼/오버플로 0/axe 0.
- 작업 트리: 추적 파일 clean, 미추적 5개(`.wrangler/`, `mannequin_3d_motion.html`, `mockups/*`, `motion.zip`)만 남음.

## 1. 2026-12-27 09:53 KST — 인사이트 도메인 필터 메뉴 (완료)

- `/insights` 상단 필터 메뉴: 전체(48), 콘텐츠/크리에이티브(13), 개발/엔지니어링(10), 에이전트/자동화(10), 데이터/연구(10), 비즈니스/활용(5).
- 전체 선택 시 분류체계 1/2(h2) + 도메인(h3) 그룹 유지. 도메인 선택 시 해당 도메인 카드만 표시.
- 검색(`q`)과 조합 가능.
- 커밋 `24f1209`, 배포 워크플로 `52035914786` 성공.
- 프로덕션 검증: 전체 links 48, 개발/엔지니어링 선택 links 10/h2 "개발/엔지니어링".

## 2. 2026-12-27 09:45 KST — "AI 가이드" → "Tools" 명칭 변경 (완료)

- 내비게이션/페이지 제목/h1/메타/JSON-LD의 "AI 가이드"를 "Tools"로 변경.
- `/insights`의 "AI 가이드 보기" 링크를 "Tools 보기"로 변경.
- 커밋 `71f8047`, 배포 워크플로 `52033572570` 성공.
- 프로덕션 검증: nav ['소개', '서비스', 'Tools', '인사이트'], h1 'Tools'.

## 3. 2026-12-27 09:41 KST — 서비스 페이지 AI 가이드 카드 삭제 (완료)

- `/services`에서 AI 가이드 카드 삭제. 서비스는 서비스 프로그램만 포함.
- 남은 카드: 한줄모임초대, 코인 자동매매, 3D 인터랙션 웹 (3개).
- 커밋 `d30959f`, 배포 워크플로 `52033132415` 성공.
- 프로덕션 검증: h2 3개, cards 3.

## 4. 2026-12-27 09:36 KST — 인사이트 분류체계별 서브목록 (완료)

- `/insights`를 분류체계 기준으로 재구성: h2로 분류체계 1/2, h3으로 5개 도메인 서브목록.
- 검색(`q`) 유지, 선택기 없음.
- 커밋 `3f23512`, 배포 워크플로 `52032648560` 성공.
- 프로덕션 검증: h2 2개(16/32), h3 10개(5+5), links 48, selects 0.

## 5. 2026-12-27 08:45 KST — AI 가이드/인사이트 구조 변경 (완료)

- `/ai-guide` 별도 페이지: 분류체계 1 도구/가이드 16개, 13개 하위 카테고리, 필터/선택기 없음. `AiGuide.tsx`.
- `/insights`: 48개 전체를 5개 도메인 그룹(13/10/10/10/5)으로 표시. 카테고리/태그 선택기·페이지네이션 제거, 검색(`q`)만 유지.
- `/insights/tools` → `/ai-guide` 리디렉트. 내비게이션 4개(소개/서비스/AI 가이드/인사이트).
- 도메인 매핑 `site/src/lib/domains.ts`; 게시글 카테고리/태그 링크 갱신(`tools` → `/ai-guide`, 그 외 `/insights`, 태그 → `/insights?q=`).
- 커밋 `76c66ca`, `1b6f0fa`; 배포 워크플로 `52025091998`, `52027278463` 성공. 프로덕션 검증 완료.
- 남은 확인: 프로덕션 axe/Lighthouse 새 페이지 재실행(문서/배포 검증은 기존 기준 유지).

## 6. 우선순위
1. **링크/배포 검증** — 완료
   - SNS 공유 버튼 검증: `/services` 게시글 하단 X(Twitter) 및 LinkedIn 버튼(Web Share API/클립보드 폴백), 프로덕션 클립보드/버튼/오버플로 0/axe 0. 커밋 `49188a4`, 워크플로 `51958026825`.
   - 새 게시글 `hermes-agent-workflow`: 8카드/8이미지, 페이지 200/메타·JSON-LD/TOC 6/오버플로 0/axe 0, RSS 8/8 content, sitemap 12. 커밋 `2fc3213`, 워크플로 `51960103223`.
   - three.js dynamic import 최적화: `Mannequin.tsx`에서 dynamic import 적용, three.js 별도 청크 분리. 빌드: three 588K/Mannequin 27K/index 282K. 커밋 `4b4ab6d`, 워크플로 `51961244649`.
   - 새 게시글 `vite-bundle-optimization`: 9카드/9이미지, 페이지 200/메타·JSON-LD/TOC 8/오버플로 0/axe 0, RSS 9/9 content, sitemap 13. 커밋 `87a281b`, 워크플로 `51994989048`.
   - 새 게시글 `react-performance-optimization`: 10카드/10이미지, 페이지 200/메타·JSON-LD/TOC 8/오버플로 0/axe 0, RSS 10/10 content, sitemap 14. 커밋 `ebfec17`, 워크플로 `51995434090`.
   - 새 게시글 3개 추가: `ai-customer-support-case-study` (use-cases), `ai-model-comparison-2026` (review), `ai-news-automation-system` (updates). 13카드/13이미지, RSS 13/13 content, sitemap 17. 커밋 `95e88f3`, 워크플로 `51996347788`.
   - 새 게시글 10개 추가: TypeScript/Tailwind/AI 이미지/스타트업 기술/Git/Docker/API/보안/AI 음성/CI-CD. 23카드/23이미지, RSS 23/23 content, sitemap 27. 커밋 `29b61b2`, 워크플로 `51997805095`.
   - 인사이트 분류 체계 재설계: 12개 비AI 게시글 삭제, 11개 게시글을 6개 AI engineering 카테고리로 재분류. 11카드, RSS 11항목, sitemap 15개. 커밋 `fb55548`, 워크플로 `51999924607`.
   - `www`의 `/services` `한줄모임 서비스 열기` → apex 200/“모임초대” 이동 확인(새 탭).
   - WslRun 서비스 `SiteTabs`에 `🌐 홈페이지` 탭 추가 → `www` 새 탭 이동 확인(390/1280, 44px, 오버플로 0). 서비스 홈(`🏠 홈`)은 `/`로 유지. 커밋 `df2a7f8`, 원격 master 반영.
   - `/services` 내부 페이지 정상, 상호 리디렉션/루프 없음.
   - 모바일/새 탭/쿠키/로그인 흐름이 있으면 확인.
   - 인사이트 RSS 피드: `public/rss.xml`(4개 글, 최신순) 생성, `index.html` alternate 링크/`/insights` RSS 링크. 커밋 `e50e00c`, 워크플로 `51920009921`; 프로덕션 `/rss.xml` 200 `application/xml`, 항목/게시글 200, `/insights` 24px/오버플로 0/axe 0.
   - JSON-LD 보강: 공통 `structured-data.ts` + 홈/서비스/인사이트/게시글 타입 확장, `PageMeta`의 stale JSON-LD 제거. 커밋 `a87a563`, 워크플로 `51922057284`; 프로덕션 타입/순서 검증, 404 JSON-LD 0, axe 0(그래디언트 incomplete 1).
   - 3D 가이드 메타데이터/JSON-LD 정적 삽입: `/mannequin.html`에 OG/Twitter/Canonical/WebPage/CreativeWork/WebSite/Organization 추가. 프로덕션 200, 4개 노드/ID, axe 0(그래디언트 incomplete 1). 커밋 `d507437`, 워크플로 `51922638146`.
   - 새 글 추가: `jsonld-3d-guide.md` → `/insights/jsonld-3d-guide`, `/insights` 4개 최신순/새 글 1번, RSS 4항목/sitemap 8URL, 게시글 JSON-LD/TOC/axe 0. 커밋 `4877566`, 워크플로 `51923236976`.
   - 인사이트 필터 UX: 검색 `aria-label`, 결과 수 `role=status`/aria-live, 필터 초기화(결과/빈 상태), 빈 상태 `role=status`; 390px 4→1→4/0→4, 오버플로 0/axe 0. 커밋 `2c855e6`, 워크플로 `51924733224`.
   - 인사이트 필터 URL 연동: `q`/`category`/`tag`/`page` 동기화, 필터 변경/무효 page 제거, 페이지 이동 `?page=N`; 프로덕션 입력/조합/초기화/빈 상태/페이지 정리 확인. 로컬은 임시 `PAGE_SIZE=2`로 1/2→2/2→1/2 확인. 커밋 `fa3fb58`, 워크플로 `51925279769`.
   - 게시글별 OG 이미지: `site/public/og/` 4개(1200×630) + frontmatter thumbnail, `PageMeta.imageAlt`/`BlogPosting.image` 연결. 4개 200/메타 일치, alt 중복 제거, axe 0; `/insights` URL 동기화 유지. 커밋 `dbb2fc4`, 워크플로 `51926610196`.
   - 게시글 카테고리/태그 링크: `PostPage` 메타데이터에서 category/tags를 `/insights?category=`/`?tag=` 링크로 연결(다중 단어 인코딩). 4개 게시물 링크/클릭 확인, axe 0. 커밋 `81e514e`, 워크플로 `51927495851`.
   - 주요 라우트 OG: `/og/home|services|insights|mannequin.png` 4개(1200×630) + PageMeta/정적 HTML 메타·JSON-LD 연결. 4개 라우트 200/메타 일치, axe 0. 커밋 `d6eddda`, 워크플로 `51928013829`.
   - RSS 전체 본문: `xmlns:content` + `<content:encoded>`; 프로덕션 4항목/4 content, 첫 본문 2690자/`<h2>` 포함, XML 파싱 성공. 커밋 `33d239c`, 워크플로 `51928351928`.
   - 인사이트 카드 썸네일: 카드 상단에 post.thumbnail(1200×630) 추가, lazy/alt=""; 390px 4/1개 카드 이미지 로드/오버플로 0/axe 0. 커밋 `777e014`, 워크플로 `51928744307`.
   - 새 게시글 `oneline-invite` + `/og/oneline-invite.png`: 5카드/5이미지, service 필터 1, 페이지 200/메타·JSON-LD/TOC 5/axe 0, RSS 5/5 content, sitemap 9. 커밋 `c01e410`, 워크플로 `51929293077`.
   - 게시글 공유/복사: `data-share-button` 버튼, Web Share/클립보드 폴백, 성공/실패 라벨·2초 복귀. 프로덕션 클립보드 URL/버튼/오버플로 0/axe 0. 커밋 `48658a0`, 워크플로 `51929769840`.
   - 새 게시글 `web-accessibility` + `/og/web-accessibility.png`: 6카드/6이미지, 페이지 200/메타·JSON-LD/TOC 6/공유/axe 0, RSS 6/6 content, sitemap 10. 커밋 `4272525`, 워크플로 `51930552833`.
   - 새 게시글 `coin-bot-principles` + `/og/coin-bot-principles.png`: 7글/1페이지 6카드+2페이지 1카드, 페이지 200/메타·JSON-LD/TOC 5/공유/axe 0, RSS 7/7 content, sitemap 11. 커밋 `c003c3c`, 워크플로 `51931074832`.
   - 사이트 로고/피드/스키마: `/logo.png` 512×512 + Organization `logo` + RSS `<image>`; 프로덕션 홈/로고/RSS 이미지 확인, axe 0. 커밋 `683f97c`, 워크플로 `51931482755`.
   - 읽기 진행 바: 고정 1px 바 + 스크롤/리사이즈 갱신; 프로덕션 0/중간/100%, 390px/axe 0. 커밋 `5e676d7`, 워크플로 `51936227248`.
   - 인사이트 페이지 번호: 1/2 버튼 + `aria-current` + `?page=2`; 프로덕션 6카드→1카드/왕복/axe 0. 커밋 `0faa71b`, 워크플로 `51936801179`.
   - 게시글 이미지 확대: 본문 이미지 클릭 확대 모달 + ESC/배경 닫기 + overflow hidden; 프로덕션 확대/ESC/배경/axe 0. 커밋 `a78a549`, 워크플로 `51939365477`.
2. **`/services` 페이지 링크 정책** — 완료
   - `/services` 한줄모임초대 카드에 `한줄모임 서비스 열기`(apex 외부 링크) 추가. 내부 페이지는 내부 유지, `Link` 대신 `<a>` 사용.
   - 코인 자동매매 카드는 `개발 예정/개발 전`으로 표시하고 링크 없음.
   - 커밋 `0920eaf`, 워크플로 `51887523955` 배포 성공. `/services` 200, `한줄모임초대`/`개발 전`/링크/href 확인.
3. **한줄모임초대 서비스 상세/홈페이지 문구 확인** — 완료
   - apex 서비스의 E2EE/AI 원클릭/감성·정성 초대/초대·카드 모아보기 기능을 확인해 `/services`와 홈 문구에 반영. 커밋 `db51470`, 워크플로 `51888252104` 배포/검증 성공.
4. **홈페이지 개발 계속**
   - SEO/JSON-LD(`WebSite` + `한줄모임초대` `Service` `@graph`) 완료. 접근성/대비/ARIA 수정 완료(`:`, `/services`, `/insights`, `/insights/ai-agent-trends`, 404 axe 0 violations; nav 랜드마크 레이블 추가; `/mannequin.html` 랜드마크/role 수정 및 axe 0). 모바일 390x844 점검 완료; 3D 실패 폴백/높이 고정 및 CLS 0. 콘텐츠/Insights, 디자인/모바일/3D 폴백/성능 계속. three.js 청크 크기 최적화: manualChunks 적용 중이나 import * as THREE으로 전체 모듈 로드되어 507 kB(워닝 지속); named import 트리셰이킹(0.128 타입 호환성 실패)으로 롤백된 상태. critical path 차단 아님, 향후 dynamic import 적용 시 추가 최적화 가능. 카드 점 터치 타깃 32×32px 확대/클릭 확인; 터치 타깃 감사 3개 페이지 0; PostPage 목차/뒤로가기 확대 및 5개 페이지 0; `/mannequin.html` WebGL 폴백/컨트롤 숨김 확인; 홈 3D 섹션 뷰포트 진입 시 지연 로드/CLS 0; Mannequin WebGL 사전 검사로 미지원 시 렌더 전 폴백/콘솔 오류 0; 390/320 가로 오버플로 감사 6페이지 0; ContactForm 오류 연결/빈 제출 검증; 폼 입력 포커스 링 추가; 스킵 링크/main 포커스 검증; 모바일 메뉴 Escape/포커스 복귀 검증; 현재 경로 aria-current 검증; axe 6페이지 violations 0/그래디언트 contrast incomplete 기록; 3D 페이지 reduced-motion 정지 시작 검증; OG PNG/소셜 메타 검증; noscript 폴백/JS 비활성 확인; 전송 상태 라이브 리전 검증; 전역 reduced-motion CSS 검증; 404 링크/axe 0 확인; sitemap mannequin 포함 검증; favicon/404 응답 0 확인).
   - 새 콘텐츠/글 추가 시 sitemap/robots/PageMeta/canonical 일관성 확인.
5. **도메인/배포 정책 유지**
   - 서비스는 apex(Vercel), 홈은 www(Pages) 유지. 서비스 운영 중 apex를 Pages로 옮기지 말 것.
   - `www`/`apex` 상호 리디렉션 추가 금지. Pages의 apex 도메인은 pending이며 실제 서비스에 영향 없음. 정리하려면 해제(선택).
   - 향후 apex/홈 통합은 서비스 호환성/이전 계획 검증 후에만.
6. **문서/자동화/백엔드**
   - sitemap `lastmod` 커밋 완료(`802e71b`). 스펙/README와 실제 상태 동기화 유지.
   - 콘텐츠 자동화(AI 요약/초안)는 키/URL 준비 필요. 모니터링/백엔드/PWA 등은 스펙 기준 미착수/후속.
7. **인계 문서 갱신**
   - 작업 종료 시 `01_done.md`와 `02_next_steps.md`를 함께 갱신(아래 규칙).

## 7. 열린 질문/결정 필요
- 한줄모임초대 서비스 복귀 링크: 저장소 `git@github.com:stkim-frog/WslRun.git`, 브랜치 master 확인. `SiteTabs`에 `🌐 홈페이지` 탭을 추가해 `www` 복귀 링크를 구현(`df2a7f8`, master 반영/프로덕션 확인). 서비스 홈 탭은 `/`로 유지. Obsidian `30_Projects/WslRun/` 경로 확인 후 `Decision.md`/`Test_Logs.md`/skills `Decision.md`에 2026-12-26 기록.
- sitemap `lastmod` 커밋 완료(`802e71b`); 이후 빌드에서 갱신되는 생성물임을 유지.
- Pages의 pending apex 도메인을 해제할지. 실제 서비스는 Vercel이므로 필수는 아님.
- 앞으로 홈페이지/서비스를 통합할지, 계속 분리할지. 현재는 분리 유지가 안전.

## 8. 하지 말 것
- 한줄모임초대 서비스 운영 중 apex를 Pages로 옮기지 말 것.
- `www`/`apex` 상호 리디렉트를 추가하지 말 것(현재 없음).
- Cloudflare 토큰/계정 등 비밀값을 문서/저장소/로그에 기록하지 말 것.
- 미추적 작업 파일(`.wrangler/`, `mockups/*`, `motion.zip`, `mannequin_3d_motion.html`)만 실수로 커밋하지 말 것. `site/public/sitemap.xml`/`rss.xml`은 빌드 생성물이므로 빌드 후 변경 시 커밋 여부만 결정. 변경 전 `git status` 확인.
- 로컬 DNS NXDOMAIN을 바로 사이트 다운으로 단정하지 말 것(리졸버 캐시/공개 DNS 확인).

## 9. 인계 체크리스트
1. `01_done.md`와 이 파일 읽기. 마지막 갱신/커밋/미커밋 변경 확인.
2. `cd /mnt/e/10001_Homepage && git status --short`, `git log --oneline -5`.
3. `cd site && npm run build`로 현재 코드 빌드 확인.
4. 배포가 필요하면 `gh workflow run deploy-cloudflare.yml --ref master` 후 `gh run watch <id> --exit-status`.
5. `https://www.thinkthenrun.com/`에서 외부 링크 클릭 → apex 서비스, 서비스에서 홈 복귀 확인. 로컬 DNS 문제 시 `dig @1.1.1.1`/`--resolve` 사용.
6. 결과를 `01_done.md`에 추가하고, 끝난 작업을 `02_next_steps.md`에서 이동/완료 표시. 다음 작업을 1~3개로 좁혀 갱신.

## 10. 업데이트 규칙 (모든 작업 종료 시)
- `01_done.md`: 완료된 변경, 커밋, 배포 URL/워크플로, 검증 결과, 남은 미해결/미커밋/환경 변화 추가. 완료된 항목도 지우지 말고 상태/날짜 갱신.
- `02_next_steps.md`: 완료 항목은 `[완료]`/이동하고, 새 다음 작업과 우선순위를 추가. 열린 질문은 결정/변경 반영.
- 각 항목에 날짜(KST), 커밋/파일, 명령/검증 결과 포함. 비밀값 금지.
- 다른 모델이 바로 이어받을 수 있도록 현재 브랜치, 클린/더티 상태, 알려진 미커밋, 다음 첫 행동을 남긴다.

## 11. 2026-12-27 19:15 KST — 진행 상황 업데이트

### 완료된 작업
- 소개화면 "AI 도구/가이드" → "AI도구" 명칭 변경
- PWA 지원: manifest.json, sw.js, 서비스 워커 등록
- 코인 자동매매 Binance Testnet 연결/잔고 조회 검증
- 코인 자동매매 페이지 프로덕션 배포

### 남은 작업
1. **자동 수집/요약 실행** — AI API 키/RSS URL 설정 필요 (사용자 시크릿)
2. **연락처 보완** — LinkedIn/Telegram URL 확인 필요 (사용자 정보)
3. **UptimeRobot 모니터링** — 외부 계정 설정 필요

### 사용자 결정/정보 필요
- 자동화 AI API 키/URL, RSS 피드 URL
- LinkedIn 프로필 URL, Telegram 채널/사용자명

## 12. 2026-12-27 20:15 KST — 비즈니스/활용 초안 발행 완료

### 완료
- content-publish.yml 다중 소스 수집(GitHub/ArXiv x3/RSS) + 소스 결합
- make-draft.mjs 다중 초안 생성(MAX_DRAFTS)
- ai-summarize.mjs에 "비즈니스/활용" 카테고리 옵션 추가
- 비즈니스/활용 초안 3개 발행 → /insights 51개, 프로덕션 검증 완료
- 커밋 94a084c, 워크플로 52108200781

### 남은 작업
- 자동화.yml도 다중 소스 결합으로 업데이트(동일 개선)
- MAX_DRAFTS 조정 필요 시(기본 10)
- 추가 비즈니스/활용 콘텐츠는 크론 실행 시 자동 생성

## 13. 2026-12-27 22:56 KST — 남은 작업 정리

### 완료
- 자동 수집/요약 실행: content-publish.yml 다중 소스 + make-draft 다중 초안 + 비즈니스/활용 카테고리
- 비즈니스/활용 초안 3개 발행 완료 (48 → 51 글)

### 남은 작업 (우선순위)
1. **자동화.yml도 다중 소스 결합으로 업데이트** — content-publish.yml 개선 동일하게 적용
2. **MAX_DRAFTS 조정** — 기본 10. 크론 실행 시 초안 10개 생성됨 (수동 검토 필요)
3. **초안 검토/발행 루틴** — 크론 실행 후 _drafts 확인 → 승인분 content/posts로 복사 → npm run content → 커밋/푸시
4. **연락처 보완** — LinkedIn/Telegram URL 확인 (contact.md)
5. **UptimeRobot 모니터링** — 외부 계정 설정 (업타임 알림)
6. **자동화.yml 자동화 실행 시 초안 생성 확인** — content-publish.yml과 동일하게 동작하는지 검증

### 사용자 정보/결정 필요
- LinkedIn 프로필 URL, Telegram 채널/사용자명
- MAX_DRAFTS 조정 (기본 10, 필요 시)

## 14. 2026-12-27 22:56 KST — 자동화.yml 업데이트 + 추가 발행

### 완료
- 자동화.yml에 다중 소스/소스 결합/MAX_DRAFTS 적용 (커밋 78dfc99)
- 자동화 실행 52119085475: 20개 요약, 비즈니스/활용 5개
- 추가 2개 초안 발행 (RAG 일본 소송, Telco-RAG) → /insights 53개 (커밋 a5f8285, 배포 52119598621)

### 남은 작업
- **초안 검토/발행 루틴 자동화** — 크론 실행 후 _drafts 확인 → 승인분 복사 → 빌드/커밋/푸시
- **MAX_DRAFTS 조정** — 기본 10 (필요 시 저장소 변수 설정)
- **연락처 보완** — LinkedIn/Telegram URL
- **UptimeRobot 모니터링** — 외부 계정

## 15. 2027-01-01 — 첫 페이지 3D 모션 개편 후속

- 실제 휴대폰에서 3D가 부드러운지 확인 (헤드리스 환경에서는 속도 측정 불가)
- 문의 영역에 어떤 의뢰를 받고 싶은지 한두 문장 추가 (사용자 문구 필요)
