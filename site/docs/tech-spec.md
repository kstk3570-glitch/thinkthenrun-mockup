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
| `/` | `pages/Home.tsx` | THINK에서 RUN으로 바뀌는 3D 막대, 입체 글자, 궤도 구슬, 서비스와 인사이트 소개, Tools 분류 8개로 가는 AI 도구 비교 |
| `/services` | `pages/Services.tsx` | 한줄모임초대 3D 초대장, 보라매 하원길 소개, 코인 실험실 3D 차트 |
| `/services/boramae` | `pages/Boramae.tsx` | 3D 데모게임 보라매 하원길 |
| `/services/coin-trading` | `pages/CoinTrading.tsx` | 실시간 차트, 매매전략 9가지, 백테스트, 모의매매 |
| `/ai-guide` | `pages/AiGuide.tsx` | 메뉴 이름은 Tools. 하려는 일별 도구 추천, 나머지 도구는 접어 둠 (`lib/tools.ts`) |
| `/ai-guide/skills` | `pages/Skills.tsx` | Three.js와 Blender용 Skill 10개(`lib/skills.ts`)와 플러그인, MCP 서버, 앱 등 18개(`lib/skill-extras.ts`). 처음 쓸 세 개만 펼치고 나머지는 접어 둠 |
| `/career` | `pages/Career.tsx` | 메뉴 이름은 진로. 학과 묶음 53개의 소개와 그 학과가 있는 대학 목록 |
| `/career/jobs` | `pages/CareerJobs.tsx` | 학과별 진로와 직업. 관심 직업을 세 개까지 담는다 |
| `/career/type` | `pages/CareerType.tsx` | 16유형을 고르고 질문 다섯 개에 답하면 직업 추천. 유형을 모르면 문장 열두 쌍. 후보 직업 점수표 |
| `/career/future` | `pages/CareerFuture.tsx` | 2035년 전망으로 고른 직업과 줄어드는 일 |
| `/insights` | `pages/Insights.tsx` | `content/insights.json`에 적은 글만 표시 |
| `/insights/:slug` | `pages/PostPage.tsx` | 글 본문. 목록에서 뺀 예전 글도 주소로 열린다 |
| `/insights/tools` | | `/ai-guide`로 이동 |
| 그 밖 | `pages/NotFound.tsx` | 안내 화면 |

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

### Tools와 Skill

- 도구는 `src/lib/tools.ts`의 `JOBS`에 적는다. `tools`는 바로 보이고 `more`는 "더 보기"로 접힌다. 분류를 더하면 소개 화면에도 나온다. 3D 모형은 `src/motion/tools.ts`에 따로 만든다.
- `/ai-guide?category=<id>`로 분류를 바로 연다. 예전 분류 이름은 `OLD_CATEGORY`가 새 이름으로 잇는다.
- Skill은 `src/lib/skills.ts`에 적는다. `STARTERS`에 든 세 개는 맨 위에 펼치고 나머지는 접는다.
- Three.js, Blender 묶음 밖의 것은 `src/lib/skill-extras.ts`의 `EXTRAS`에 적는다. 묶음은 Blender 연결, 도시·공간·얼굴, 모든 작업, 목소리·디자인·영상이다. 항목마다 종류(`kind`), 조심할 것(`watch`), 설치 명령, 라이선스를 적는다.
- 도구와 Skill을 고치면 확인한 날짜(`CHECKED`)도 고친다.

## 6. 코인 모의매매

- 공개 화면은 브라우저에서만 돈다. Binance 공개 시세(BTCUSDT, ETHUSDT)를 쓰고 실제 주문은 없다.
- 차트는 WebSocket으로 진행 중인 봉까지 그린다. 연결이 막히면 5초마다 조회한다.
- 매매 신호와 백테스트는 마감된 15분봉만 쓴다. 수수료 0.1%, 슬리피지 0.05%를 반영한다.
- 모의매매 기록은 새로고침하면 사라진다.
- 로컬 작업 프로세스는 `VITE_PAPER_WORKER=true`로 띄운 개발 서버에서만 연결된다. SQLite에 기록하고 처음 다섯 가지 전략만 계산한다.
- 상세 규칙은 [설계](coin-trading-design.md), 검증 내역과 남은 결정은 [구현 현황](coin-trading-status.md), TriCore와 MT5는 [안내](tricore-mt5-guide.md)에 있다.

## 7. 보라매 하원길 (데모게임)

- 모델은 `site/blender/`의 Python 코드로 Blender에서 만들어 `public/boramae/*.glb`에 담는다. 다시 만들 때는 `sh blender/build.sh`를 실행하고 `src/game/assets.ts`의 `VERSION`을 올린다.
- 지도는 Overture Maps 2026-12-16 자료(OpenStreetMap 포함, ODbL)에서 만든다. `ground.png`는 길, 광장, 물의 위치, `map.json`은 막힌 곳과 산책로, `blender/park-map.json`은 건물 윤곽이다. 페이지의 출처 표시를 지우지 않는다.
- 돌봄교실은 공원 관리사무소 자리에 지어낸 건물이다. 나무, 가로등, 자료가 없는 건물 높이는 짐작이다.
- `src/game/`: `GameScreen.tsx` 화면과 조작, `game.ts` 진행과 사격, `enemies.ts` 로봇, `world.ts` 공원과 충돌, `shading.ts` 눈과 열화상, `effects.ts` 입자, `audio.ts` 효과음(파일 없음).
- 게임 파일 약 5MB는 단추를 눌러야 받는다. 화면 폭 1024px 미만이나 터치 기기는 나무, 그림자, 번짐을 줄인다. 34fps보다 느리면 해상도와 번짐을 더 낮춘다.
- 마우스 잠금을 쓸 수 없으면 커서 움직임으로 돌아본다. WebGL이 꺼져 있으면 안내 문구를 보인다.

