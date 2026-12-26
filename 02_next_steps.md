# 2. 앞으로 할 것 (Handoff: Next Steps)

- 마지막 갱신: 2026-12-26 17:40 KST
- 현재 기준: 홈페이지 `www.thinkthenrun.com` = Cloudflare Pages, 한줄모임초대 서비스 `thinkthenrun.com` (apex) = Vercel. 코인 자동매매는 개발 전/향후 계획.
- 이 파일은 인수인계용입니다. 모든 작업 종료 시 `01_done.md`와 함께 갱신하세요.

## 1. 우선순위
1. **링크/배포 검증** — 부분 완료
   - `www`의 `/services` `한줄모임 서비스 열기` → apex 200/“모임초대” 이동 확인(새 탭).
   - 서비스 쪽 홈/로고 → `www` 복귀 링크는 아직 없음(apex `🏠 홈`은 `/`). 사용자가 저장소 URL/브랜치를 모르다고 답해 접근 불가; 추후 제공 시 구현.
   - `/services` 내부 페이지 정상, 상호 리디렉션/루프 없음.
   - 모바일/새 탭/쿠키/로그인 흐름이 있으면 확인.
2. **`/services` 페이지 링크 정책** — 완료
   - `/services` 한줄모임초대 카드에 `한줄모임 서비스 열기`(apex 외부 링크) 추가. 내부 페이지는 내부 유지, `Link` 대신 `<a>` 사용.
   - 코인 자동매매 카드는 `개발 예정/개발 전`으로 표시하고 링크 없음.
   - 커밋 `0920eaf`, 워크플로 `51887523955` 배포 성공. `/services` 200, `한줄모임초대`/`개발 전`/링크/href 확인.
3. **한줄모임초대 서비스 상세/홈페이지 문구 확인** — 완료
   - apex 서비스의 E2EE/AI 원클릭/감성·정성 초대/초대·카드 모아보기 기능을 확인해 `/services`와 홈 문구에 반영. 커밋 `db51470`, 워크플로 `51888252104` 배포/검증 성공.
4. **홈페이지 개발 계속**
   - SEO/JSON-LD(`WebSite` + `한줄모임초대` `Service` `@graph`) 완료. 접근성/대비/ARIA 수정 완료(`:`, `/services`, `/insights`, `/insights/ai-agent-trends`, 404 axe 0 violations; nav 랜드마크 레이블 추가; `/mannequin.html` 랜드마크/role 수정 및 axe 0). 모바일 390x844 점검 완료; 3D 실패 폴백/높이 고정 및 CLS 0. 콘텐츠/Insights, 디자인/모바일/3D 폴백/성능 계속. three.js 청크 >500KB 경고 있음(실패 아님; named import 트리셰이킹은 0.128 타입 문제로 롤백). 카드 점 터치 타깃 32×32px 확대/클릭 확인; 터치 타깃 감사 3개 페이지 0; PostPage 목차/뒤로가기 확대 및 5개 페이지 0; `/mannequin.html` WebGL 폴백/컨트롤 숨김 확인; 홈 3D 섹션 뷰포트 진입 시 지연 로드/CLS 0; Mannequin WebGL 사전 검사로 미지원 시 렌더 전 폴백/콘솔 오류 0; 390/320 가로 오버플로 감사 6페이지 0; ContactForm 오류 연결/빈 제출 검증; 폼 입력 포커스 링 추가; 스킵 링크/main 포커스 검증; 모바일 메뉴 Escape/포커스 복귀 검증; 현재 경로 aria-current 검증; axe 6페이지 violations 0/그래디언트 contrast incomplete 기록; 3D 페이지 reduced-motion 정지 시작 검증; OG PNG/소셜 메타 검증; noscript 폴백/JS 비활성 확인; 전송 상태 라이브 리전 검증; 전역 reduced-motion CSS 검증; 404 링크/axe 0 확인; sitemap mannequin 포함 검증; favicon/404 응답 0 확인).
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

## 2. 열린 질문/결정 필요
- 한줄모임초대 서비스 코드의 홈/로고 복귀 링크를 어디에 둘지. 사용자가 저장소 URL/브랜치를 모른다고 답해 접근 불가; 확인 경로: Vercel 대시보드 → 해당 프로젝트 → Settings → Git(저장소 URL/Production Branch), 배포 상세의 Commit/Branch. 사용자가 제공한 `https://wsl-run-git-master-frog-2dd7.vercel.app/`는 Vercel SSO 로그인/보호 배포(프로젝트 `wsl-run`)이고 한줄모임초대 서비스가 아니므로 이 URL로는 수정 불가; 서비스 URL/저장소/브랜치 필요. Git 미연동/직접 업로드면 브랜치가 없으므로 소스/배포 폴더 필요. 추후 제공 시 구현. 현재 홈 → 서비스 링크는 확인됨; apex 홈의 `🏠 홈`은 apex `/`로, `www` 복귀 링크는 없음.
- sitemap `lastmod` 커밋 완료(`802e71b`); 이후 빌드에서 갱신되는 생성물임을 유지.
- Pages의 pending apex 도메인을 해제할지. 실제 서비스는 Vercel이므로 필수는 아님.
- 앞으로 홈페이지/서비스를 통합할지, 계속 분리할지. 현재는 분리 유지가 안전.

## 3. 하지 말 것
- 한줄모임초대 서비스 운영 중 apex를 Pages로 옮기지 말 것.
- `www`/`apex` 상호 리디렉트를 추가하지 말 것(현재 없음).
- Cloudflare 토큰/계정 등 비밀값을 문서/저장소/로그에 기록하지 말 것.
- 미추적 작업 파일(`.wrangler/`, `mockups/*`, `motion.zip`, `mannequin_3d_motion.html`)과 `site/public/sitemap.xml` 미커밋 변경을 실수로 커밋하지 말 것. 변경 전 `git status` 확인.
- 로컬 DNS NXDOMAIN을 바로 사이트 다운으로 단정하지 말 것(리졸버 캐시/공개 DNS 확인).

## 4. 인계 체크리스트
1. `01_done.md`와 이 파일 읽기. 마지막 갱신/커밋/미커밋 변경 확인.
2. `cd /mnt/e/10001_Homepage && git status --short`, `git log --oneline -5`.
3. `cd site && npm run build`로 현재 코드 빌드 확인.
4. 배포가 필요하면 `gh workflow run deploy-cloudflare.yml --ref master` 후 `gh run watch <id> --exit-status`.
5. `https://www.thinkthenrun.com/`에서 외부 링크 클릭 → apex 서비스, 서비스에서 홈 복귀 확인. 로컬 DNS 문제 시 `dig @1.1.1.1`/`--resolve` 사용.
6. 결과를 `01_done.md`에 추가하고, 끝난 작업을 `02_next_steps.md`에서 이동/완료 표시. 다음 작업을 1~3개로 좁혀 갱신.

## 5. 업데이트 규칙 (모든 작업 종료 시)
- `01_done.md`: 완료된 변경, 커밋, 배포 URL/워크플로, 검증 결과, 남은 미해결/미커밋/환경 변화 추가. 완료된 항목도 지우지 말고 상태/날짜 갱신.
- `02_next_steps.md`: 완료 항목은 `[완료]`/이동하고, 새 다음 작업과 우선순위를 추가. 열린 질문은 결정/변경 반영.
- 각 항목에 날짜(KST), 커밋/파일, 명령/검증 결과 포함. 비밀값 금지.
- 다른 모델이 바로 이어받을 수 있도록 현재 브랜치, 클린/더티 상태, 알려진 미커밋, 다음 첫 행동을 남긴다.
