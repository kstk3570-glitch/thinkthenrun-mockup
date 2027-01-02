# ThinkThenRun 기술스펙

최종 갱신 2027-01-02 · 지금 코드에 실제로 있는 것만 적는다. 계획은 11절에 따로 둔다. 기능을 더하거나 바꾸면 같은 PR에서 이 문서도 고친다.

## 1. 구성

| 대상 | 주소 | 호스팅 | 소스 |
| --- | --- | --- | --- |
| 홈페이지 | https://www.thinkthenrun.com | Cloudflare Pages (`thinkthenrun`) | 이 저장소의 `site/` |
| 한줄모임초대 | https://thinkthenrun.com | Vercel | 별도 저장소 |
| 코인 모의매매 작업 프로세스 | 로컬 전용 | 없음 | `site/coin-worker/` |

- 홈페이지는 서버가 없는 정적 사이트다. 데이터베이스와 로그인도 없다.
- 홈페이지와 한줄모임초대는 링크로만 잇는다. `www`와 apex 사이에 리디렉션을 걸지 않고, 운영 중에는 apex를 Pages로 옮기지 않는다.

## 2. 화면

| 경로 | 파일 | 내용 |
| --- | --- | --- |
| `/` | `pages/Home.tsx` | THINK에서 RUN으로 바뀌는 3D 막대, 입체 글자, 궤도 구슬, 서비스, 진로 네 화면, 인사이트 소개, Tools 분류 8개로 가는 AI 도구 비교 |
| `/services` | `pages/Services.tsx` | 한줄모임초대 3D 초대장, 너울 레이스 소개, 서울 하늘 여행 소개, 보라매 하원길 소개, 코인 실험실 3D 차트 |
| `/services/race` | `pages/Race.tsx` | 3D 자동차 경주 게임 너울 레이스. 지어낸 섬 도시를 달리고 다섯 대와 겨루며 조개를 모아 차를 산다 |
| `/services/seoul` | `pages/Seoul.tsx` | 3D 게임 서울 하늘 여행. 큰 날개 생물 나래를 타고 서울 전체를 내려다보며 여행하고, 불을 뿜어 드론을 격추 |
| `/services/boramae` | `pages/Boramae.tsx` | 3D 데모게임 보라매 하원길. 들를 곳 17곳을 골라 아파트 1층에서 나갔다 돌아온다 |
| `/services/coin-trading` | `pages/CoinTrading.tsx` | 실시간 차트, 매매전략 9가지, 백테스트, 모의매매 |
| `/ai-guide` | `pages/AiGuide.tsx` | 메뉴 이름은 Tools. 하려는 일별 도구 추천, 나머지 도구는 접어 둠 (`lib/tools.ts`) |
| `/ai-guide/skills` | `pages/Skills.tsx` | Three.js와 Blender용 Skill 10개(`lib/skills.ts`)와 플러그인, MCP 서버, 앱 등 18개(`lib/skill-extras.ts`). 처음 쓸 세 개만 펼치고 나머지는 접어 둠 |
| `/ai-guide/nvidia-build` | `pages/NvidiaBuild.tsx` | build.nvidia.com 소개와 연결. 메인 화면과 메뉴 네 곳을 새 창으로 연다 |
| `/career` | `pages/Career.tsx` | 메뉴 이름은 진로. 학과 묶음 53개를 계열별로 늘어놓고 이름으로 찾는다 |
| `/career/majors/<id>` | `pages/CareerMajor.tsx` | 학과 하나의 배우는 것, 직업, 그 학과가 있는 대학 목록. 학과마다 주소가 있다(53개) |
| `/career/jobs` | `pages/CareerJobs.tsx` | 학과별 진로와 직업. 관심 직업을 세 개까지 담는다 |
| `/career/type` | `pages/CareerType.tsx` | 16유형을 고르고 질문 다섯 개에 답하면 직업 추천. 유형을 모르면 문장 열두 쌍. 후보 직업 점수표 |
| `/career/future` | `pages/CareerFuture.tsx` | 2035년 전망으로 고른 직업과 줄어드는 일 |
| `/insights` | `pages/Insights.tsx` | `content/insights.json`에 적은 글만 표시 |
| `/insights/:slug` | `pages/PostPage.tsx` | 글 본문. 목록에서 뺀 예전 글도 주소로 열리지만 검색에는 나오지 않게 한다(`noindex`) |
| `/insights/tools` | | `/ai-guide`로 이동 (`public/_redirects`) |
| 그 밖 | `pages/NotFound.tsx` | 안내 화면. 응답 코드도 404다 |

문의는 모든 화면 아래의 이메일 링크(hello@thinkthenrun.com)로 받는다. 문의 폼은 없다.

## 3. 기술 스택

| 영역 | 사용 기술 |
| --- | --- |
| 화면 | React 18, TypeScript 5, React Router 6 |
| 빌드 | Vite 5, npm, Node.js 20 (GitHub Actions 기준) |
| 스타일 | Tailwind CSS 3, PostCSS, Autoprefixer |
| 글꼴 | Gothic A1 (Google Fonts), 없으면 기기 기본 글꼴 |
| 3D 모션, 게임 | three.js 0.188을 직접 사용 |
| 게임 모델 | Blender 5.3 (Python 모듈 `bpy`), glTF |
| 콘텐츠 | Markdown, gray-matter, marked (빌드할 때 변환) |
| 성능 지표 | web-vitals |
| 방문자 통계 | Cloudflare Web Analytics |
| 코인 작업 프로세스 | Python 3.11 이상, FastAPI, Uvicorn, CCXT, SQLite |
| 배포 | GitHub Actions, Wrangler, Cloudflare Pages |