## 8. 진로

- 학과, 직업, 유형, 출처는 `src/lib/career.ts`에 적는다. 직업의 `majors`에 학과 id를 적으면 두 화면이 서로 이어진다. 내용을 고치면 `CHECKED`도 고친다.
- 대학 목록은 `src/content/departments.json`이다. 공공데이터포털 표준데이터(한국대학교육협의회, 2026-03-18 기준 2025년 자료)에서 폐과가 아닌 학과를 이름으로 묶었고 대학 389곳이 들어 있다. `/career`에서만 따로 받는다.
- 다시 만들 때는 두 자료를 JSON으로 받아 `scripts/build-departments.mjs`에 넣는다. 묶는 규칙도 그 파일에 있다. 내려받은 파일은 5만 건에서 잘리고 겹치는 줄이 많으므로 학교와 단과대학 이름으로 조회해 채운다. 의대 39곳, 약대 37곳, 수의대 10곳, 한의대 11곳이 나오는지로 확인한다.
- 직업의 `outlook`과 `rate`는 한국고용정보원 전망을 전한 보도에서 확인한 값만 적는다. 확인하지 못하면 비워 두고 화면에도 그렇게 나온다. AI와 공학 직업의 `group`은 직업군 방향만 확인했다는 뜻이다.
- 성격유형은 네 글자 16유형이다. 설명과 유형을 찾는 문장 열두 쌍은 `src/lib/sixteen.ts`에 있고 직접 썼다. MBTI는 마이어스 브릭스 재단의 상표이므로 화면 이름으로 쓰지 않고, 공식 문항이나 다른 사이트의 유형 별명을 옮기지 않는다. 공식 검사가 아니라는 안내를 지우지 않는다.
- 직업의 성격은 홀랜드의 여섯 흥미 점수로 적는다. 값은 미국 O*NET 30.3(CC BY 4.0)이고 출처 표시를 지우지 않는다.
- 유형별 질문과 추천 계산은 `src/lib/careerQuiz.ts`, 화면은 `components/CareerQuiz.tsx`이다. 질문 다섯 개 가운데 일감은 가운데 두 글자, 일하는 방식은 첫 글자, 보람은 마지막 글자에 따라 달라지고 길과 전망은 같다.
- 추천은 내 흥미 점수와 직업 점수의 상관계수에 일감 2.5, 길 0.25, 전망 0.2를 더해 다섯 개를 보여 준다. 내 흥미 점수는 글자마다 0.5에서 1점, 답마다 2점이다. 글자와 흥미의 짝은 마이어스 브릭스 컴퍼니 안내서(`SOURCES.bridge`)에 적힌 것만 쓴다.
- 직업이나 질문을 고치면 `node scripts/test-career.mjs`로 모든 답 조합을 확인한다.
- 답, 유형, 담은 직업은 `lib/careerPicks.ts`가 메모리에만 둔다. 저장하거나 보내지 않고 새로고침하면 사라진다.
- 네 화면의 머리 모션은 `src/motion/career.ts`이고, 3D가 꺼진 곳에는 평면 그림이 나온다.

## 9. 배포와 자동 실행

| 워크플로 | 실행 시점 | 하는 일 |
| --- | --- | --- |
| `deploy-cloudflare` | master 푸시, 수동 | 빌드해서 www.thinkthenrun.com에 배포 |
| `deploy-pages` | master 푸시, 수동 | GitHub Pages에 복사본 배포 |
| `lighthouse-ci` | PR, 매주 화 05:00 KST | 공개 중인 사이트의 성능 측정. 기준 미달은 경고만 |

- master에 병합하면 사이트에 바로 공개된다.
- 글은 사람이 직접 추가한다. 글감 자동 수집과 AI 요약 초안은 2027-01-02에 삭제했고, 바뀐 글 구성에 맞춰 다시 만들 예정이다.
- 비밀값은 GitHub Secrets에만 둔다: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- 방문 분석(`VITE_GA_ID`)과 오류 추적(`VITE_SENTRY_DSN`)은 코드만 있다. 배포 워크플로가 값을 넘기지 않아 꺼져 있다.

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

- 실제 휴대폰에서 3D가 부드러운지 확인한다.
- 문의 영역에 어떤 의뢰를 받고 싶은지 적는다.
- 모의매매 기록을 새로고침 뒤에도 남길지 정한다.
- 진로의 대학 목록과 직업 전망은 해마다 새 자료로 바꾼다.
- 글감 자동 수집을 지금 글 구성에 맞춰 다시 설계한다.
- 테스트넷 주문과 실거래는 승인 전까지 하지 않는다.
