# 2. 앞으로 할 것 (Handoff: Next Steps)

- 마지막 갱신: 2026-12-26 11:40 KST
- 현재 기준: 홈페이지 `www.thinkthenrun.com` = Cloudflare Pages, 서비스 `thinkthenrun.com` (apex) = Vercel.
- 이 파일은 인수인계용입니다. 모든 작업 종료 시 `01_done.md`와 함께 갱신하세요.

## 1. 우선순위
1. **링크/배포 검증**
   - `www` 홈의 `실제 서비스 열기` → apex 서비스 이동 확인.
   - 서비스 쪽 홈/로고 → `www` 복귀 링크 확인(서비스 코드에 접근 가능하면).
   - `/services` 내부 페이지 정상, 상호 리디렉션/루프 없음.
   - 모바일/새 탭/쿠키/로그인 흐름이 있으면 확인.
2. **`/services` 페이지 링크 정책**
   - 현재는 홈 히어로에만 외부 apex 링크가 있음. `/services` 페이지에도 `실제 서비스` 외부 링크를 넣을지 결정.
   - 넣을 경우 `/services` 내부 페이지 자체는 내부 유지, apex 링크만 예외. `Link` 대신 `<a>` 사용.
3. **홈페이지 개발 계속**
   - 콘텐츠/Insights, 디자인/모바일/접근성/SEO, 3D 폴백/성능. 현재 빌드에서 three.js 청크 >500KB 경고 있음(실패 아님).
   - 새 콘텐츠/글 추가 시 sitemap/robots/PageMeta/canonical 일관성 확인.
4. **도메인/배포 정책 유지**
   - 서비스는 apex(Vercel), 홈은 www(Pages) 유지. 서비스 운영 중 apex를 Pages로 옮기지 말 것.
   - `www`/`apex` 상호 리디렉션 추가 금지. Pages의 apex 도메인은 pending이며 실제 서비스에 영향 없음. 정리하려면 해제(선택).
   - 향후 apex/홈 통합은 서비스 호환성/이전 계획 검증 후에만.
5. **문서/자동화/백엔드**
   - 스펙/README와 실제 상태 동기화. sitemap `lastmod` 미커밋 변경(2026-12-26)의 성격 확인 후 커밋 여부 결정.
   - 콘텐츠 자동화(AI 요약/초안)는 키/URL 준비 필요. 모니터링/백엔드/PWA 등은 스펙 기준 미착수/후속.
6. **인계 문서 갱신**
   - 작업 종료 시 `01_done.md`와 `02_next_steps.md`를 함께 갱신(아래 규칙).

## 2. 열린 질문/결정 필요
- `/services` 페이지에도 실제 서비스(apex) 외부 링크를 추가할지. 현재는 홈 히어로에만 있음.
- 서비스 코드의 홈/로고 복귀 링크를 어디에 둘지(서비스 저장소/코드 접근 필요 시).
- `site/public/sitemap.xml`의 `lastmod` 2026-12-26 변경을 커밋할지(빌드 생성물/수동 갱신 여부 확인).
- Pages의 pending apex 도메인을 해제할지. 실제 서비스는 Vercel이므로 필수는 아님.
- 앞으로 홈페이지/서비스를 통합할지, 계속 분리할지. 현재는 분리 유지가 안전.

## 3. 하지 말 것
- 서비스 운영 중 apex를 Pages로 옮기지 말 것.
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