React Three Fiber, Drei, GSAP, Framer Motion, PixiJS, Zustand, React Query, PostgreSQL, Redis, Celery, Docker는 쓰지 않는다.
정확한 버전은 `site/package.json`과 `site/coin-worker/requirements.txt`가 기준이다.

## 4. 3D 모션 규칙

코드는 `src/motion/`에 있다. `stage.ts`가 렌더러, 조명, 그림자를 만들고 `MotionCanvas.tsx`가 재생을 맡는다.

- 화면 폭이 1024px보다 작거나 터치 기기면 경량 설정을 쓴다. 3D 자체는 그대로 보여 준다.
- 화면 배율은 경량 1.5, 일반 1.75까지만 쓴다. 평균 28fps보다 느려지면 1로 낮춘다.
- 화면에서 200px 안으로 가까워지면 불러오고, 벗어나면 그리기를 멈춘다.
- `prefers-reduced-motion`이 켜져 있으면 멈춘 채로 시작하고, 멈춤과 재생 단추를 둔다.
- WebGL 컨텍스트를 잃으면 한 번 다시 만들고, 또 실패하면 3D를 숨긴다.
- WebGL이 꺼진 곳(Claude Windows 앱 등)을 위해 `Scene`의 `fallback`에 평면 그림을 넣을 수 있다. 지금은 일부 화면에만 있다.

## 5. 콘텐츠

1. `content/posts/<slug>.md`에 글을 쓴다. 틀은 `content/_templates/post.md`에 있다.
2. 목록에 보이려면 `content/insights.json`에 `slug`, `topic`, `shape`를 적는다. `shape` 그림은 `src/motion/relief.ts`에 있다.
3. `npm run content`가 `src/content/generated.ts`, `public/rss.xml`, `public/sitemap.xml`, `public/robots.txt`를 만든다. 직접 고치지 않는다.

2027-01-02 기준 글 파일은 81개이고 목록에는 14개를 건다. 나머지 67개는 지우지 않고 주소를 열어 둔다.

### 검색에 보이는 HTML

- `npm run build`의 마지막 단계인 `scripts/prerender.mjs`가 모든 화면의 본문, 제목, 설명, 대표 주소, 구조화 데이터를 `dist`의 HTML 파일에 미리 담는다. 자바스크립트를 실행하지 않는 검색 로봇과 링크 미리보기도 내용을 읽는다.
- 화면을 더하면 `App.tsx`, `src/entry-server.tsx`의 `paths`, `scripts/build-content.mjs`의 사이트맵에 함께 적는다. 사이트맵과 검색에 열어 둔 화면이 다르면 빌드가 멈춘다. 새 글은 `content/insights.json`에 적으면 저절로 들어간다.
- 제목과 설명은 화면마다 `PageMeta`에 적고, 태그 목록은 `src/lib/head.ts` 한 곳에 있다.
- 브라우저는 담긴 화면을 그대로 이어받는다(`src/main.tsx`의 `hydrateRoot`). 주소에 `?`가 붙으면 새로 그린다. 그래서 화면을 처음 그릴 때 `window`를 읽지 않는다. 화면 조건은 `src/lib/useMediaQuery.ts`로 확인한다.
- 주소 뒤의 `?`로 고르는 내용(`/career/jobs?major=` 등)은 처음 화면만 담긴다. 학과는 검색에서 찾도록 학과마다 주소를 따로 둔다.
- 학과 화면의 주소는 `career.ts`의 학과 id로 저절로 만들어진다. `build-content.mjs`는 `major('계열', 'id'`로 시작하는 줄을 읽으므로 이 모양을 지킨다.
- 학과 화면에는 대학 목록의 처음 30곳과 지역별 개수까지 담긴다. 브라우저는 `departments.json`을 받은 뒤에 이어받는다(`src/main.tsx`).
- `404.html`이 있어 없는 주소는 404로 답한다. 이 파일이 없으면 Cloudflare Pages가 모든 주소에 첫 페이지를 보낸다.
- 사이트맵의 `lastmod`는 글에만 적는다.
- 구글 서치 콘솔과 네이버 서치어드바이저의 소유확인 태그는 `index.html`에 있다. 지우면 소유확인이 풀릴 수 있다.

### Tools와 Skill

- 도구는 `src/lib/tools.ts`의 `JOBS`에 적는다. `tools`는 바로 보이고 `more`는 "더 보기"로 접힌다. 분류를 더하면 소개 화면에도 나온다. 3D 모형은 `src/motion/tools.ts`에 따로 만든다.
- `/ai-guide?category=<id>`로 분류를 바로 연다. 예전 분류 이름은 `OLD_CATEGORY`가 새 이름으로 잇는다.
- Skill은 `src/lib/skills.ts`에 적는다. `STARTERS`에 든 세 개는 맨 위에 펼치고 나머지는 접는다.
- Three.js, Blender 묶음 밖의 것은 `src/lib/skill-extras.ts`의 `EXTRAS`에 적는다. 묶음은 Blender 연결, 도시·공간·얼굴, 모든 작업, 목소리·디자인·영상이다. 항목마다 종류(`kind`), 조심할 것(`watch`), 설치 명령, 라이선스를 적는다.
- 도구와 Skill을 고치면 확인한 날짜(`CHECKED`)도 고친다.
- NVIDIA Build 화면은 메인 화면을 안에 띄우지 않고 새 창으로 연다. build.nvidia.com이 `X-Frame-Options: SAMEORIGIN`과 `frame-ancestors`로 다른 사이트의 iframe을 막기 때문이다(2027-01-02 확인). 화면을 복제하거나 프록시로 우회하지 않는다. 메뉴 이름과 이용 조건을 고치면 `NvidiaBuild.tsx`의 `CHECKED`도 고친다.

## 6. 코인 모의매매

- 공개 화면은 브라우저에서만 돈다. Binance 공개 시세(BTCUSDT, ETHUSDT)를 쓰고 실제 주문은 없다.
- 차트는 WebSocket으로 진행 중인 봉까지 그린다. 연결이 막히면 5초마다 조회한다.
- 매매 신호와 백테스트는 마감된 15분봉만 쓴다. 수수료 0.1%, 슬리피지 0.05%를 반영한다.
- 모의매매 기록은 새로고침하면 사라진다.
- 로컬 작업 프로세스는 `VITE_PAPER_WORKER=true`로 띄운 개발 서버에서만 연결된다. SQLite에 기록하고 처음 다섯 가지 전략만 계산한다.
- 상세 규칙은 [설계](coin-trading-design.md), 검증 내역과 남은 결정은 [구현 현황](coin-trading-status.md), TriCore와 MT5는 [안내](tricore-mt5-guide.md)에 있다.

## 7. 보라매 하원길 (데모게임)

보라매 현대아파트 1층 집 문 앞에서 출발해 고른 곳에 들렀다가 같은 문 앞으로 돌아온다. 들를 곳은 17곳이고 한 번에 1~4곳을 고른다. 하루는 마지막 곳에서 기다리며, 만난 뒤에는 로봇과 장애물, 고장 난 차가 없다.

### 진행

- 고른 차례가 정해지면 `game.ts`의 `plan()`이 길을 찾아 약 90m 구간으로 나누고 로봇을 놓는다. 로봇은 한 판에 40대 아래로 하고, 들를 곳 20m와 집 앞 34m 안에는 두지 않는다.
- 길이 배전함 62m 안을 지나면 정전 구간이, 잔디광장 125m 안을 지나면 제설차 구간이 한 번씩 끼어든다.
- **장애물:** `hazards.ts`의 `HAZARDS`에 적은 9가지(눈사람, 눈 벽, 얼음덩이, 교통 고깔, 공사 가림막, 쓰러진 나무, 택배 더미, 분리수거통, 킥보드)를 `plan()`이 걷는 길 40~52m마다 가로로 한 줄 놓는다. 길가에 세워 둔 차도 부서진다. 맞으면 내구력이 줄고 다 닳으면 조각으로 흩어지며 충돌 판정도 사라진다.
- **무인차:** `traffic.ts`가 너비 9m가 넘는 차도의 오른쪽 차로로 PC 9대, 휴대폰 5대를 달리게 한다. 차 안에는 사람이 없다. 행인과 앞차, 장애물 앞에서 멈춘다. 셋 가운데 하나는 고장 난 차로, 행인 앞에서만 멈추고 플레이어와 장애물은 들이받는다.
- **행인:** `crowd.ts`가 인도와 공원 길에 PC 13명, 휴대폰 6명을 걷게 한다. 걸음, 뛰기, 웅크리기는 애니메이션 파일 없이 관절 각도표로 계산한다. 행인은 다치지 않는다. 겨냥한 곳에 사람이 있으면 총이 나가지 않고, 총소리와 폭발에는 웅크렸다가 달아난다. 이 규칙은 바꾸지 않는다.
- 들를 곳을 더하거나 고칠 때는 `stops.ts`의 `STOPS`를 고친다. 건물 입구는 `blender/map.py`의 `GATES`에 적으면 가장 가까운 벽에 붙고 `map.json`의 `stops`로 나간다.

### 지도와 모델

- 모델은 `site/blender/`의 Python 코드로 Blender에서 만들어 `public/boramae/*.bin`에 담는다(7-4절). `park.py`는 공원과 둘레 건물, `town.py`는 아파트 1층, 건물 입구, 자동차와 가로등, 동네 사람, `actors.py`는 로봇과 아이들, `hazards.py`는 장애물과 무인차 센서, `walkers.py`는 행인 8명이다. 다시 만들 때는 `sh blender/build.sh`를 실행하고 `src/game/assets.ts`의 `VERSION`을 올린다.
- 행인은 MakeHuman의 CC0 자료(npm 꾸러미 `ara3d-data` 1.4.0의 `assets`)로 만든 가상의 인물이다. 자료는 저장소에 넣지 않았고, `walkers.bin`을 다시 만들 때만 `build.sh`의 두 번째 인자로 폴더를 준다.
- 지도는 공원을 둘러싼 가로세로 1,040m다. Overture Maps 2026-12-16 자료(OpenStreetMap 포함, ODbL)로 길과 건물 950채를, Meta·World Resources Institute의 1m 나무 높이 자료(CC BY 4.0)로 나무를 놓는다. 페이지의 출처 표시를 지우지 않는다.
- `ground.webp`는 길, 광장, 물, `road.webp`는 차도(둘 다 무손실), `map.json`은 막힌 곳, 길, 나무, 간판 자리, `blender/park-map.json`은 건물 윤곽과 높이다. 땅의 높낮이는 넣지 않았다.
- S-Map(smap.seoul.go.kr)은 권리 보유 표시가 있어 모델을 가져오지 않는다.
- 지어낸 것: 아파트 1층 안쪽과 "하루네" 집, 건물 입구와 겉모습, 가게 간판, 돌봄교실. 학교는 이름을 적지 않는다.

### 코드와 기기

- `src/game/`: `GameScreen.tsx` 화면, 조작, 들를 곳 고르기, `game.ts` 진행과 사격, `stops.ts` 들를 곳, `route.ts` 길 찾기(A*), `enemies.ts` 로봇, `hazards.ts` 장애물과 조각, `traffic.ts` 무인차, `crowd.ts` 행인, `world.ts` 동네와 충돌, `shading.ts` 눈과 열화상, `effects.ts` 입자, `audio.ts` 효과음(파일 없음).
- 게임 파일(PC 약 4.4MB, 휴대폰 약 2.9MB)은 단추를 눌러야 받는다. 화면 폭 1024px 미만이나 터치 기기는 나무, 그림자, 번짐을 줄인다. 느릴 때 낮추는 방식은 7-4절에 있다. 멈췄거나 들를 곳을 고르는 동안은 화면을 가끔만 그린다.
- 걸음은 네 가지다(`game.ts`의 `SPEED`). 걷기 초속 4.5m, 빠르게 걷기 6m, 달리기 7m, 빠르게 달리기 9.5m이고, 하루와 함께면 조금 느리다. 빠르게 걷기(Q)와 빠르게 달리기(F)는 켜 두는 방식이며 휴대폰에서는 왼쪽 단추로 켠다. 달리기는 앞으로 갈 때만 되고, 쏘거나 조준하면 느려진다.
- 터치 단추는 `click`이 아니라 `pointerdown`으로 받는다(`GameScreen.tsx`의 `tap`). 한 손가락으로 걷는 동안 다른 손가락이 누르면 `click`이 오지 않기 때문이다. 열화상 단추는 총을 내린 곳에서도 보인다. 꺼져 있으면 흰 바탕에 "열화상 켜기", 켜져 있으면 노란 바탕에 "열화상 끄기"로 보인다.
- 마우스 잠금을 쓸 수 없으면 커서 움직임으로 돌아본다. WebGL이 꺼져 있으면 안내 문구를 보인다.

## 7-2. 서울 하늘 여행 (게임)

- 무대는 서울과 바로 주변 38km x 32km다. 2km 칸 304개로 나눠 `public/seoul/<열>_<행>.bin`에 담고, 날고 있는 곳 둘레(일반 3.4km, 경량 2km)만 받는다. 모두 합쳐 약 12MB다.
- 건물 48만 채, 길 23만 조각, 간판 9만 개는 Overture Maps 2026-12-16 자료(OpenStreetMap 포함)에서 가져온다. 건물 높이는 13.5%만 자료가 있고 나머지는 이웃 아파트, 넓이, 가게 수로 짐작한다. 땅 높이는 AWS Terrain Tiles를 다듬어 쓴다. 페이지의 출처 표시를 지우지 않는다.
- 간판에는 상호를 쓰지 않고 업종 24가지만 적는다. 명소 13곳, 여행자, 차, 사람, 나무는 `blender/seoul/models.py`로 만든다.
- 타는 생물 '나래'는 `blender/seoul/steed.py`가 만든다. 두루미의 색(흰 몸, 검은 날개 끝, 붉은 정수리)을 쓴 독자적인 생물이며 영화나 게임 속 생물의 이름과 모습을 쓰지 않는다. 몸과 날개막은 한 덩어리이고 뼈 26개로 움직인다. 녹화된 동작 없이 `src/seoul/steed.ts`가 상승, 가속, 활강, 선회와 바람에 맞춰 날갯짓과 꼬리, 목, 날개막의 흔들림을 계산한다.
- **드론:** `blender/seoul/drones.py`가 아홉 종류(레이싱, 날개형, 방제, 촬영, 기둥, 헬기형, 틸트로터, 택배, 행렬)와 모함, 호위를 `drones.bin`에 담는다. 실제 드론의 짜임(모터, 팔, 카메라, 착륙 다리, 상태등)을 따르되 특정 제품의 모양이나 상표는 쓰지 않는다. 프로펠러는 `prop2`, `prop3` 두 모델을 나눠 쓰고 `src/seoul/rotors.ts`가 모든 드론의 것을 세 번의 그리기로 처리한다. 모터 자리를 바꾸면 `drones.ts`의 `ROTORS`도 맞춘다. 여러 프로펠러로 뜨는 기체는 움직이는 쪽으로 기울고, 틸트로터는 달릴 때 프로펠러를 앞으로 눕힌다. 체력, 점수, 무리 구성은 `src/seoul/drones.ts`의 `KINDS`, `TRIP`(여행 중 무리)을, 단계별 무리는 `src/seoul/levels.ts`의 `LIST`를 고친다. 종류마다 `steer()`에 나는 방식, `attack()`에 쏘는 방식이 있다.
- **싸움 규칙:** 드론은 나래와 함께 움직이는 자리에서 날고, 탄은 쏜 순간의 나래를 겨누므로 돌거나 오르내리면 빗나간다. 불은 앞쪽 165m 안의 드론을 스스로 겨누고, 게이지가 0이 되면 45%까지 식어야 다시 나온다. 모함은 호위 넷이 남아 있는 동안 불이 통하지 않는다. 여행 중에는 체력이 0이 되어도 드론이 물러날 뿐 끝나지 않는다.
- **열 단계 도전:** 예전의 '하늘 지키기'를 대신한다. 단계마다 목적지 명소가 하나씩 있고, 앞 단계의 목적지가 다음 단계의 출발지다. 목적지 반경에 들어가면 화면 전환 없이 다음 단계가 시작되고, 하늘의 시각도 그 단계에 맞춰 흐른다. 난이도(무리, 체력, 탄 간격, 피해, 들이받기 간격과 빠르기)는 `levels.ts`의 `rules`에서 1단계와 10단계 값 사이를 고르게 나눈다. 단계 중에는 480m보다 높이 오르지 못하고, 지도에서 명소로 건너뛸 수 없다.
- **들이받기와 추락:** 모함과 호위를 뺀 드론 하나(8단계부터 둘)가 멈춰 떨면 빨간 원이 줄어들고, 다 줄면 돌진한다. 돌진하는 동안에는 조금만 방향을 꺾으므로 돌거나 오르내리면 빗나간다. 부딪히거나 체력이 0이 되면 `game.ts`의 `drop()`이 추락 장면(약 3초, 둘레에서 가장 높은 지붕에 내려앉음)을 보여 주고 단계를 끝낸다. 같은 단계부터 다시 하면 그 단계를 시작할 때의 점수로 돌아가고, 1단계부터 다시 시작할 수도 있다.
- 난이도는 모의 비행으로 맞췄다. 돌진을 본 뒤 0.5초 만에 비키는 조건에서 7단계까지는 대개 통과하고(여덟 번에 다섯 번 이상), 8~10단계는 절반이나 그보다 조금 적게 통과했다. 비키지 않고 쏘기만 하면 2단계부터 대부분 떨어진다.
- 불, 연기, 폭발, 탄은 `src/seoul/fire.ts`가 알갱이 최대 560개(경량 260개)를 한 번에 그린다. 최고 점수와 도달한 단계는 브라우저(`localStorage`의 `seoul-sky-run`, `seoul-sky-level`)에만 남는다. 미리보기 빌드는 `VITE_OPEN_LEVELS`로 모든 단계를 연다.
- 휴대폰에서 다른 손가락으로 나는 중에는 `click`이 오지 않는다. 비행 중 단추는 `SkyScreen.tsx`의 `tap()`이나 `Hold`로 만든다.
- 다시 만들 때는 `sh blender/seoul/build.sh <자료 폴더>`를 실행하고 `src/seoul/data.ts`의 `VERSION`을 올린다. `public/seoul/*`는 1년 동안 저장되므로 숫자를 올리지 않으면 예전 파일이 남는다.
- `src/seoul/`: `SkyScreen.tsx` 화면과 조작, `game.ts` 비행과 여행, `steed.ts` 나래의 움직임, `drones.ts` 드론과 싸움, `levels.ts` 열 단계의 목적지와 난이도, `rotors.ts` 프로펠러, `fire.ts` 불과 폭발, `city.ts` 칸 불러오기와 건물, 길, 간판, `life.ts` 차, 사람, 나무, 전철, 배, 분수, `sky.ts` 시각별 하늘과 빛, `shade.ts` 창문과 불빛 셰이더, `places.ts` 여행지 21곳과 코스 4개, `data.ts` 자료 풀기, `sound.ts` 소리.
- 시각은 1초에 48초씩 흐르고 아침, 낮, 노을, 밤으로 바로 바꿀 수 있다. 도장은 브라우저(`localStorage`)에만 남는다.
- 자료는 gzip으로 눌러 담고 브라우저의 `DecompressionStream`으로 푼다(Chrome 80, Safari 16.4, Firefox 113 이상).
- 처음에 받는 것은 PC 약 2.5MB, 휴대폰 약 1.6MB이고 둘레의 칸이 더해진다. 한 칸의 건물과 길은 아홉으로 나눠(`city.ts`의 `split`) 화면 밖의 것은 그리지 않는다. 느릴 때 낮추는 방식은 7-4절에 있다. WebGL이 꺼져 있으면 안내 문구를 보인다.

## 7-3. 너울 레이스 (게임)

- 무대는 지어낸 섬 도시 너울시다. 실제 지도 자료를 쓰지 않으므로 출처 표시가 없다. 도시, 차, 이름, 화면은 모두 새로 지었고 다른 게임이나 실제 자동차의 이름, 로고, 모양을 쓰지 않는다. 이 규칙은 바꾸지 않는다.
- **노는 방식:** 차고에서 차와 색을 고르고 자유 주행이나 경주로 나간다. 조개는 길에서 줍거나 드리프트, 점프, 아슬아슬하게 지나가기, 바람문 기록, 경주 상으로 모은다. 모은 조개로 차 일곱 대를 산다. 조개, 산 차, 색, 기록은 브라우저(`localStorage`의 `neoul-race`)에만 남는다. 실제 돈은 쓰지 않는다.
- **차와 코스:** 힘, 값, 상금, 상대 차는 `src/race/cars.ts`의 `CARS`, `COURSES`, `SHARE`를 고친다. 코스는 `map.ts`의 교차로 이름을 이은 고리이며 이어진 길이 없으면 오류가 난다.
- **지도:** `map.ts`의 `COAST`(해안선), `HILLS`(언덕), `NODES`(교차로), `ROADS`(길)로 땅 높이, 길, 건물 883채, 나무, 가로등 자리를 계산한다. 정해진 씨앗 값을 쓰므로 늘 같은 도시가 나온다. 지도 파일은 없다.
- **움직임:** `car.ts`가 가속, 옆 미끄러짐, 드리프트, 부스터, 점프, 벽과 나무 충돌을 계산한다. 상대 차도 같은 계산을 쓰고, 거리가 벌어지면 힘을 최대 7% 조절한다. 계산은 8.5ms 이하로 나눠 화면이 느려도 결과가 비슷하다.
- 코스 진행은 지난 자리 둘레에서만 찾으므로(`Track.follow`) 길을 가로질러도 건너뛰지 않는다. 벗어나면 돌아가기 단추가 나온다.
- 자유 주행에서만 다른 차가 다닌다(PC 18대, 휴대폰 9대). 도시에 사람은 두지 않는다.
- 자동차는 `blender/race/cars.py`로 만들어 `public/race/*.bin`(PC 약 0.5MB, 휴대폰 약 0.4MB)에 담는다. 다시 만들 때는 `sh blender/race/build.sh`를 실행하고 `src/race/models.ts`의 `VERSION`을 올린다. `public/race/*`는 1년 동안 저장된다. 건물, 바다, 하늘, 다리, 대관람차는 파일 없이 `world.ts`와 `sky.ts`가 그린다.
- `src/race/`: `RaceScreen.tsx` 화면과 조작, `game.ts` 진행과 경주, 상대 차, 카메라, `car.ts` 움직임, `map.ts` 지도와 코스, `world.ts` 도시, `sky.ts` 낮, 노을, 밤, `models.ts` 차 불러오기, `cars.ts` 차와 코스 값, `save.ts` 저장, `sound.ts` 소리(파일 없음).
- 휴대폰은 가속이 저절로 되고 왼쪽 막대로 방향을, 오른쪽 단추로 브레이크, 드리프트, 부스터를 쓴다. 달리는 중의 단추는 `tap()`이나 `Hold`로 만든다.
- 조개는 가까이 남아 있는 것만 그린다(PC 240m, 휴대폰 150m). 느릴 때 낮추는 방식은 7-4절에 있다. WebGL이 꺼져 있으면 안내 문구를 보인다.

## 7-4. 게임을 가볍게 하는 방법 (세 게임 공통)

- **모델 담기:** `blender/pack/pack.mjs`가 Blender의 `.glb`를 meshopt로 누르고 gzip으로 한 번 더 눌러 `.bin`으로 만든다. 세 `build.sh`가 마지막에 부른다. 좌표는 작은 모델 0.5mm, 큰 모델 2~8mm까지만 다듬어 모습이 바뀌지 않는다. 읽는 코드는 `src/lib/models.ts`다.
- **휴대폰용 모델:** 같은 스크립트가 면을 줄인 것을 `public/<게임>/lite/`에 만든다. 줄이는 비율은 `pack.mjs`의 `LITE`에 있고, 보라매 하원길은 `src/game/assets.ts`의 `LITE` 목록도 같이 고친다. `.glb` 없이 `node blender/pack/pack.mjs <게임>`만 실행하면 `lite/`만 다시 만든다. 그 뒤에는 게임마다 `VERSION`을 올린다.
- **자동 조절:** `src/lib/tuner.ts`가 노는 동안의 속도를 재어 42fps보다 느리면 한 단계, 21fps보다 느리면 두 단계 낮춘다. 단계별 해상도, 그림자, 보이는 거리는 게임마다 `game.ts`의 `LOOKS`에 있다. 휴대폰은 54fps 이상이 12초 이어지면 한 단계 되돌려 보고, 또 느려지면 그 판에서는 다시 올리지 않는다. 휴대폰이 찾은 단계는 `localStorage`의 `pace-boramae`, `pace-seoul`, `pace-race`에 적어 다음에 그 단계에서 시작한다.
- **120Hz 휴대폰:** 한 번 걸러 그려 초당 60장으로 맞춘다. 열과 배터리를 아끼기 위해서다.
- **넓은 바닥:** 보라매의 땅(2.4km)과 너울의 바다(14km)는 한 장이 아니라 잘게 나눈 면으로 만든다. 한 장이면 화면 크기에 따라 깊이 계산이 어긋나 가까운 바닥 위로 비친다. 자동 조절로 화면 배율이 바뀔 때 드러난다.
- `.bin`은 `DecompressionStream`으로 풀므로 세 게임 모두 Chrome 80, Safari 16.4, Firefox 113 이상이 필요하다.
- 잰 값(갤럭시 크기 화면, 한 장면에 그리는 삼각형 수): 보라매 집 앞 복도 35만에서 14만, 서울 도심 74만에서 36만, 너울 경주 출발선 96만에서 47만. 실제 휴대폰의 초당 화면 수는 아직 재지 못했다.

## 8. 진로

- 학과, 직업, 유형, 출처는 `src/lib/career.ts`에 적는다. 직업의 `majors`에 학과 id를 적으면 학과 화면과 직업 화면이 서로 이어진다. 예전 주소 `/career?major=<id>`는 `/career/majors/<id>`로 넘긴다. 내용을 고치면 `CHECKED`도 고친다.
- 대학 목록은 `src/content/departments.json`이다. 공공데이터포털 표준데이터(한국대학교육협의회, 2026-03-18 기준 2025년 자료)에서 폐과가 아닌 학과를 이름으로 묶었고 대학 389곳이 들어 있다. 학과 화면에서만 따로 받고, 화면은 `components/Schools.tsx`이다.
- 다시 만들 때는 두 자료를 JSON으로 받아 `scripts/build-departments.mjs`에 넣는다. 묶는 규칙도 그 파일에 있다. 내려받은 파일은 5만 건에서 잘리고 겹치는 줄이 많으므로 학교와 단과대학 이름으로 조회해 채운다. 의대 39곳, 약대 37곳, 수의대 10곳, 한의대 11곳이 나오는지로 확인한다.
- 직업의 `outlook`은 한국고용정보원 「2025~2035 정성적 일자리 전망」 사업보고서의 182개 직업 표(표 1-6)에서, `rate`는 같은 이름의 정보서 본문에서 옮긴다. 두 PDF는 keis.or.kr 연구결과물에 있다. 2027-01-02에 원문과 모두 대조했다.
- `outlook`은 2035년까지의 분류이고 `rate`는 2023~2033년 취업자 수 증감률이라 기간이 다르다. `rate`는 본문에 숫자가 적힌 직업만 적는다. 수의사, 요양보호사, 노무사처럼 숫자가 없는 직업은 비운다.
- 보고서가 다루지 않는 직업(AI와 공학, 사회복지사, 교사, 경찰, 소방 등)은 인력수급전망에서 직업군 방향을 확인했으면 `group`, 아니면 비워 둔다. 비우면 화면에도 확인하지 못했다고 나온다.
- 자격과 응시 조건은 국시원, 큐넷, 국가법령정보센터, 대학 모집요강에서 확인한다. 이름이 바뀌는 자격이 있으므로(2025년 식품기사가 식품안전기사로 바뀜) 해마다 다시 본다. 
- 학과의 소개와 배우는 과목은 직접 쓴 글이고 2027-01-02에 아래 자료와 대조했다. 커리어넷과 고용24 학과정보는 자동 열람을 받지 않아 쓰지 않았다.
  - 교육부 고시 「교사자격 취득을 위한 세부기준」 별표 3의 기본이수과목: 국어국문, 영어영문, 사학, 철학, 심리, 문헌정보, 관광, 교육 계열, 컴퓨터, 전기·전자, 기계, 화공, 재료, 건축, 환경, 수학, 물리, 화학, 생명, 식품영양, 조리, 간호, 음악, 연극영화, 체육
  - 한국고용정보원 「대학 전공별 경력가이드」(2025): 국어국문, 경영, 사회복지, 식품영양, 통계
  - 의료법 시행규칙의 국가시험 과목: 치의학, 한의학, 간호
  - 대학이 공개한 교육과정: 경제, 회계·세무, 법학, 행정, 경찰행정, 미디어, 심리, 인공지능, 정보보안, 반도체, 항공우주, 산업공학, 토목·도시, 소방방재, 의학, 약학, 수의학, 물리치료, 임상병리, 방사선, 시각디자인, 애니메이션. 한두 학교만 보았으므로 모든 학교가 같지는 않다.
  - 한국고용정보원 「2013 직업선택을 위한 학과정보」: 학과 소개 글. 오래된 책이라 자격과 시험은 이 책을 따르지 않는다.
- 대학 목록 자료에는 치의학과 한의학의 학석사 통합과정이 빠져 있어 `NOT_LISTED`에 안내를 적는다.
- 성격유형은 네 글자 16유형이다. 설명과 유형을 찾는 문장 열두 쌍은 `src/lib/sixteen.ts`에 있고 직접 썼다. MBTI는 마이어스 브릭스 재단의 상표이므로 화면 이름으로 쓰지 않고, 공식 문항이나 다른 사이트의 유형 별명을 옮기지 않는다. 공식 검사가 아니라는 안내를 지우지 않는다.
- 직업의 성격은 홀랜드의 여섯 흥미 점수로 적는다. 값은 미국 O*NET 30.3(CC BY 4.0)이고 출처 표시를 지우지 않는다.
- 유형별 질문과 추천 계산은 `src/lib/careerQuiz.ts`, 화면은 `components/CareerQuiz.tsx`이다. 질문 다섯 개 가운데 일감은 가운데 두 글자, 일하는 방식은 첫 글자, 보람은 마지막 글자에 따라 달라지고 길과 전망은 같다.
- 추천은 내 흥미 점수와 직업 점수의 상관계수에 일감 2.5, 길 0.25, 전망 0.2를 더해 다섯 개를 보여 준다. 내 흥미 점수는 글자마다 0.5에서 1점, 답마다 2점이다. 글자와 흥미의 짝은 마이어스 브릭스 컴퍼니 안내서(`SOURCES.bridge`)에 적힌 것만 쓴다.
- 직업이나 질문을 고치면 `node scripts/test-career.mjs`로 모든 답 조합을 확인한다.
- 답, 유형, 담은 직업은 `lib/careerPicks.ts`가 메모리에만 둔다. 저장하거나 보내지 않고 새로고침하면 사라진다.
- 메뉴 이름, 주소, 소개 글, 평면 그림은 `components/careerMenu.tsx`에 적는다. 소개 화면의 진로 부분도 여기서 읽는다.
- 진로 화면의 머리 모션은 `src/motion/career.ts`이고, 3D가 꺼진 곳에는 평면 그림이 나온다.

## 9. 배포와 자동 실행

| 워크플로 | 실행 시점 | 하는 일 |
| --- | --- | --- |
| `deploy-cloudflare` | master 푸시, 수동 | 빌드하고 본문을 미리 담아 www.thinkthenrun.com에 배포 |
| `deploy-pages` | master 푸시, 수동 | GitHub Pages에 복사본 배포 |
| `lighthouse-ci` | PR, 매주 화 05:00 KST | 공개 중인 사이트의 성능 측정. 기준 미달은 경고만 |

- master에 병합하면 사이트에 바로 공개된다.
- 글은 사람이 직접 추가한다. 글감 자동 수집과 AI 요약 초안은 2027-01-02에 삭제했고, 바뀐 글 구성에 맞춰 다시 만들 예정이다.
- 비밀값은 GitHub Secrets에만 둔다: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- 오류 추적(`VITE_SENTRY_DSN`)과 구글 애널리틱스(`VITE_GA_ID`)는 코드만 있다. 배포 워크플로가 값을 넘기지 않아 꺼져 있다.

### 방문자 통계

- Cloudflare Web Analytics를 쓴다. Cloudflare가 www 주소의 HTML을 보낼 때 측정 코드를 저절로 넣고 있다(2027-01-02 공개 화면에서 확인). 저장소에는 측정 코드가 없다. 직접 넣거나 Pages 프로젝트의 Metrics에서 또 켜면 겹칠 수 있으므로 하지 않는다.
- 숫자는 Cloudflare 대시보드의 Web Analytics에서 사이트를 골라 본다. 켜고 끄기와 유럽 방문자 제외는 그 화면의 Manage site에서 바꾼다.
- 브라우저가 아닌 요청에는 측정 코드가 붙지 않을 수 있다. `curl`로 확인할 때는 브라우저 User-Agent를 준다.
- 페이지별 조회와 방문, 들어온 사이트, 나라, 기기와 브라우저, 화면 속도를 본다. 화면 안에서 메뉴로 옮겨 가는 것도 주소가 바뀌면 센다.
- 쿠키와 브라우저 저장소를 쓰지 않고 IP 주소를 남기지 않는다. 그래서 같은 사람이 다시 왔는지는 알 수 없다.
- 게임은 게임 페이지를 연 수까지만 센다. 시작 단추를 눌렀는지는 세지 않는다. 광고 차단기를 쓰는 방문자는 빠질 수 있다.
- 기록은 지난 여섯 달까지 볼 수 있고, 7일이 지난 것은 약 10% 표본으로 줄여 남긴다.
- `public/_headers`의 HTML 응답에 `no-transform`을 넣으면 측정 코드가 들어가지 않는다. CSP를 더할 때는 `static.cloudflareinsights.com`과 `'self'`로 보내는 연결을 허용한다.

## 10. 검증

`site/`에서 실행한다.

```bash
npm ci
npm run build
for t in scripts/test-*.mjs; do node "$t" || break; done
python -m unittest discover -s coin-worker -p "test_*.py"
```

ESLint, Prettier, Vitest, Playwright 설정은 저장소에 없다.

## 11. 남은 일과 결정

- 실제 휴대폰에서 3D가 부드러운지 확인한다. 서울 하늘 여행은 그래픽카드가 있는 PC에서도 확인한다. 너울 레이스는 갤럭시에서 조작감과 속도를 확인한다.
- 문의 영역에 어떤 의뢰를 받고 싶은지 적는다.
- 모의매매 기록을 새로고침 뒤에도 남길지 정한다.
- 진로의 대학 목록과 직업 전망은 해마다 새 자료로 바꾼다.
- 글감 자동 수집을 지금 글 구성에 맞춰 다시 설계한다.
- 테스트넷 주문과 실거래는 승인 전까지 하지 않는다.
