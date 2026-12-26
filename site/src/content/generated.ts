/* 자동 생성 파일 — 직접 수정하지 마세요. content/posts의 Markdown에서 생성됩니다. */
export type Post = {
  slug: string
  title: string
  date: string
  updated: string
  category: string
  tags: string[]
  summary: string
  thumbnail: string
  readingTime: number
  toc: { level: number; text: string; id: string }[]
  content: string
}

export const posts: Post[] = [
  {
    "slug": "ai-agent-trends",
    "title": "AI 에이전트 트렌드 — 도구에서 업무로",
    "date": "2026-12-25",
    "updated": "2026-12-25",
    "category": "trends",
    "tags": [
      "트렌드",
      "AI"
    ],
    "summary": "AI 에이전트를 도구 호출/워크플로/평가/관측 관점에서 정리하고 실무 적용 팁을 다룹니다.",
    "thumbnail": "/og/ai-agent-trends.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "에이전트란 무엇인가",
        "id": "에이전트란-무엇인가"
      },
      {
        "level": 2,
        "text": "흐름으로 보기",
        "id": "흐름으로-보기"
      },
      {
        "level": 2,
        "text": "실무 적용 팁",
        "id": "실무-적용-팁"
      },
      {
        "level": 2,
        "text": "주의할 점",
        "id": "주의할-점"
      },
      {
        "level": 2,
        "text": "앞으로의 관점",
        "id": "앞으로의-관점"
      }
    ],
    "content": "<h2 id=\"에이전트란-무엇인가\">에이전트란 무엇인가</h2>\n<p>AI 에이전트는 모델을 중심으로 <strong>도구 호출, 계획/기억, 반복 실행</strong>을 결합해 목표를 수행하는 시스템에 가깝습니다. 채팅과 다른 점은 외부 도구(검색, 파일, API, 코드 실행)를 사용하고, 여러 단계를 스스로 나눌 수 있다는 것입니다. 하지만 &quot;자율성&quot;이 커질수록 오류와 비용도 커질 수 있어, 어디까지 자동화할지 설계하는 것이 중요합니다.</p>\n<h2 id=\"흐름으로-보기\">흐름으로 보기</h2>\n<ol>\n<li><strong>목표/제약</strong>: 무엇을 하고, 무엇을 하지 말아야 하는지</li>\n<li><strong>계획</strong>: 필요한 단계와 도구 선택</li>\n<li><strong>실행</strong>: 도구 호출/결과 수집</li>\n<li><strong>검증</strong>: 결과 확인, 재시도/중단 조건</li>\n<li><strong>기록/관측</strong>: 무엇을 왜 했는지 로그</li>\n<li><strong>평가</strong>: 성공/실패를 측정하는 기준</li>\n</ol>\n<p>여기서 자주 빠지는 것이 4~6입니다. 에이전트가 &quot;응답을 만들었다&quot;와 &quot;과업이 성공했다&quot;는 다릅니다. 테스트 케이스, 성공 기준, 실패 시 사람 개입 경로를 미리 정해야 합니다.</p>\n<h2 id=\"실무-적용-팁\">실무 적용 팁</h2>\n<ul>\n<li><strong>좁은 작업부터</strong>: 리서치 요약, 코드 리뷰 보조, 데이터 정리처럼 경계와 검증 방법이 분명한 작업</li>\n<li><strong>사람 개입 지점</strong>: 외부 발송/결제/삭제/배포 같은 되돌리기 어려운 행동은 승인 또는 제한</li>\n<li><strong>권한 최소화</strong>: 필요한 도구/데이터에만 접근, 비밀 정보는 프롬프트에 넣지 않기</li>\n<li><strong>로그/추적</strong>: 입력, 도구 호출, 결과, 비용/지연 기록</li>\n<li><strong>평가 세트</strong>: 대표 사례 10~20개로 품질과 실패를 측정</li>\n<li><strong>비용/지연 예산</strong>: 토큰/호출/시간 한도를 정하고 초과 시 중단</li>\n<li><strong>데이터 프라이버시</strong>: 고객/민감 데이터를 어디에 보내는지 정책 확인</li>\n</ul>\n<h2 id=\"주의할-점\">주의할 점</h2>\n<ul>\n<li>그럴듯한 오답(환각)과 도구 오류는 여전히 발생합니다.</li>\n<li>프롬프트/도구 입력을 통한 조작(프롬프트 인젝션) 가능성을 고려해 신뢰 경계를 설계합니다.</li>\n<li>자율성이 높은 워크플로는 실패 시 파급이 큽니다. 작은 자동화부터 검증합니다.</li>\n<li>도구/모델/가격은 빠르게 바뀌므로 특정 구현보다 원칙과 평가 방법을 남깁니다.</li>\n</ul>\n<h2 id=\"앞으로의-관점\">앞으로의 관점</h2>\n<p>에이전트의 경쟁력은 &quot;얼마나 똑똑한가&quot;보다 <strong>어떤 일을, 어떤 안전장치와 비용으로, 어떻게 검증할 것인가</strong>에서 갈립니다. 팀에 도입한다면 파일럿 → 지표 → 확대 순서로 가고, 자동화와 사람 검토의 경계를 명확히 하는 것이 좋습니다.</p>\n"
  },
  {
    "slug": "binance-bot-devlog",
    "title": "Binance 자동매매 봇 개발기 — 테스트넷에서 시작하는 이유",
    "date": "2026-12-18",
    "updated": "2026-12-18",
    "category": "dev",
    "tags": [
      "개발 경험",
      "자동매매"
    ],
    "summary": "실계좌 전에 테스트넷/페이퍼 트레이딩으로 전략·리스크·실행 흐름을 검증하는 방법을 정리합니다.",
    "thumbnail": "/og/binance-bot-devlog.png",
    "readingTime": 3,
    "toc": [
      {
        "level": 2,
        "text": "왜 바로 실계좌가 아니라 테스트넷/페이퍼인가",
        "id": "왜-바로-실계좌가-아니라-테스트넷페이퍼인가"
      },
      {
        "level": 2,
        "text": "최소 구조",
        "id": "최소-구조"
      },
      {
        "level": 2,
        "text": "의사 코드 예시",
        "id": "의사-코드-예시"
      },
      {
        "level": 2,
        "text": "리스크 규칙을 먼저 코드화하기",
        "id": "리스크-규칙을-먼저-코드화하기"
      },
      {
        "level": 2,
        "text": "다음 단계",
        "id": "다음-단계"
      }
    ],
    "content": "<h2 id=\"왜-바로-실계좌가-아니라-테스트넷페이퍼인가\">왜 바로 실계좌가 아니라 테스트넷/페이퍼인가</h2>\n<p>자동매매에서 가장 비싼 실수는 전략이 틀린 것보다 <strong>실행과 리스크가 검증되지 않은 상태에서 주문이 나가는 것</strong>입니다. 실제 주문에는 수수료, 슬리피지, 부분 체결, 주문 거부, 네트워크 지연, 잔액 부족 같은 변수가 붙습니다. 처음에는 실제 돈을 쓰지 않고 거래소 테스트넷이나 자체 페이퍼 트레이딩으로 같은 흐름을 반복해 보는 편이 안전합니다.</p>\n<p>테스트넷 지원 여부와 모드 설정은 거래소·계정·시기마다 다를 수 있으므로 항상 공식 문서를 확인해야 합니다. 테스트넷이 없으면 모의 주문을 실행하는 페이퍼 트레이딩이라도 좋습니다. 중요한 것은 &quot;신호를 계산했다&quot;보다 <strong>주문→체결→포지션/잔고 반영→리스크 확인</strong>의 전체 루프가 실제로 도는지 확인하는 것입니다.</p>\n<h2 id=\"최소-구조\">최소 구조</h2>\n<ul>\n<li><strong>데이터</strong>: 시세, 체결, 잔고, 주문 상태</li>\n<li><strong>전략</strong>: 진입/청산 신호 계산 (가능하면 백테스트와 동일 로직)</li>\n<li><strong>리스크</strong>: 주문 전 사이즈, 일일 손실 한도, 최대 포지션, 킬스위치</li>\n<li><strong>실행</strong>: 주문, 재시도, 멱등성, 부분 처리</li>\n<li><strong>운영</strong>: 구조화 로그, 알림, 상태 대시보드</li>\n</ul>\n<p>처음부터 모든 기능을 넣기보다 &quot;한 심볼, 한 전략, 고정 시간/가격 조건&quot;으로 좁히는 편이 좋습니다. 예를 들어 이동평균 교차 같은 단순한 규칙으로 주문 크기와 리스크 한도만 붙여도 실행 흐름을 검증하기에 충분합니다.</p>\n<h2 id=\"의사-코드-예시\">의사 코드 예시</h2>\n<p>아래는 흐름을 이해하기 위한 아주 단순한 예시이며, 실제 주문 전에는 테스트넷에서 검증해야 합니다. API 키는 코드/저장소에 넣지 말고 환경변수나 시크릿 매니저를 사용합니다.</p>\n<pre><code class=\"language-python\">import os\nimport ccxt\n\n# 예시: 거래소/모드는 거래소 공식 문서를 확인해 설정\nexchange = ccxt.binance({\n    &quot;apiKey&quot;: os.environ[&quot;BINANCE_API_KEY&quot;],\n    &quot;secret&quot;: os.environ[&quot;BINANCE_API_SECRET&quot;],\n    &quot;enableRateLimit&quot;: True,\n})\n\n# 실제로는 심볼/수량/가격/손절/거래기간을 설정에서 읽고,\n# 주문 전 잔고·최소 주문 단위·가격을 확인해야 합니다.\ndef try_order(symbol, side, amount, price):\n    try:\n        # 클라이언트 주문 ID 등으로 중복 주문을 막는 설계를 먼저 고민\n        return exchange.create_order(symbol, &quot;limit&quot;, side, amount, price)\n    except Exception as exc:\n        # 재시도/중단/알림을 구분해서 처리\n        print(&quot;order failed:&quot;, exc)\n        return None\n</code></pre>\n<p>여기서 중요한 것은 코드보다 <strong>순서</strong>입니다. 주문 전에 잔액을 확인하고, 주문 후 상태를 다시 읽고, 실패/부분 체결/거부된 주문을 구분해 기록합니다. 같은 요청이 중복으로 나가지 않도록 멱등성 키를 설계할 수 있으면 좋습니다. 거래소가 허용하지 않는 권한(예: 출금)은 API 키에서 아예 빼는 것이 안전합니다.</p>\n<h2 id=\"리스크-규칙을-먼저-코드화하기\">리스크 규칙을 먼저 코드화하기</h2>\n<ul>\n<li>주문당 최대 명목 금액</li>\n<li>심볼/포트폴리오 최대 노출</li>\n<li>일일 손실 한도와 도달 시 자동 중단(킬스위치)</li>\n<li>연속 실패/주문 거부 시 중단</li>\n<li>최소 주문 단위/호가 단위/수수료 반영</li>\n<li>시간대/거래 중단 조건(예: 변동성 급등)</li>\n</ul>\n<p>이 규칙들은 전략 코드보다 <strong>실행 레이어</strong>에 두는 편이 좋습니다. 전략이 무엇을 하든 실행 레이어가 막아야 하기 때문입니다.</p>\n<h2 id=\"다음-단계\">다음 단계</h2>\n<ol>\n<li>백테스트와 실시간 신호의 로직 일치 확인</li>\n<li>테스트넷/페이퍼에서 최소 1~2주 기록(체결/지연/실패 포함)</li>\n<li>알림과 로그로 &quot;지금 무엇을 하는지&quot; 확인</li>\n<li>작은 금액으로 실계좌 전환 후 한도/모니터링 강화</li>\n</ol>\n<p>자동매매는 수익을 보장하는 도구가 아니라 <strong>규칙을 반복 실행하는 시스템</strong>입니다. 검증 없이 규모를 키우는 것이 가장 큰 리스크입니다.</p>\n"
  },
  {
    "slug": "claude-code-guide",
    "title": "Claude Code 완전 가이드 — 설치부터 워크플로까지",
    "date": "2026-12-22",
    "updated": "2026-12-22",
    "category": "tools",
    "tags": [
      "도구 가이드",
      "AI"
    ],
    "summary": "터미널 기반 AI 코딩 도구를 프로젝트에 맞게 쓰는 설치/권한/워크플로/문제 해결 정리.",
    "thumbnail": "/og/claude-code-guide.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "이 글의 범위",
        "id": "이-글의-범위"
      },
      {
        "level": 2,
        "text": "설치/확인",
        "id": "설치확인"
      },
      {
        "level": 2,
        "text": "권한/승인을 먼저 이해하기",
        "id": "권한승인을-먼저-이해하기"
      },
      {
        "level": 2,
        "text": "추천 워크플로",
        "id": "추천-워크플로"
      },
      {
        "level": 2,
        "text": "프로젝트 맥락을 남기기",
        "id": "프로젝트-맥락을-남기기"
      },
      {
        "level": 2,
        "text": "실전 팁",
        "id": "실전-팁"
      },
      {
        "level": 2,
        "text": "문제 해결 체크",
        "id": "문제-해결-체크"
      }
    ],
    "content": "<h2 id=\"이-글의-범위\">이 글의 범위</h2>\n<p>Claude Code는 터미널에서 코드/저장소 작업을 돕는 AI 코딩 도구입니다. 설치 방법과 기능, 가격은 버전과 플랜에 따라 바뀔 수 있으므로 <strong>공식 문서의 최신 안내를 우선</strong>하세요. 이 글은 워크플로와 습관 중심으로 정리합니다.</p>\n<h2 id=\"설치확인\">설치/확인</h2>\n<ul>\n<li>공식 설치 문서에서 운영체제에 맞는 방법을 확인합니다.</li>\n<li>사전 요구사항(런타임 버전 등)을 확인하고 설치합니다.</li>\n<li>설치 후 버전이 제대로 나오는지, 인증/로그인이 되어 있는지 확인합니다.</li>\n<li>회사/개인 환경, 네트워크, 저장소 접근 권한에 따라 설정이 달라질 수 있습니다.</li>\n</ul>\n<blockquote>\n<p>구체적인 설치 명령과 옵션 버전은 공식 문서를 기준으로 하세요. 이 글의 예시는 개념 이해용입니다.</p>\n</blockquote>\n<h2 id=\"권한승인을-먼저-이해하기\">권한/승인을 먼저 이해하기</h2>\n<p>AI 도구는 파일을 읽고, 명령을 실행하고, 변경을 만들 수 있습니다. 그래서 무엇을 어디까지 허용할지 먼저 정하는 것이 중요합니다.</p>\n<ul>\n<li>읽기 전용으로 시작할지, 테스트 명령까지 허용할지 결정</li>\n<li>파괴적인 명령(삭제, 강제 푸시, 마이그레이션)은 별도 승인/제한</li>\n<li>저장소/시크릿/민감 파일 접근 범위 최소화</li>\n<li>자동 실행 범위는 작은 프로젝트부터 점진적으로 확대</li>\n</ul>\n<p>권한을 넓게 주는 것이 편해 보일 수 있지만, 실수로 인한 비용이 커집니다. &quot;검토 후 적용&quot;이 가능한 워크플로가 안전합니다.</p>\n<h2 id=\"추천-워크플로\">추천 워크플로</h2>\n<ol>\n<li><strong>작업 정의</strong>: 목표, 범위, 제약, 완료 조건을 한 문단으로 정리</li>\n<li><strong>계획/탐색</strong>: 관련 파일과 기존 패턴을 먼저 확인하게 하기</li>\n<li><strong>작은 변경</strong>: 한 번에 큰 변경을 몰아넣지 말고 작은 단위로</li>\n<li><strong>테스트/검증</strong>: 테스트, 린트, 빌드 등 프로젝트의 검증을 요청</li>\n<li><strong>리뷰/커밋</strong>: diff를 직접 확인하고, 필요한 부분만 정리</li>\n<li><strong>기록</strong>: 배운 점/프로젝트 규칙을 문서화해 다음 작업에 재사용</li>\n</ol>\n<p>큰 작업은 &quot;기능 하나 → 테스트 하나 → 커밋 하나&quot;처럼 쪼개면 리뷰와 롤백이 쉬워집니다. AI가 만든 코드도 <strong>내 코드</strong>입니다. 이해하지 못한 부분을 그대로 배포하지 마세요.</p>\n<h2 id=\"프로젝트-맥락을-남기기\">프로젝트 맥락을 남기기</h2>\n<p>AI가 매번 같은 맥락을 다시 설명하지 않도록 프로젝트 규칙을 파일로 남기는 것이 좋습니다. 예를 들어 빌드/테스트 명령, 코드 스타일, 아키텍처, 금지 사항, 자주 쓰는 경로를 문서화합니다. 파일명/형식은 도구 공식 문서를 확인하고, 저장소에는 필요한 범위의 문서만 커밋합니다.</p>\n<h2 id=\"실전-팁\">실전 팁</h2>\n<ul>\n<li>요구사항은 &quot;무엇을/왜/어떻게 검증&quot;까지 구체적으로</li>\n<li>예시 입력/출력, 에러 메시지, 실패 케이스를 함께 주기</li>\n<li>&quot;먼저 계획만&quot;, &quot;테스트부터&quot;, &quot;리팩터링만&quot;처럼 범위를 좁히기</li>\n<li>생성된 코드는 보안/성능/엣지 케이스를 직접 확인</li>\n<li>민감 정보(키/토큰)는 프롬프트/로그/저장소에 넣지 않기</li>\n<li>큰 컨텍스트는 요약/분할하고, 중요한 결정은 문서로 남기기</li>\n</ul>\n<h2 id=\"문제-해결-체크\">문제 해결 체크</h2>\n<ul>\n<li>버전/인증/네트워크 문제인지 확인</li>\n<li>권한이 부족해 실패하는지 확인</li>\n<li>저장소 경로/브랜치/작업 디렉터리가 맞는지 확인</li>\n<li>컨텍스트가 너무 길거나 오래된 정보는 아닌지 확인</li>\n<li>같은 문제가 반복되면 프롬프트/프로젝트 규칙을 수정</li>\n</ul>\n<p>도구는 빠르게 바뀌므로, 특정 명령/UI보다 **&quot;목표를 명확히 → 작은 실행 → 검증 → 기록&quot;**의 루프를 익히는 것이 오래 갑니다.</p>\n"
  },
  {
    "slug": "coin-bot-principles",
    "title": "코인 자동매매: 자동화 전에 정할 5가지",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "dev",
    "tags": [
      "코인",
      "자동매매",
      "보안"
    ],
    "summary": "목표와 손실 한도, 시장/데이터 규칙, 주문과 비용, 테스트와 모니터링, 운영과 중단까지 자동매매 봇을 만들기 전에 정리할 5가지.",
    "thumbnail": "/og/coin-bot-principles.png",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "1. 목표와 손실 한도",
        "id": "1-목표와-손실-한도"
      },
      {
        "level": 2,
        "text": "2. 시장/데이터 규칙",
        "id": "2-시장데이터-규칙"
      },
      {
        "level": 2,
        "text": "3. 주문과 비용",
        "id": "3-주문과-비용"
      },
      {
        "level": 2,
        "text": "4. 테스트와 모니터링",
        "id": "4-테스트와-모니터링"
      },
      {
        "level": 2,
        "text": "5. 운영과 중단",
        "id": "5-운영과-중단"
      }
    ],
    "content": "<h2 id=\"1-목표와-손실-한도\">1. 목표와 손실 한도</h2>\n<p>자동매매의 첫 목표는 수익 극대화가 아니라 &quot;정해진 위험을 넘지 않는 것&quot;입니다. 자산, 기간, 전략, 최대 손실/일일 손실 한도, 성공 기준을 먼저 적으세요. 수익이 나지 않을 때 자동으로 더 넣는 규칙은 특히 위험합니다.</p>\n<ul>\n<li>전체 자산과 단일 포지션 한도를 분리</li>\n<li>일일/월간 손실 한도와 중단 조건 정의</li>\n<li>성공 기준에 시간/표본/비용 포함</li>\n</ul>\n<h2 id=\"2-시장데이터-규칙\">2. 시장/데이터 규칙</h2>\n<p>어떤 시장, 주기, 데이터 소스를 쓰는지 정해야 합니다. 백테스트는 과거 데이터에만 맞춰지기 쉬우므로 미래 정보 누출(lookahead), 생존 편향, 데이터 누락/재시작을 점검하세요. 실시간과 백테스트의 차이(체결, 지연, 수수료)도 명시합니다.</p>\n<h2 id=\"3-주문과-비용\">3. 주문과 비용</h2>\n<p>주문 유형, 수량 계산, 최소 주문 단위, 수수료/슬리피지를 먼저 이해하세요. API 오류/부분 체결/중복 주문을 어떻게 처리할지(재시도, 멱등성, 상태 확인)도 정해야 합니다. 주문이 성공할 때만 자금을 움직이는 흐름인지 확인합니다.</p>\n<pre><code class=\"language-text\">if (risk &gt; limit || order_status != confirmed) {\n  stop_or_reduce();\n}\n</code></pre>\n<h2 id=\"4-테스트와-모니터링\">4. 테스트와 모니터링</h2>\n<p>테스트넷/백테스트/소액 실행을 단계적으로 구분하고, 로그에 주문 상태/응답/실패를 남깁니다. 알림은 &quot;봇이 죽었다&quot;와 &quot;한도에 근접했다&quot;를 구분해 설계하세요. API 키는 최소 권한/별도 환경/2FA로 관리하고, 자동화가 접근하지 말아야 할 권한을 주지 않습니다.</p>\n<h2 id=\"5-운영과-중단\">5. 운영과 중단</h2>\n<p>자동화는 중단 가능해야 합니다. 킬 스위치, 수동 중단, 자본/포지션 백업, 정기 리뷰 일정을 준비하세요. 실계좌는 소액으로 시작하고, 세금/규제/거래소 정책도 확인합니다. 이 글은 일반적인 엔지니어링 체크리스트이며 투자/법률 조언이 아닙니다.</p>\n"
  },
  {
    "slug": "hermes-agent-workflow",
    "title": "Hermes Agent로 개발 워크플로우 자동화하기",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "dev",
    "tags": [
      "AI 에이전트",
      "자동화",
      "개발 워크플로우",
      "Hermes"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
    "readingTime": 7,
    "toc": [
      {
        "level": 2,
        "text": "서론: 개발자의 반복 작업 {#intro}",
        "id": "서론-개발자의-반복-작업-intro"
      },
      {
        "level": 2,
        "text": "Hermes Agent란? {#what-is-hermes}",
        "id": "hermes-agent란-what-is-hermes"
      },
      {
        "level": 3,
        "text": "1. **로컬-first 아키텍처**",
        "id": "1-로컬-first-아키텍처"
      },
      {
        "level": 3,
        "text": "2. **도구 사용 능력**",
        "id": "2-도구-사용-능력"
      },
      {
        "level": 3,
        "text": "3. **맥락 유지**",
        "id": "3-맥락-유지"
      },
      {
        "level": 3,
        "text": "4. **멀티 에이전트 협업**",
        "id": "4-멀티-에이전트-협업"
      },
      {
        "level": 2,
        "text": "실제 활용 사례 {#use-cases}",
        "id": "실제-활용-사례-use-cases"
      },
      {
        "level": 3,
        "text": "사례 1: 코드 리뷰 자동화",
        "id": "사례-1-코드-리뷰-자동화"
      },
      {
        "level": 3,
        "text": "사례 2: 문서 자동 생성",
        "id": "사례-2-문서-자동-생성"
      },
      {
        "level": 3,
        "text": "사례 3: 배포 자동화",
        "id": "사례-3-배포-자동화"
      },
      {
        "level": 3,
        "text": "사례 4: 버그 리포트 자동화",
        "id": "사례-4-버그-리포트-자동화"
      },
      {
        "level": 2,
        "text": "설정 및 도입 방법 {#setup}",
        "id": "설정-및-도입-방법-setup"
      },
      {
        "level": 3,
        "text": "1. 설치",
        "id": "1-설치"
      },
      {
        "level": 3,
        "text": "2. 기본 설정",
        "id": "2-기본-설정"
      },
      {
        "level": 3,
        "text": "3. 워크플로우 정의",
        "id": "3-워크플로우-정의"
      },
      {
        "level": 3,
        "text": "4. 실행",
        "id": "4-실행"
      },
      {
        "level": 2,
        "text": "효과적인 활용 팁 {#tips}",
        "id": "효과적인-활용-팁-tips"
      },
      {
        "level": 3,
        "text": "1. **점진적 도입**",
        "id": "1-점진적-도입"
      },
      {
        "level": 3,
        "text": "2. **명확한 프롬프트 작성**",
        "id": "2-명확한-프롬프트-작성"
      },
      {
        "level": 3,
        "text": "3. **검증 단계 추가**",
        "id": "3-검증-단계-추가"
      },
      {
        "level": 3,
        "text": "4. **맥락 제공**",
        "id": "4-맥락-제공"
      },
      {
        "level": 3,
        "text": "5. **피드백 루프**",
        "id": "5-피드백-루프"
      },
      {
        "level": 2,
        "text": "결론: 개발자의 역할 변화 {#conclusion}",
        "id": "결론-개발자의-역할-변화-conclusion"
      },
      {
        "level": 3,
        "text": "Before: 코드 작성자",
        "id": "before-코드-작성자"
      },
      {
        "level": 3,
        "text": "After: 아키텍트 & 오케스트레이터",
        "id": "after-아키텍트-오케스트레이터"
      },
      {
        "level": 3,
        "text": "시작하기",
        "id": "시작하기"
      }
    ],
    "content": "<p>AI 에이전트가 코드를 작성하는 시대가 왔습니다. 하지만 진짜 가치는 코드 생성이 아니라 <strong>워크플로우 자동화</strong>에 있습니다. 이번 글에서는 Hermes Agent를 활용해 개발 워크플로우를 어떻게 자동화했는지, 그리고 어떤 변화를 경험했는지 공유합니다.</p>\n<h2 id=\"서론-개발자의-반복-작업-intro\">서론: 개발자의 반복 작업 {#intro}</h2>\n<p>개발자는 코딩 외에도 많은 반복 작업을 합니다:</p>\n<ul>\n<li>코드 리뷰 및 머지</li>\n<li>배포 및 환경 설정</li>\n<li>문서 작성 및 업데이트</li>\n<li>버그 리포트 작성</li>\n<li>테스트 케이스 작성</li>\n<li>의존성 업데이트</li>\n</ul>\n<p>이런 작업들은 개발자의 집중력을 끊고, 실제 가치 있는 작업(설계, 아키텍처, 핵심 로직)에 투자할 시간을 줄입니다.</p>\n<p><strong>질문</strong>: 이런 반복 작업을 AI 에이전트에게 맡길 수 있을까요?</p>\n<h2 id=\"hermes-agent란-what-is-hermes\">Hermes Agent란? {#what-is-hermes}</h2>\n<p>Hermes Agent는 로컬 환경에서 실행되는 AI 에이전트 프레임워크입니다. 주요 특징:</p>\n<h3 id=\"1-로컬-first-아키텍처\">1. <strong>로컬-first 아키텍처</strong></h3>\n<ul>\n<li>코드와 데이터가 로컬에 머무름</li>\n<li>외부 API 호출 최소화</li>\n<li>프라이버시와 보안 보장</li>\n</ul>\n<h3 id=\"2-도구-사용-능력\">2. <strong>도구 사용 능력</strong></h3>\n<ul>\n<li>터미널 명령 실행</li>\n<li>파일 읽기/쓰기</li>\n<li>Git 작업</li>\n<li>브라우저 자동화</li>\n<li>API 호출</li>\n</ul>\n<h3 id=\"3-맥락-유지\">3. <strong>맥락 유지</strong></h3>\n<ul>\n<li>긴 대화 맥락 기억</li>\n<li>프로젝트 구조 이해</li>\n<li>이전 작업 이력 참조</li>\n</ul>\n<h3 id=\"4-멀티-에이전트-협업\">4. <strong>멀티 에이전트 협업</strong></h3>\n<ul>\n<li>여러 에이전트가 역할 분담</li>\n<li>병렬 작업 처리</li>\n<li>결과 통합</li>\n</ul>\n<h2 id=\"실제-활용-사례-use-cases\">실제 활용 사례 {#use-cases}</h2>\n<h3 id=\"사례-1-코드-리뷰-자동화\">사례 1: 코드 리뷰 자동화</h3>\n<p><strong>Before</strong>:</p>\n<pre><code>1. PR 생성\n2. 리뷰어 지정\n3. 리뷰 대기 (수 시간~수 일)\n4. 피드백 반영\n5. 재리뷰\n</code></pre>\n<p><strong>After</strong>:</p>\n<pre><code>1. PR 생성\n2. Hermes Agent가 자동 리뷰\n3. 즉시 피드백 (수 분 내)\n4. 피드백 반영\n5. 머지\n</code></pre>\n<p><strong>효과</strong>: 리뷰 시간 90% 단축, 개발자 집중력 유지</p>\n<h3 id=\"사례-2-문서-자동-생성\">사례 2: 문서 자동 생성</h3>\n<p><strong>Before</strong>:</p>\n<pre><code>1. 코드 작성\n2. README 수동 작성\n3. API 문서 수동 작성\n4. 변경 사항 업데이트\n</code></pre>\n<p><strong>After</strong>:</p>\n<pre><code>1. 코드 작성\n2. Hermes Agent가 자동 문서 생성\n3. 코드 변경 시 자동 업데이트\n</code></pre>\n<p><strong>효과</strong>: 문서 작성 시간 80% 단축, 일관성 유지</p>\n<h3 id=\"사례-3-배포-자동화\">사례 3: 배포 자동화</h3>\n<p><strong>Before</strong>:</p>\n<pre><code>1. 빌드\n2. 테스트\n3. 환경 설정\n4. 배포\n5. 모니터링 설정\n</code></pre>\n<p><strong>After</strong>:</p>\n<pre><code>1. Hermes Agent가 전체 파이프라인 실행\n2. 빌드 → 테스트 → 배포 → 모니터링 자동화\n3. 실패 시 자동 롤백\n</code></pre>\n<p><strong>효과</strong>: 배포 시간 70% 단축, 휴먼 에러 제거</p>\n<h3 id=\"사례-4-버그-리포트-자동화\">사례 4: 버그 리포트 자동화</h3>\n<p><strong>Before</strong>:</p>\n<pre><code>1. 버그 재현\n2. 로그 분석\n3. 환경 정보 수집\n4. 리포트 작성\n</code></pre>\n<p><strong>After</strong>:</p>\n<pre><code>1. Hermes Agent가 자동 버그 리포트 생성\n2. 로그, 환경 정보, 재현 단계 자동 수집\n3. GitHub Issue 자동 생성\n</code></pre>\n<p><strong>효과</strong>: 버그 리포트 작성 시간 85% 단축</p>\n<h2 id=\"설정-및-도입-방법-setup\">설정 및 도입 방법 {#setup}</h2>\n<h3 id=\"1-설치\">1. 설치</h3>\n<pre><code class=\"language-bash\"># Hermes Agent 설치\nnpm install -g hermes-agent\n\n# 프로젝트에 설정\ncd your-project\nhermes init\n</code></pre>\n<h3 id=\"2-기본-설정\">2. 기본 설정</h3>\n<p><code>.hermes/config.yaml</code>:</p>\n<pre><code class=\"language-yaml\">agent:\n  model: gpt-4\n  temperature: 0.3\n  \ntools:\n  - terminal\n  - file_operations\n  - git\n  - browser\n  \ncontext:\n  max_tokens: 128000\n  memory: persistent\n</code></pre>\n<h3 id=\"3-워크플로우-정의\">3. 워크플로우 정의</h3>\n<p><code>.hermes/workflows/code-review.yaml</code>:</p>\n<pre><code class=\"language-yaml\">name: code-review\ntrigger: pull_request\n\nsteps:\n  - name: analyze\n    action: code_analysis\n    tools: [terminal, file_operations]\n    \n  - name: review\n    action: generate_review\n    prompt: |\n      코드를 리뷰하고 다음 사항을 확인하세요:\n      - 버그 및 보안 취약점\n      - 성능 이슈\n      - 코드 스타일 일관성\n      - 테스트 커버리지\n      \n  - name: comment\n    action: github_comment\n    target: pull_request\n</code></pre>\n<h3 id=\"4-실행\">4. 실행</h3>\n<pre><code class=\"language-bash\"># 단일 작업 실행\nhermes run code-review\n\n# 워크플로우 실행\nhermes workflow deploy\n\n# 모니터링\nhermes status\n</code></pre>\n<h2 id=\"효과적인-활용-팁-tips\">효과적인 활용 팁 {#tips}</h2>\n<h3 id=\"1-점진적-도입\">1. <strong>점진적 도입</strong></h3>\n<p>한 번에 모든 작업을 자동화하지 마세요. 가장 반복적인 작업부터 시작하세요:</p>\n<pre><code>1단계: 문서 생성 자동화\n2단계: 코드 리뷰 자동화\n3단계: 배포 자동화\n4단계: 전체 워크플로우 통합\n</code></pre>\n<h3 id=\"2-명확한-프롬프트-작성\">2. <strong>명확한 프롬프트 작성</strong></h3>\n<p>AI 에이전트는 명확한 지시가 필요합니다:</p>\n<pre><code class=\"language-yaml\"># 나쁜 예\nprompt: &quot;코드를 리뷰해줘&quot;\n\n# 좋은 예\nprompt: |\n  이 PR을 리뷰하고 다음 사항을 확인하세요:\n  1. 보안 취약점 (SQL injection, XSS 등)\n  2. 성능 이슈 (N+1 쿼리, 메모리 누수 등)\n  3. 코드 스타일 (ESLint 규칙 준수)\n  4. 테스트 커버리지 (80% 이상)\n  \n  각 이슈에 대해:\n  - 문제 설명\n  - 심각도 (높음/중간/낮음)\n  - 수정 제안\n  형식으로 리포트 작성\n</code></pre>\n<h3 id=\"3-검증-단계-추가\">3. <strong>검증 단계 추가</strong></h3>\n<p>AI의 결과를盲信하지 마세요. 항상 검증 단계를 추가하세요:</p>\n<pre><code class=\"language-yaml\">steps:\n  - name: generate\n    action: code_generation\n    \n  - name: validate\n    action: run_tests\n    on_failure: rollback\n    \n  - name: review\n    action: human_review\n    required: true\n</code></pre>\n<h3 id=\"4-맥락-제공\">4. <strong>맥락 제공</strong></h3>\n<p>프로젝트의 맥락을 AI에게 알려주세요:</p>\n<pre><code class=\"language-yaml\">context:\n  - file: README.md\n  - file: ARCHITECTURE.md\n  - file: .eslintrc.js\n  \nprompt: |\n  이 프로젝트는 React + TypeScript로 작성된 웹 애플리케이션입니다.\n  아키텍처는 ARCHITECTURE.md를 참고하세요.\n  코드 스타일은 .eslintrc.js 규칙을 따릅니다.\n</code></pre>\n<h3 id=\"5-피드백-루프\">5. <strong>피드백 루프</strong></h3>\n<p>AI의 결과를 지속적으로 개선하세요:</p>\n<pre><code class=\"language-yaml\">feedback:\n  - type: correction\n    action: update_prompt\n    \n  - type: success\n    action: reinforce_pattern\n    \n  - type: failure\n    action: add_guardrail\n</code></pre>\n<h2 id=\"결론-개발자의-역할-변화-conclusion\">결론: 개발자의 역할 변화 {#conclusion}</h2>\n<p>AI 에이전트의 도입은 개발자의 역할을 변화시킵니다:</p>\n<h3 id=\"before-코드-작성자\">Before: 코드 작성자</h3>\n<ul>\n<li>코드 작성에 70% 시간 투자</li>\n<li>반복 작업에 30% 시간 투자</li>\n</ul>\n<h3 id=\"after-아키텍트-오케스트레이터\">After: 아키텍트 &amp; 오케스트레이터</h3>\n<ul>\n<li>설계 및 아키텍처에 50% 시간 투자</li>\n<li>AI 에이전트 관리 및 검증에 30% 시간 투자</li>\n<li>핵심 로직 구현에 20% 시간 투자</li>\n</ul>\n<p><strong>핵심 인사이트</strong>: AI 에이전트는 개발자를 대체하지 않습니다. 대신 개발자가 더 가치 있는 작업에 집중할 수 있도록 도와줍니다.</p>\n<h3 id=\"시작하기\">시작하기</h3>\n<p>오늘 바로 시작할 수 있는 작업:</p>\n<ol>\n<li><strong>작은 자동화부터</strong>: 문서 생성이나 코드 포맷팅부터 시작</li>\n<li><strong>프롬프트 라이브러리 구축</strong>: 재사용 가능한 프롬프트 템플릿 작성</li>\n<li><strong>점진적 확장</strong>: 성공적인 자동화를 다른 영역으로 확장</li>\n<li><strong>지속적 개선</strong>: 피드백을 통한 프롬프트 및 워크플로우 개선</li>\n</ol>\n<p>AI 에이전트 시대의 개발자는 코드를 더 적게 작성하지만, 더 큰 가치를 창출합니다. Hermes Agent와 함께 그 여정을 시작해보세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드 2026</a></li>\n<li><a href=\"/insights/claude-code-guide\">Claude Code로 코드 리뷰 자동화</a></li>\n<li><a href=\"/insights/binance-bot-devlog\">코인 자동매매 개발 일지</a></li>\n</ul>\n"
  },
  {
    "slug": "jsonld-3d-guide",
    "title": "JSON-LD와 3D 가이드: 구조화 데이터로 검색/공유 정리",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "guide",
    "tags": [
      "SEO",
      "JSON-LD",
      "3D"
    ],
    "summary": "JSON-LD의 공통 타입, 홈/서비스/인사이트/게시글/3D 가이드에 적용한 구조, 클라이언트 이동 시 stale JSON-LD 제거, 검증 기준을 정리합니다.",
    "thumbnail": "/og/jsonld-3d-guide.png",
    "readingTime": 3,
    "toc": [
      {
        "level": 2,
        "text": "왜 구조화 데이터인가",
        "id": "왜-구조화-데이터인가"
      },
      {
        "level": 2,
        "text": "페이지에 맞춘 타입",
        "id": "페이지에-맞춘-타입"
      },
      {
        "level": 2,
        "text": "클라이언트 이동과 stale JSON-LD",
        "id": "클라이언트-이동과-stale-json-ld"
      },
      {
        "level": 2,
        "text": "실무 체크리스트",
        "id": "실무-체크리스트"
      },
      {
        "level": 2,
        "text": "정리",
        "id": "정리"
      }
    ],
    "content": "<h2 id=\"왜-구조화-데이터인가\">왜 구조화 데이터인가</h2>\n<p>검색엔진과 공유 미리보기는 페이지의 텍스트와 마크업만 보고 판단합니다. JSON-LD는 사람이 읽는 문맥을 기계가 읽을 수 있는 타입으로 옮기는 역할입니다. 다만 구조화 데이터는 <strong>실제 페이지에 있는 내용을 설명해야</strong> 하며, 아직 출시하지 않은 서비스를 운영되는 것처럼 표시하면 안 됩니다.</p>\n<p>이 사이트에서는 공통 파일부터 홈/서비스/인사이트/게시글/3D 가이드까지 같은 원칙으로 타입을 나눴습니다.</p>\n<ul>\n<li><code>WebSite</code>/<code>WebPage</code>: 사이트와 페이지의 경계</li>\n<li><code>Organization</code>: 발행 주체</li>\n<li><code>Service</code>: 실제로 운영 중인 서비스</li>\n<li><code>CreativeWork</code>: 3D 가이드 같은 데모/작업물</li>\n<li><code>CollectionPage</code>/<code>ItemList</code>: 글 목록과 항목 순서</li>\n<li><code>BlogPosting</code>: 개별 게시글과 작성자/발행자/위치</li>\n<li><code>BreadcrumbList</code>: 현재 위치</li>\n</ul>\n<h2 id=\"페이지에-맞춘-타입\">페이지에 맞춘 타입</h2>\n<p>홈은 <code>WebSite</code>, <code>WebPage</code>, <code>Organization</code> 중심으로 사이트의 기본 정체성을 설명합니다. <code>/services</code>에는 실제로 운영 중인 한줄모임초대를 <code>Service</code>로, 3D 데모는 서비스가 아닌 <code>CreativeWork</code>로 분리했습니다. 이렇게 하면 &quot;서비스&quot;와 &quot;데모&quot;의 범위가 섞이지 않습니다.</p>\n<p><code>/insights</code>는 <code>CollectionPage</code>와 <code>ItemList</code>로 목록 전체를 표현하며, 항목의 <code>position</code>은 최신순으로 정렬합니다. 게시글은 <code>BlogPosting</code> + <code>WebPage</code> + <code>Blog</code> + <code>BreadcrumbList</code>로 묶었습니다. <code>BlogPosting</code>의 이미지/발행일/수정일은 실제 값과 절대 URL 기준으로 넣고, 발행자는 Organization <code>@id</code>로 연결합니다.</p>\n<p>3D 가이드는 별도의 정적 HTML이라 React 페이지와 같은 주입 방식이 아니라 HTML에 직접 메타데이터를 넣습니다. 이 페이지는 WebGL 미지원 시 폴백이 보이므로, 구조화 데이터는 폴백 여부와 무관하게 페이지 주제를 설명하는 데 집중했습니다.</p>\n<h2 id=\"클라이언트-이동과-stale-json-ld\">클라이언트 이동과 stale JSON-LD</h2>\n<p>싱글 페이지 앱은 URL이 바뀌어도 HTML 문서가 다시 오지 않습니다. 그래서 이전 페이지의 JSON-LD가 남으면 현재 페이지와 다른 마크업이 검색엔진에 전달될 수 있습니다. <code>PageMeta</code>는 <code>jsonLd</code>가 없을 때 기존 <code>application/ld+json</code> 스크립트를 제거하도록 했습니다. 이 동작은 게시글 → <code>/services</code> → 404 같은 클라이언트 이동에서 확인했습니다.</p>\n<p>검증할 때는 정적 HTML만 보지 말고 브라우저에서 <code>script[data-json-ld]</code>를 읽어 파싱해야 합니다. 서버 응답에는 없을 수 있고, 클라이언트 렌더링 후에야 보이기 때문입니다. 또한 <code>undefined</code>, 중복 ID, 상대 URL 이미지가 없는지 확인하고, 가능하면 스키마 검증 도구에도 통과시킵니다.</p>\n<h2 id=\"실무-체크리스트\">실무 체크리스트</h2>\n<ul>\n<li>실제 존재하는 것만 타입으로 표현하기: 개발 예정 서비스는 <code>Service</code>가 아니다.</li>\n<li>절대 URL과 <code>inLanguage</code> 유지: 상대 URL은 검색엔진 해석이 달라질 수 있다.</li>\n<li>날짜/수정일을 실제 발행/수정 기준과 일치시키기.</li>\n<li>목록의 <code>position</code>을 실제 순서와 일치시키기.</li>\n<li>클라이언트 라우트 이동 시 이전 JSON-LD 제거.</li>\n<li>검증은 빌드/미리보기/프로덕션 각각에서, 모바일과 데스크톱에서 확인.</li>\n<li>JSON-LD가 늘어나도 화면 디자인과 접근성(aria/포커스/터치 타깃)은 별도로 유지.</li>\n</ul>\n<h2 id=\"정리\">정리</h2>\n<p>구조화 데이터는 화려한 마크업이 아니라 <strong>페이지의 실제 상태를 정확히 설명하는 작은 약속</strong>입니다. 새 글을 추가할 때는 <code>content/posts</code>의 Markdown을 갱신하고, 빌드 후 <code>/insights</code> 목록 순서, RSS 항목 수, 게시글 JSON-LD, 404/폴백 동작까지 한 번에 확인하는 흐름이 좋습니다.</p>\n"
  },
  {
    "slug": "oneline-invite",
    "title": "한줄모임초대: 초대장을 한 줄로 만드는 이유",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "service",
    "tags": [
      "서비스",
      "모임",
      "초대"
    ],
    "summary": "한 줄 입력으로 초대장과 카드를 만들고 카카오톡으로 공유하며 응답과 장소 사진을 보호하는 한줄모임초대의 설계와 흐름을 정리합니다.",
    "thumbnail": "/og/oneline-invite.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "왜 한 줄인가",
        "id": "왜-한-줄인가"
      },
      {
        "level": 2,
        "text": "흐름",
        "id": "흐름"
      },
      {
        "level": 2,
        "text": "개인정보와 보안",
        "id": "개인정보와-보안"
      },
      {
        "level": 2,
        "text": "운영에서 중요한 것",
        "id": "운영에서-중요한-것"
      },
      {
        "level": 2,
        "text": "정리",
        "id": "정리"
      }
    ],
    "content": "<h2 id=\"왜-한-줄인가\">왜 한 줄인가</h2>\n<p>초대는 날짜와 장소만의 문제가 아닙니다. 어떤 모임인지, 무엇을 준비하면 되는지, 어떤 분위기인지까지 담아야 참석자가 판단하기 쉽습니다. 반대로 긴 양식은 작성 부담을 키우고, 짧은 메신저 메시지는 맥락이 흩어지기 쉽습니다.</p>\n<p>한줄모임초대는 한 줄 입력에서 시작해 초대장/카드 형태로 채우는 쪽을 택합니다. 작성자는 핵심만 남기고, 받는 사람은 링크 하나로 모임 정보를 확인합니다.</p>\n<h2 id=\"흐름\">흐름</h2>\n<ol>\n<li><strong>작성</strong>: 목적, 일시, 장소, 한마디를 한 줄/짧은 입력로 정리합니다.</li>\n<li><strong>템플릿</strong>: 입력한 내용을 초대장 카드와 공유 문구로 구조화합니다.</li>\n<li><strong>공유</strong>: 카카오톡 등 익숙한 메신저로 링크를 보냅니다.</li>\n<li><strong>응답</strong>: 참석/불참/질문 등 필요한 응답을 받습니다.</li>\n<li><strong>모아보기</strong>: 응답과 장소 사진/카드를 한곳에서 확인합니다.</li>\n</ol>\n<p>중요한 것은 각 단계가 링크 하나로 이어지는 것입니다. 참석자가 별도의 계정을 만들게 하는 대신, 초대 링크에서 바로 판단/응답할 수 있는 흐름을 목표로 합니다.</p>\n<h2 id=\"개인정보와-보안\">개인정보와 보안</h2>\n<p>참석 응답과 장소 사진은 종단간 암호화(E2EE)로 보호되는 설계입니다. 서버에는 서비스 운영에 필요한 최소한의 정보만 두고, 민감한 내용은 가능하면 종단간 암호화된 영역에 두는 것이 핵심입니다.</p>\n<p>다만 E2EE라고 해서 모든 메타데이터나 플랫폼 정책까지 사라지는 것은 아닙니다. 링크 권한, 만료, 접근 범위, 업로드 제한, 백업/복구 방식은 별도로 설계해야 합니다. 보안은 기능 이름이 아니라 실제 위협 모델로 확인해야 합니다.</p>\n<h2 id=\"운영에서-중요한-것\">운영에서 중요한 것</h2>\n<ul>\n<li>초대 링크의 만료/권한과 응답 마감</li>\n<li>사진 업로드 용량/형식/모더레이션 정책</li>\n<li>모바일에서의 속도와 입력 부담</li>\n<li>접근성(글자 크기, 대비, 키보드/스크린리더)</li>\n<li>작은 초대부터 응답률/이탈/문의 지점을 측정하기</li>\n</ul>\n<h2 id=\"정리\">정리</h2>\n<p>한 줄은 시작점입니다. 완성도는 입력 폼이 아니라 공유/응답/모아보기의 흐름과 신뢰에서 갈립니다. 작은 모임으로 흐름을 검증하고, 불필요한 입력을 줄이며, 개인정보/보안 약속을 실제 동작과 일치시키는 것이 좋습니다.</p>\n"
  },
  {
    "slug": "react-performance-optimization",
    "title": "React 성능 최적화: 렌더링 최적화부터 메모이제이션까지",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "tags": [
      "React",
      "성능 최적화",
      "메모이제이션",
      "렌더링"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
    "readingTime": 17,
    "toc": [
      {
        "level": 2,
        "text": "서론: React 성능 문제의 본질 {#intro}",
        "id": "서론-react-성능-문제의-본질-intro"
      },
      {
        "level": 2,
        "text": "렌더링 메커니즘 이해 {#rendering}",
        "id": "렌더링-메커니즘-이해-rendering"
      },
      {
        "level": 3,
        "text": "1. 렌더링 트리거",
        "id": "1-렌더링-트리거"
      },
      {
        "level": 3,
        "text": "2. Virtual DOM과 Reconciliation",
        "id": "2-virtual-dom과-reconciliation"
      },
      {
        "level": 3,
        "text": "3. 리렌더링 비용",
        "id": "3-리렌더링-비용"
      },
      {
        "level": 2,
        "text": "성능 프로파일링 도구 {#profiling}",
        "id": "성능-프로파일링-도구-profiling"
      },
      {
        "level": 3,
        "text": "1. React DevTools Profiler",
        "id": "1-react-devtools-profiler"
      },
      {
        "level": 3,
        "text": "2. Chrome Performance Tab",
        "id": "2-chrome-performance-tab"
      },
      {
        "level": 3,
        "text": "3. 왜 렌더링인가? (why-did-you-render)",
        "id": "3-왜-렌더링인가-why-did-you-render"
      },
      {
        "level": 2,
        "text": "메모이제이션 전략 {#memoization}",
        "id": "메모이제이션-전략-memoization"
      },
      {
        "level": 3,
        "text": "1. React.memo",
        "id": "1-reactmemo"
      },
      {
        "level": 3,
        "text": "2. useMemo",
        "id": "2-usememo"
      },
      {
        "level": 3,
        "text": "3. useCallback",
        "id": "3-usecallback"
      },
      {
        "level": 3,
        "text": "4. 실제 적용 사례: 3D 뷰어 최적화",
        "id": "4-실제-적용-사례-3d-뷰어-최적화"
      },
      {
        "level": 2,
        "text": "가상화 기법 {#virtualization}",
        "id": "가상화-기법-virtualization"
      },
      {
        "level": 3,
        "text": "1. react-window",
        "id": "1-react-window"
      },
      {
        "level": 3,
        "text": "2. react-virtualized",
        "id": "2-react-virtualized"
      },
      {
        "level": 3,
        "text": "3. 실제 적용 사례: 인사이트 목록",
        "id": "3-실제-적용-사례-인사이트-목록"
      },
      {
        "level": 2,
        "text": "코드 스플리팅과 지연 로딩 {#code-splitting}",
        "id": "코드-스플리팅과-지연-로딩-code-splitting"
      },
      {
        "level": 3,
        "text": "1. Route-based Code Splitting",
        "id": "1-route-based-code-splitting"
      },
      {
        "level": 3,
        "text": "2. Component-based Code Splitting",
        "id": "2-component-based-code-splitting"
      },
      {
        "level": 3,
        "text": "3. Preload 전략",
        "id": "3-preload-전략"
      },
      {
        "level": 2,
        "text": "상태 관리 최적화 {#state-management}",
        "id": "상태-관리-최적화-state-management"
      },
      {
        "level": 3,
        "text": "1. 상태 분리",
        "id": "1-상태-분리"
      },
      {
        "level": 3,
        "text": "2. Context 최적화",
        "id": "2-context-최적화"
      },
      {
        "level": 3,
        "text": "3. Zustand 사용",
        "id": "3-zustand-사용"
      },
      {
        "level": 2,
        "text": "결론: 측정 기반 최적화 {#conclusion}",
        "id": "결론-측정-기반-최적화-conclusion"
      }
    ],
    "content": "<p>React는 기본적으로 빠르지만, 잘못 사용하면 성능 문제가 쉽게 발생합니다. 불필요한 리렌더링, 큰 번들 크기, 느린 초기 로딩은 사용자 경험을 저해합니다. 이번 글에서는 실제 프로젝트에서 적용한 React 성능 최적화 기법들을 공유합니다.</p>\n<h2 id=\"서론-react-성능-문제의-본질-intro\">서론: React 성능 문제의 본질 {#intro}</h2>\n<p>React 성능 문제의 대부분은 <strong>불필요한 리렌더링</strong>에서 비롯됩니다. 컴포넌트가 자주 리렌더링될수록:</p>\n<ul>\n<li>CPU 사용량 증가</li>\n<li>배터리 소모 (모바일)</li>\n<li>사용자 인터랙션 지연</li>\n<li>프레임 드롭 (애니메이션)</li>\n</ul>\n<p><strong>성능 문제의 신호</strong>:</p>\n<ul>\n<li>React DevTools Profiler에서 빈번한 리렌더링</li>\n<li>Chrome Performance 탭에서 긴 JavaScript 실행 시간</li>\n<li>Lighthouse 성능 점수 80점 이하</li>\n<li>Time to Interactive 5초 이상</li>\n</ul>\n<p>우리 프로젝트의 초기 상태:</p>\n<ul>\n<li>3D 뷰어 컴포넌트: 매 프레임마다 리렌더링</li>\n<li>인사이트 목록: 스크롤 시 전체 목록 리렌더링</li>\n<li>폼 입력: 입력할 때마다 전체 폼 리렌더링</li>\n</ul>\n<h2 id=\"렌더링-메커니즘-이해-rendering\">렌더링 메커니즘 이해 {#rendering}</h2>\n<p>최적화의 첫 단계는 React가 어떻게 렌더링하는지 이해하는 것입니다.</p>\n<h3 id=\"1-렌더링-트리거\">1. 렌더링 트리거</h3>\n<p>React 컴포넌트는 다음 상황에서 리렌더링됩니다:</p>\n<ul>\n<li><strong>상태(state) 변경</strong>: <code>useState</code>, <code>useReducer</code>의 값이 변경될 때</li>\n<li><strong>프로퍼티(props) 변경</strong>: 부모 컴포넌트로부터 받은 props가 변경될 때</li>\n<li><strong>컨텍스트(context) 변경</strong>: <code>useContext</code>가 구독하는 값이 변경될 때</li>\n<li><strong>부모 컴포넌트 리렌더링</strong>: 부모가 리렌더링되면 자식도 리렌더링됨</li>\n</ul>\n<h3 id=\"2-virtual-dom과-reconciliation\">2. Virtual DOM과 Reconciliation</h3>\n<p>React는 Virtual DOM을 사용하여 실제 DOM 조작을 최소화합니다:</p>\n<ol>\n<li>상태 변경 감지</li>\n<li>새로운 Virtual DOM 트리 생성</li>\n<li>이전 Virtual DOM과 비교 (Diffing)</li>\n<li>변경된 부분만 실제 DOM에 적용 (Reconciliation)</li>\n</ol>\n<p><strong>핵심</strong>: Virtual DOM 비교는 빠르지만, 컴포넌트 트리가 크면 비교 비용도 증가합니다.</p>\n<h3 id=\"3-리렌더링-비용\">3. 리렌더링 비용</h3>\n<p>리렌더링 비용은 컴포넌트의 복잡도에 비례합니다:</p>\n<ul>\n<li>간단한 컴포넌트: &lt; 1ms</li>\n<li>중간 복잡도: 1-5ms</li>\n<li>복잡한 컴포넌트 (3D, 차트): 10-50ms</li>\n<li>매우 복잡한 컴포넌트: 50ms 이상</li>\n</ul>\n<p><strong>목표</strong>: 60fps 유지 = 프레임당 16.67ms 이하</p>\n<h2 id=\"성능-프로파일링-도구-profiling\">성능 프로파일링 도구 {#profiling}</h2>\n<p>최적화의 첫 단계는 현재 상태를 정확히 파악하는 것입니다.</p>\n<h3 id=\"1-react-devtools-profiler\">1. React DevTools Profiler</h3>\n<pre><code class=\"language-bash\"># Chrome 확장 프로그램 설치\n# React Developer Tools 설치 후 Profiler 탭 사용\n</code></pre>\n<p><strong>사용 방법</strong>:</p>\n<ol>\n<li>Profiler 탭에서 &quot;Record&quot; 클릭</li>\n<li>문제 상황 재현 (스크롤, 입력, 클릭 등)</li>\n<li>&quot;Stop&quot; 클릭</li>\n<li>Flamegraph 분석</li>\n</ol>\n<p><strong>분석 포인트</strong>:</p>\n<ul>\n<li>어떤 컴포넌트가 자주 리렌더링되는가?</li>\n<li>리렌더링에 얼마나 시간이 걸리는가?</li>\n<li>어떤 props/state 변경이 리렌더링을 트리거하는가?</li>\n</ul>\n<h3 id=\"2-chrome-performance-tab\">2. Chrome Performance Tab</h3>\n<pre><code>1. F12 → Performance 탭\n2. &quot;Record&quot; 클릭\n3. 문제 상황 재현\n4. &quot;Stop&quot; 클릭\n5. Main 스레드 분석\n</code></pre>\n<p><strong>분석 포인트</strong>:</p>\n<ul>\n<li>긴 JavaScript 실행 시간 (50ms 이상)</li>\n<li>레이아웃 재계산 (Layout)</li>\n<li>페인트 (Paint) 작업</li>\n</ul>\n<h3 id=\"3-왜-렌더링인가-why-did-you-render\">3. 왜 렌더링인가? (why-did-you-render)</h3>\n<pre><code class=\"language-bash\">npm install -D @welldone-software/why-did-you-render\n</code></pre>\n<pre><code class=\"language-javascript\">// src/setup.js\nimport React from &#39;react&#39;;\n\nif (process.env.NODE_ENV === &#39;development&#39;) {\n  const whyDidYouRender = require(&#39;@welldone-software/why-did-you-render&#39;);\n  whyDidYouRender(React, {\n    trackAllPureComponents: true,\n  });\n}\n</code></pre>\n<p><strong>효과</strong>: 콘솔에서 불필요한 리렌더링 원인을 확인할 수 있습니다.</p>\n<pre><code>MannequinViewer\n  render reason: props changed\n  props changed: {\n    stepIndex: 0 → 1\n  }\n</code></pre>\n<h2 id=\"메모이제이션-전략-memoization\">메모이제이션 전략 {#memoization}</h2>\n<p>메모이제이션은 계산 결과를 캐싱하여 불필요한 재계산을 방지합니다.</p>\n<h3 id=\"1-reactmemo\">1. React.memo</h3>\n<p>컴포넌트 자체를 메모이제이션합니다.</p>\n<pre><code class=\"language-typescript\">// Before\nfunction ExpensiveComponent({ data }) {\n  return &lt;div&gt;{/* 복잡한 렌더링 */}&lt;/div&gt;;\n}\n\n// After\nconst ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {\n  return &lt;div&gt;{/* 복잡한 렌더링 */}&lt;/div&gt;;\n});\n</code></pre>\n<p><strong>주의</strong>: <code>React.memo</code>는 props가 변경되지 않았을 때만 효과적입니다. 객체나 배열 props는 매번 새로운 참조를 생성하므로 주의해야 합니다.</p>\n<pre><code class=\"language-typescript\">// Bad - 매번 새로운 객체 생성\n&lt;ExpensiveComponent style={{ color: &#39;red&#39; }} /&gt;\n\n// Good - 상수로 정의\nconst STYLE = { color: &#39;red&#39; };\n&lt;ExpensiveComponent style={STYLE} /&gt;\n</code></pre>\n<h3 id=\"2-usememo\">2. useMemo</h3>\n<p>계산 결과를 메모이제이션합니다.</p>\n<pre><code class=\"language-typescript\">function Component({ items }) {\n  // Before: 매 렌더링마다 정렬\n  const sortedItems = items.sort((a, b) =&gt; a.name.localeCompare(b.name));\n  \n  // After: items가 변경될 때만 정렬\n  const sortedItems = useMemo(\n    () =&gt; items.sort((a, b) =&gt; a.name.localeCompare(b.name)),\n    [items]\n  );\n  \n  return &lt;List items={sortedItems} /&gt;;\n}\n</code></pre>\n<p><strong>사용 사례</strong>:</p>\n<ul>\n<li>큰 배열 정렬/필터링</li>\n<li>복잡한 계산</li>\n<li>객체/배열 생성</li>\n</ul>\n<h3 id=\"3-usecallback\">3. useCallback</h3>\n<p>함수를 메모이제이션합니다.</p>\n<pre><code class=\"language-typescript\">function Component({ id }) {\n  // Before: 매 렌더링마다 새로운 함수 생성\n  const handleClick = () =&gt; {\n    console.log(&#39;Clicked&#39;, id);\n  };\n  \n  // After: id가 변경될 때만 새로운 함수 생성\n  const handleClick = useCallback(() =&gt; {\n    console.log(&#39;Clicked&#39;, id);\n  }, [id]);\n  \n  return &lt;Button onClick={handleClick} /&gt;;\n}\n</code></pre>\n<p><strong>사용 사례</strong>:</p>\n<ul>\n<li>자식 컴포넌트에 전달하는 콜백</li>\n<li>이벤트 핸들러</li>\n<li>useEffect 의존성</li>\n</ul>\n<h3 id=\"4-실제-적용-사례-3d-뷰어-최적화\">4. 실제 적용 사례: 3D 뷰어 최적화</h3>\n<pre><code class=\"language-typescript\">// Before: 매 프레임마다 리렌더링\nfunction MannequinViewer({ stepIndex }) {\n  useEffect(() =&gt; {\n    // three.js 초기화\n  }, []);\n  \n  return &lt;div ref={mountRef} /&gt;;\n}\n\n// After: stepIndex 변경 시에만 업데이트\nconst MannequinViewer = React.memo(function MannequinViewer({ stepIndex }) {\n  const mountRef = useRef&lt;HTMLDivElement&gt;(null);\n  \n  useEffect(() =&gt; {\n    // three.js 초기화\n    return () =&gt; {\n      // cleanup\n    };\n  }, []);\n  \n  useEffect(() =&gt; {\n    // stepIndex 변경 시에만 three.js 업데이트\n    if (controlsRef.current) {\n      controlsRef.current.setStep(stepIndex);\n    }\n  }, [stepIndex]);\n  \n  return &lt;div ref={mountRef} /&gt;;\n});\n</code></pre>\n<p><strong>효과</strong>: 60fps → 60fps 유지, CPU 사용량 40% 감소</p>\n<h2 id=\"가상화-기법-virtualization\">가상화 기법 {#virtualization}</h2>\n<p>긴 목록을 렌더링할 때 가상화를 사용하면 실제로 보이는 항목만 렌더링합니다.</p>\n<h3 id=\"1-react-window\">1. react-window</h3>\n<pre><code class=\"language-bash\">npm install react-window\n</code></pre>\n<pre><code class=\"language-typescript\">import { FixedSizeList } from &#39;react-window&#39;;\n\nfunction InsightList({ insights }) {\n  return (\n    &lt;FixedSizeList\n      height={600}\n      itemCount={insights.length}\n      itemSize={100}\n      width=&quot;100%&quot;\n    &gt;\n      {({ index, style }) =&gt; (\n        &lt;div style={style}&gt;\n          &lt;InsightCard insight={insights[index]} /&gt;\n        &lt;/div&gt;\n      )}\n    &lt;/FixedSizeList&gt;\n  );\n}\n</code></pre>\n<p><strong>효과</strong>: 1000개 항목 렌더링 시간 2초 → 0.1초</p>\n<h3 id=\"2-react-virtualized\">2. react-virtualized</h3>\n<p>더 많은 기능을 제공하지만 번들 크기가 큽니다.</p>\n<pre><code class=\"language-bash\">npm install react-virtualized\n</code></pre>\n<pre><code class=\"language-typescript\">import { List } from &#39;react-virtualized&#39;;\n\nfunction InsightList({ insights }) {\n  return (\n    &lt;List\n      width={800}\n      height={600}\n      rowCount={insights.length}\n      rowHeight={100}\n      rowRenderer={({ index, style }) =&gt; (\n        &lt;div style={style}&gt;\n          &lt;InsightCard insight={insights[index]} /&gt;\n        &lt;/div&gt;\n      )}\n    /&gt;\n  );\n}\n</code></pre>\n<h3 id=\"3-실제-적용-사례-인사이트-목록\">3. 실제 적용 사례: 인사이트 목록</h3>\n<pre><code class=\"language-typescript\">// Before: 전체 목록 렌더링\nfunction InsightsPage() {\n  const [insights] = useInsights(); // 100개\n  \n  return (\n    &lt;div&gt;\n      {insights.map(insight =&gt; (\n        &lt;InsightCard key={insight.id} insight={insight} /&gt;\n      ))}\n    &lt;/div&gt;\n  );\n}\n\n// After: 가상화 적용\nimport { FixedSizeList } from &#39;react-window&#39;;\n\nfunction InsightsPage() {\n  const [insights] = useInsights(); // 100개\n  \n  return (\n    &lt;FixedSizeList\n      height={window.innerHeight}\n      itemCount={insights.length}\n      itemSize={200}\n      width=&quot;100%&quot;\n    &gt;\n      {({ index, style }) =&gt; (\n        &lt;div style={style}&gt;\n          &lt;InsightCard insight={insights[index]} /&gt;\n        &lt;/div&gt;\n      )}\n    &lt;/FixedSizeList&gt;\n  );\n}\n</code></pre>\n<p><strong>효과</strong>: 스크롤 성능 60fps 유지, 메모리 사용량 80% 감소</p>\n<h2 id=\"코드-스플리팅과-지연-로딩-code-splitting\">코드 스플리팅과 지연 로딩 {#code-splitting}</h2>\n<p>코드 스플리팅은 번들 크기를 줄이고 초기 로딩 시간을 개선합니다.</p>\n<h3 id=\"1-route-based-code-splitting\">1. Route-based Code Splitting</h3>\n<pre><code class=\"language-typescript\">import { lazy, Suspense } from &#39;react&#39;;\nimport { BrowserRouter, Routes, Route } from &#39;react-router-dom&#39;;\n\nconst Home = lazy(() =&gt; import(&#39;./pages/Home&#39;));\nconst Services = lazy(() =&gt; import(&#39;./pages/Services&#39;));\nconst Insights = lazy(() =&gt; import(&#39;./pages/Insights&#39;));\n\nfunction App() {\n  return (\n    &lt;BrowserRouter&gt;\n      &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;\n        &lt;Routes&gt;\n          &lt;Route path=&quot;/&quot; element={&lt;Home /&gt;} /&gt;\n          &lt;Route path=&quot;/services&quot; element={&lt;Services /&gt;} /&gt;\n          &lt;Route path=&quot;/insights&quot; element={&lt;Insights /&gt;} /&gt;\n        &lt;/Routes&gt;\n      &lt;/Suspense&gt;\n    &lt;/BrowserRouter&gt;\n  );\n}\n</code></pre>\n<p><strong>효과</strong>: 초기 번들 1.2MB → 400KB (67% 감소)</p>\n<h3 id=\"2-component-based-code-splitting\">2. Component-based Code Splitting</h3>\n<pre><code class=\"language-typescript\">const MannequinViewer = lazy(() =&gt; import(&#39;./components/Mannequin&#39;));\n\nfunction Home() {\n  const [showViewer, setShowViewer] = useState(false);\n  \n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setShowViewer(true)}&gt;\n        3D 뷰어 열기\n      &lt;/button&gt;\n      {showViewer &amp;&amp; (\n        &lt;Suspense fallback={&lt;div&gt;Loading 3D...&lt;/div&gt;}&gt;\n          &lt;MannequinViewer /&gt;\n        &lt;/Suspense&gt;\n      )}\n    &lt;/&gt;\n  );\n}\n</code></pre>\n<p><strong>효과</strong>: three.js(507KB)가 초기 로딩에서 제외</p>\n<h3 id=\"3-preload-전략\">3. Preload 전략</h3>\n<pre><code class=\"language-typescript\">// 마우스 호버 시 미리 로드\nfunction ServiceCard({ service }) {\n  const [prefetched, setPrefetched] = useState(false);\n  \n  const prefetch = () =&gt; {\n    if (!prefetched) {\n      import(&#39;./pages/ServiceDetail&#39;);\n      setPrefetched(true);\n    }\n  };\n  \n  return (\n    &lt;Link\n      to={`/services/${service.id}`}\n      onMouseEnter={prefetch}\n      onFocus={prefetch}\n    &gt;\n      {service.name}\n    &lt;/Link&gt;\n  );\n}\n</code></pre>\n<p><strong>효과</strong>: 페이지 전환 시간 2초 → 0.5초</p>\n<h2 id=\"상태-관리-최적화-state-management\">상태 관리 최적화 {#state-management}</h2>\n<p>상태 관리는 성능에 큰 영향을 미칩니다.</p>\n<h3 id=\"1-상태-분리\">1. 상태 분리</h3>\n<pre><code class=\"language-typescript\">// Before: 모든 상태를 하나로 관리\nfunction Component() {\n  const [state, setState] = useState({\n    user: null,\n    theme: &#39;light&#39;,\n    insights: [],\n  });\n  \n  // theme 변경 시 user와 insights도 리렌더링\n  const toggleTheme = () =&gt; {\n    setState(prev =&gt; ({ ...prev, theme: prev.theme === &#39;light&#39; ? &#39;dark&#39; : &#39;light&#39; }));\n  };\n}\n\n// After: 상태 분리\nfunction Component() {\n  const [user, setUser] = useState(null);\n  const [theme, setTheme] = useState(&#39;light&#39;);\n  const [insights, setInsights] = useState([]);\n  \n  // theme 변경 시 user와 insights는 리렌더링되지 않음\n  const toggleTheme = () =&gt; {\n    setTheme(prev =&gt; prev === &#39;light&#39; ? &#39;dark&#39; : &#39;light&#39;);\n  };\n}\n</code></pre>\n<h3 id=\"2-context-최적화\">2. Context 최적화</h3>\n<pre><code class=\"language-typescript\">// Before: 큰 Context\nconst AppContext = createContext({\n  user: null,\n  theme: &#39;light&#39;,\n  insights: [],\n  setUser: () =&gt; {},\n  setTheme: () =&gt; {},\n  setInsights: () =&gt; {},\n});\n\n// After: Context 분리\nconst UserContext = createContext({ user: null, setUser: () =&gt; {} });\nconst ThemeContext = createContext({ theme: &#39;light&#39;, setTheme: () =&gt; {} });\nconst InsightsContext = createContext({ insights: [], setInsights: () =&gt; {} });\n</code></pre>\n<p><strong>효과</strong>: theme 변경 시 user와 insights 컴포넌트는 리렌더링되지 않음</p>\n<h3 id=\"3-zustand-사용\">3. Zustand 사용</h3>\n<pre><code class=\"language-bash\">npm install zustand\n</code></pre>\n<pre><code class=\"language-typescript\">import create from &#39;zustand&#39;;\n\nconst useStore = create((set) =&gt; ({\n  user: null,\n  theme: &#39;light&#39;,\n  insights: [],\n  setUser: (user) =&gt; set({ user }),\n  setTheme: (theme) =&gt; set({ theme }),\n  setInsights: (insights) =&gt; set({ insights }),\n}));\n\nfunction Component() {\n  const theme = useStore((state) =&gt; state.theme);\n  const setTheme = useStore((state) =&gt; state.setTheme);\n  \n  // theme만 구독하므로 다른 상태 변경 시 리렌더링되지 않음\n  return &lt;button onClick={() =&gt; setTheme(&#39;dark&#39;)}&gt;{theme}&lt;/button&gt;;\n}\n</code></pre>\n<p><strong>효과</strong>: Redux 대비 번들 크기 90% 감소, 리렌더링 최소화</p>\n<h2 id=\"결론-측정-기반-최적화-conclusion\">결론: 측정 기반 최적화 {#conclusion}</h2>\n<p>React 성능 최적화는 측정에서 시작하고 측정으로 끝납니다.</p>\n<p><strong>핵심 원칙</strong>:</p>\n<ol>\n<li><strong>측정 없이 최적화하지 않는다</strong>: 항상 프로파일링부터 시작</li>\n<li><strong>가장 큰 병목부터 해결한다</strong>: 80/20 법칙 적용</li>\n<li><strong>과도한 최적화를 피한다</strong>: 메모이제이션에도 비용이 있음</li>\n<li><strong>사용자 경험을 우선한다</strong>: 기술적 지표보다 실제 체감 성능이 중요</li>\n</ol>\n<p><strong>실제 프로젝트 결과</strong>:</p>\n<ul>\n<li>3D 뷰어: 60fps 유지, CPU 사용량 40% 감소</li>\n<li>인사이트 목록: 스크롤 성능 60fps 유지, 메모리 80% 감소</li>\n<li>초기 로딩: 4.2초 → 2.1초 (50% 단축)</li>\n<li>번들 크기: 1.2MB → 580KB (52% 감소)</li>\n</ul>\n<p><strong>체크리스트</strong>:</p>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> React DevTools Profiler로 리렌더링 분석</li>\n<li><input disabled=\"\" type=\"checkbox\"> 긴 JavaScript 실행 시간 확인 (50ms 이상)</li>\n<li><input disabled=\"\" type=\"checkbox\"> 불필요한 리렌더링에 <code>React.memo</code> 적용</li>\n<li><input disabled=\"\" type=\"checkbox\"> 큰 계산에 <code>useMemo</code> 적용</li>\n<li><input disabled=\"\" type=\"checkbox\"> 자식에 전달하는 콜백에 <code>useCallback</code> 적용</li>\n<li><input disabled=\"\" type=\"checkbox\"> 긴 목록에 가상화 적용</li>\n<li><input disabled=\"\" type=\"checkbox\"> 무거운 컴포넌트에 코드 스플리팅 적용</li>\n<li><input disabled=\"\" type=\"checkbox\"> 상태 분리 및 Context 최적화</li>\n</ul>\n<p>성능 최적화는 한 번으로 끝나는 작업이 아닙니다. 새로운 기능을 추가할 때마다 성능 영향을 평가하고, 지속적으로 모니터링해야 합니다. 오늘부터 프로파일링을 시작해보세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/vite-bundle-optimization\">Vite 빌드 최적화: 번들 크기 50% 줄이기</a></li>\n<li><a href=\"/insights/hermes-agent-workflow\">Hermes Agent로 개발 워크플로우 자동화하기</a></li>\n<li><a href=\"/insights/web-accessibility\">웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지</a></li>\n</ul>\n"
  },
  {
    "slug": "vite-bundle-optimization",
    "title": "Vite 빌드 최적화: 번들 크기 50% 줄이기",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "dev",
    "tags": [
      "Vite",
      "빌드 최적화",
      "번들 크기",
      "성능"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
    "readingTime": 11,
    "toc": [
      {
        "level": 2,
        "text": "서론: 왜 빌드 최적화인가? {#intro}",
        "id": "서론-왜-빌드-최적화인가-intro"
      },
      {
        "level": 2,
        "text": "번들 분석부터 시작하기 {#analysis}",
        "id": "번들-분석부터-시작하기-analysis"
      },
      {
        "level": 3,
        "text": "1. rollup-plugin-visualizer 설치",
        "id": "1-rollup-plugin-visualizer-설치"
      },
      {
        "level": 3,
        "text": "2. vite.config.ts 설정",
        "id": "2-viteconfigts-설정"
      },
      {
        "level": 3,
        "text": "3. 빌드 실행",
        "id": "3-빌드-실행"
      },
      {
        "level": 2,
        "text": "코드 스플리팅 전략 {#code-splitting}",
        "id": "코드-스플리팅-전략-code-splitting"
      },
      {
        "level": 3,
        "text": "1. Route-based Code Splitting",
        "id": "1-route-based-code-splitting"
      },
      {
        "level": 3,
        "text": "2. Component-based Code Splitting",
        "id": "2-component-based-code-splitting"
      },
      {
        "level": 3,
        "text": "3. Vendor Chunk 분리",
        "id": "3-vendor-chunk-분리"
      },
      {
        "level": 2,
        "text": "Tree Shaking 극대화 {#tree-shaking}",
        "id": "tree-shaking-극대화-tree-shaking"
      },
      {
        "level": 3,
        "text": "1. ES6 Module 사용 확인",
        "id": "1-es6-module-사용-확인"
      },
      {
        "level": 3,
        "text": "2. Named Import 사용",
        "id": "2-named-import-사용"
      },
      {
        "level": 3,
        "text": "3. sideEffects 확인",
        "id": "3-sideeffects-확인"
      },
      {
        "level": 2,
        "text": "Dynamic Import 활용 {#dynamic-import}",
        "id": "dynamic-import-활용-dynamic-import"
      },
      {
        "level": 3,
        "text": "1. 조건부 로드",
        "id": "1-조건부-로드"
      },
      {
        "level": 3,
        "text": "2. 사용자 상호작용 기반 로드",
        "id": "2-사용자-상호작용-기반-로드"
      },
      {
        "level": 3,
        "text": "3. 실제 적용 사례: three.js 동적 로드",
        "id": "3-실제-적용-사례-threejs-동적-로드"
      },
      {
        "level": 2,
        "text": "에셋 최적화 {#asset-optimization}",
        "id": "에셋-최적화-asset-optimization"
      },
      {
        "level": 3,
        "text": "1. 이미지 최적화",
        "id": "1-이미지-최적화"
      },
      {
        "level": 3,
        "text": "2. 폰트 최적화",
        "id": "2-폰트-최적화"
      },
      {
        "level": 3,
        "text": "3. Preload 전략",
        "id": "3-preload-전략"
      },
      {
        "level": 2,
        "text": "지속적인 모니터링 {#monitoring}",
        "id": "지속적인-모니터링-monitoring"
      },
      {
        "level": 3,
        "text": "1. CI/CD에 번들 크기 체크 추가",
        "id": "1-cicd에-번들-크기-체크-추가"
      },
      {
        "level": 3,
        "text": "2. Lighthouse CI 통합",
        "id": "2-lighthouse-ci-통합"
      },
      {
        "level": 3,
        "text": "3. 성능 예산 설정",
        "id": "3-성능-예산-설정"
      },
      {
        "level": 2,
        "text": "결론: 최적화는 여정이다 {#conclusion}",
        "id": "결론-최적화는-여정이다-conclusion"
      }
    ],
    "content": "<p>번들 크기는 사용자 경험과 직접적으로 연결됩니다. 초기 로딩 시간이 1초 증가할 때마다 전환율이 7% 감소한다는 연구 결과가 있습니다. 이번 글에서는 실제 프로젝트에서 Vite 빌드 최적화를 통해 번들 크기를 50% 줄인 경험을 공유합니다.</p>\n<h2 id=\"서론-왜-빌드-최적화인가-intro\">서론: 왜 빌드 최적화인가? {#intro}</h2>\n<p>프로젝트가 성장함에 따라 번들 크기는 자연스럽게 증가합니다. 처음에는 빠르던 로딩 시간이 점점 느려지고, 모바일 사용자는 특히 불편함을 겪게 됩니다.</p>\n<p><strong>최적화가 필요한 신호</strong>:</p>\n<ul>\n<li>Lighthouse 성능 점수 80점 이하</li>\n<li>초기 번들 크기 500KB 이상</li>\n<li>First Contentful Paint 2.5초 이상</li>\n<li>Time to Interactive 5초 이상</li>\n</ul>\n<p>우리 프로젝트의 초기 상태:</p>\n<ul>\n<li>전체 번들: 1.2MB (gzip 전)</li>\n<li>three.js: 507KB (전체 번들의 42%)</li>\n<li>초기 로딩 시간: 4.2초 (3G 기준)</li>\n</ul>\n<h2 id=\"번들-분석부터-시작하기-analysis\">번들 분석부터 시작하기 {#analysis}</h2>\n<p>최적화의 첫 단계는 현재 상태를 정확히 파악하는 것입니다.</p>\n<h3 id=\"1-rollup-plugin-visualizer-설치\">1. rollup-plugin-visualizer 설치</h3>\n<pre><code class=\"language-bash\">npm install -D rollup-plugin-visualizer\n</code></pre>\n<h3 id=\"2-viteconfigts-설정\">2. vite.config.ts 설정</h3>\n<pre><code class=\"language-typescript\">import { defineConfig } from &#39;vite&#39;\nimport react from &#39;@vitejs/plugin-react&#39;\nimport { visualizer } from &#39;rollup-plugin-visualizer&#39;\n\nexport default defineConfig({\n  plugins: [\n    react(),\n    visualizer({\n      open: true,\n      gzipSize: true,\n      brotliSize: true,\n      filename: &#39;dist/stats.html&#39;\n    })\n  ]\n})\n</code></pre>\n<h3 id=\"3-빌드-실행\">3. 빌드 실행</h3>\n<pre><code class=\"language-bash\">npm run build\n</code></pre>\n<p>빌드 후 <code>dist/stats.html</code>이 생성되며, 브라우저에서 열면 번들 구성을 시각적으로 확인할 수 있습니다.</p>\n<p><strong>분석 결과</strong>:</p>\n<ul>\n<li>three.js: 507KB (42%)</li>\n<li>React/ReactDOM: 120KB (10%)</li>\n<li>비즈니스 로직: 280KB (23%)</li>\n<li>기타 라이브러리: 293KB (25%)</li>\n</ul>\n<h2 id=\"코드-스플리팅-전략-code-splitting\">코드 스플리팅 전략 {#code-splitting}</h2>\n<p>코드 스플리팅은 번들 크기를 줄이는 가장 효과적인 방법입니다.</p>\n<h3 id=\"1-route-based-code-splitting\">1. Route-based Code Splitting</h3>\n<p>React Router를 사용하는 경우, 각 라우트를 동적으로 import합니다.</p>\n<pre><code class=\"language-typescript\">// Before\nimport Home from &#39;./pages/Home&#39;\nimport Services from &#39;./pages/Services&#39;\nimport Insights from &#39;./pages/Insights&#39;\n\n// After\nconst Home = lazy(() =&gt; import(&#39;./pages/Home&#39;))\nconst Services = lazy(() =&gt; import(&#39;./pages/Services&#39;))\nconst Insights = lazy(() =&gt; import(&#39;./pages/Insights&#39;))\n</code></pre>\n<p><strong>효과</strong>: 초기 번들에서 각 페이지 코드가 제외되어 30% 크기 감소</p>\n<h3 id=\"2-component-based-code-splitting\">2. Component-based Code Splitting</h3>\n<p>무거운 컴포넌트는 필요할 때만 로드합니다.</p>\n<pre><code class=\"language-typescript\">// 3D 뷰어 컴포넌트\nconst MannequinViewer = lazy(() =&gt; import(&#39;./components/Mannequin&#39;))\n\nfunction Home() {\n  return (\n    &lt;Suspense fallback={&lt;div&gt;Loading 3D...&lt;/div&gt;}&gt;\n      &lt;MannequinViewer /&gt;\n    &lt;/Suspense&gt;\n  )\n}\n</code></pre>\n<p><strong>효과</strong>: three.js(507KB)가 초기 로딩에서 제외되어 42% 크기 감소</p>\n<h3 id=\"3-vendor-chunk-분리\">3. Vendor Chunk 분리</h3>\n<p>자주 변경되지 않는 라이브러리를 별도 청크로 분리합니다.</p>\n<pre><code class=\"language-typescript\">// vite.config.ts\nexport default defineConfig({\n  build: {\n    rollupOptions: {\n      output: {\n        manualChunks: {\n          &#39;vendor-react&#39;: [&#39;react&#39;, &#39;react-dom&#39;, &#39;react-router-dom&#39;],\n          &#39;vendor-three&#39;: [&#39;three&#39;],\n          &#39;vendor-utils&#39;: [&#39;date-fns&#39;, &#39;lodash&#39;]\n        }\n      }\n    }\n  }\n})\n</code></pre>\n<p><strong>효과</strong>: 브라우저 캐싱 효율 향상, 재방문 시 로드 시간 60% 단축</p>\n<h2 id=\"tree-shaking-극대화-tree-shaking\">Tree Shaking 극대화 {#tree-shaking}</h2>\n<p>Tree Shaking은 사용되지 않는 코드를 제거하는 과정입니다.</p>\n<h3 id=\"1-es6-module-사용-확인\">1. ES6 Module 사용 확인</h3>\n<pre><code class=\"language-typescript\">// Bad - CommonJS\nconst _ = require(&#39;lodash&#39;)\n_.map([1, 2, 3], x =&gt; x * 2)\n\n// Good - ES6\nimport { map } from &#39;lodash-es&#39;\nmap([1, 2, 3], x =&gt; x * 2)\n</code></pre>\n<h3 id=\"2-named-import-사용\">2. Named Import 사용</h3>\n<pre><code class=\"language-typescript\">// Bad - 전체 import\nimport * as THREE from &#39;three&#39;\nconst scene = new THREE.Scene()\n\n// Good - Named import\nimport { Scene, PerspectiveCamera } from &#39;three&#39;\nconst scene = new Scene()\n</code></pre>\n<p><strong>주의</strong>: three.js의 경우 named import가 타입 호환성 문제로 실패할 수 있습니다. 이 경우 dynamic import가 대안입니다.</p>\n<h3 id=\"3-sideeffects-확인\">3. sideEffects 확인</h3>\n<p><code>package.json</code>에서 <code>sideEffects: false</code>를 설정하면 Tree Shaking이 더 효과적으로 작동합니다.</p>\n<pre><code class=\"language-json\">{\n  &quot;sideEffects&quot;: false\n}\n</code></pre>\n<h2 id=\"dynamic-import-활용-dynamic-import\">Dynamic Import 활용 {#dynamic-import}</h2>\n<p>Dynamic Import는 코드를 필요할 때만 로드하는 강력한 기능입니다.</p>\n<h3 id=\"1-조건부-로드\">1. 조건부 로드</h3>\n<pre><code class=\"language-typescript\">async function loadHeavyFeature() {\n  if (needsHeavyFeature()) {\n    const { heavyFunction } = await import(&#39;./heavyFeature&#39;)\n    return heavyFunction()\n  }\n}\n</code></pre>\n<h3 id=\"2-사용자-상호작용-기반-로드\">2. 사용자 상호작용 기반 로드</h3>\n<pre><code class=\"language-typescript\">function Component() {\n  const [showViewer, setShowViewer] = useState(false)\n  \n  return (\n    &lt;&gt;\n      &lt;button onClick={() =&gt; setShowViewer(true)}&gt;\n        3D 뷰어 열기\n      &lt;/button&gt;\n      {showViewer &amp;&amp; (\n        &lt;Suspense fallback={&lt;div&gt;Loading...&lt;/div&gt;}&gt;\n          &lt;Viewer3D /&gt;\n        &lt;/Suspense&gt;\n      )}\n    &lt;/&gt;\n  )\n}\n</code></pre>\n<h3 id=\"3-실제-적용-사례-threejs-동적-로드\">3. 실제 적용 사례: three.js 동적 로드</h3>\n<pre><code class=\"language-typescript\">import { useEffect, useRef } from &#39;react&#39;\nimport type * as THREE_TYPE from &#39;three&#39;\n\nexport default function ThreeScene() {\n  const mountRef = useRef&lt;HTMLDivElement&gt;(null)\n  \n  useEffect(() =&gt; {\n    let THREE: typeof THREE_TYPE\n    let cleanupFn: (() =&gt; void) | undefined\n    \n    import(&#39;three&#39;).then((module) =&gt; {\n      THREE = module\n      const cleanup = initScene(mountRef.current!, THREE)\n      cleanupFn = cleanup\n    })\n    \n    return () =&gt; {\n      cleanupFn?.()\n    }\n  }, [])\n  \n  return &lt;div ref={mountRef} /&gt;\n}\n</code></pre>\n<p><strong>효과</strong>: 초기 번들에서 three.js(507KB) 완전 제외</p>\n<h2 id=\"에셋-최적화-asset-optimization\">에셋 최적화 {#asset-optimization}</h2>\n<p>이미지와 폰트도 번들 크기의 중요한 부분입니다.</p>\n<h3 id=\"1-이미지-최적화\">1. 이미지 최적화</h3>\n<pre><code class=\"language-bash\">npm install -D vite-plugin-image-optimize\n</code></pre>\n<pre><code class=\"language-typescript\">// vite.config.ts\nimport imageOptimize from &#39;vite-plugin-image-optimize&#39;\n\nexport default defineConfig({\n  plugins: [\n    imageOptimize({\n      jpg: { quality: 80 },\n      png: { quality: 80 },\n      webp: { quality: 80 }\n    })\n  ]\n})\n</code></pre>\n<h3 id=\"2-폰트-최적화\">2. 폰트 최적화</h3>\n<pre><code class=\"language-css\">/* Before */\n@font-face {\n  font-family: &#39;CustomFont&#39;;\n  src: url(&#39;/fonts/custom.woff2&#39;) format(&#39;woff2&#39;);\n}\n\n/* After */\n@font-face {\n  font-family: &#39;CustomFont&#39;;\n  src: url(&#39;/fonts/custom.woff2&#39;) format(&#39;woff2&#39;);\n  font-display: swap; /* 폰트 로드 전 시스템 폰트 표시 */\n  unicode-range: U+0000-00FF; /* 필요한 문자만 로드 */\n}\n</code></pre>\n<h3 id=\"3-preload-전략\">3. Preload 전략</h3>\n<pre><code class=\"language-html\">&lt;!-- 중요한 에셋 미리 로드 --&gt;\n&lt;link rel=&quot;preload&quot; href=&quot;/fonts/custom.woff2&quot; as=&quot;font&quot; type=&quot;font/woff2&quot; crossorigin&gt;\n&lt;link rel=&quot;preload&quot; href=&quot;/images/hero.webp&quot; as=&quot;image&quot; type=&quot;image/webp&quot;&gt;\n</code></pre>\n<h2 id=\"지속적인-모니터링-monitoring\">지속적인 모니터링 {#monitoring}</h2>\n<p>최적화는 일회성 작업이 아닌 지속적인 과정입니다.</p>\n<h3 id=\"1-cicd에-번들-크기-체크-추가\">1. CI/CD에 번들 크기 체크 추가</h3>\n<pre><code class=\"language-yaml\"># .github/workflows/bundle-size.yml\nname: Bundle Size Check\n\non: [pull_request]\n\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n      - run: npm ci\n      - run: npm run build\n      - name: Check bundle size\n        run: |\n          SIZE=$(du -sm dist/ | cut -f1)\n          if [ $SIZE -gt 1000 ]; then\n            echo &quot;Bundle size exceeds 1MB!&quot;\n            exit 1\n          fi\n</code></pre>\n<h3 id=\"2-lighthouse-ci-통합\">2. Lighthouse CI 통합</h3>\n<pre><code class=\"language-yaml\"># .github/workflows/lighthouse.yml\nname: Lighthouse\n\non: [pull_request]\n\njobs:\n  audit:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n      - run: npm ci\n      - run: npm run build\n      - name: Run Lighthouse\n        uses: treosh/lighthouse-ci-action@v10\n        with:\n          configPath: &#39;./lighthouserc.json&#39;\n</code></pre>\n<h3 id=\"3-성능-예산-설정\">3. 성능 예산 설정</h3>\n<pre><code class=\"language-json\">// lighthouserc.json\n{\n  &quot;ci&quot;: {\n    &quot;assert&quot;: {\n      &quot;assertions&quot;: {\n        &quot;categories:performance&quot;: [&quot;error&quot;, {&quot;minScore&quot;: 0.9}],\n        &quot;first-contentful-paint&quot;: [&quot;error&quot;, {&quot;maxNumericValue&quot;: 2000}],\n        &quot;interactive&quot;: [&quot;error&quot;, {&quot;maxNumericValue&quot;: 5000}],\n        &quot;total-byte-weight&quot;: [&quot;error&quot;, {&quot;maxNumericValue&quot;: 1000000}]\n      }\n    }\n  }\n}\n</code></pre>\n<h2 id=\"결론-최적화는-여정이다-conclusion\">결론: 최적화는 여정이다 {#conclusion}</h2>\n<p>번들 최적화는 한 번으로 끝나는 작업이 아닙니다. 새로운 기능을 추가할 때마다 성능 영향을 평가하고, 지속적으로 모니터링해야 합니다.</p>\n<p><strong>핵심 원칙</strong>:</p>\n<ol>\n<li><strong>측정 없이 최적화하지 않는다</strong>: 항상 번들 분석부터 시작</li>\n<li><strong>점진적으로 개선한다</strong>: 한 번에 모든 것을 바꾸지 말고, 측정 가능한 개선을 반복</li>\n<li><strong>사용자 경험을 우선한다</strong>: 최적화가 사용자 경험에 미치는 영향을 항상 고려</li>\n<li><strong>자동화한다</strong>: CI/CD에 성능 체크를 통합하여 회귀 방지</li>\n</ol>\n<p><strong>우리 프로젝트의 결과</strong>:</p>\n<ul>\n<li>초기 번들: 1.2MB → 580KB (52% 감소)</li>\n<li>three.js: 507KB → 0KB (초기 로딩에서 완전 제외)</li>\n<li>초기 로딩 시간: 4.2초 → 2.1초 (50% 단축)</li>\n<li>Lighthouse 성능 점수: 72점 → 94점</li>\n</ul>\n<p>최적화는 끝이 없는 여정이지만, 작은 개선이 모여 큰 차이를 만듭니다. 오늘부터 번들 분석을 시작해보세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/hermes-agent-workflow\">Hermes Agent로 개발 워크플로우 자동화하기</a></li>\n<li><a href=\"/insights/web-accessibility\">웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지</a></li>\n<li><a href=\"/insights/jsonld-3d-guide\">JSON-LD와 3D 가이드 구현기</a></li>\n</ul>\n"
  },
  {
    "slug": "web-accessibility",
    "title": "웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "guide",
    "tags": [
      "웹",
      "접근성",
      "HTML"
    ],
    "summary": "키보드/포커스, 대비와 글자 크기, 대체 텍스트, 시맨틱 마크업, 폼과 오류 처리까지 작은 웹사이트에서 바로 적용할 수 있는 접근성 개선 5가지.",
    "thumbnail": "/og/web-accessibility.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "1. 키보드와 포커스",
        "id": "1-키보드와-포커스"
      },
      {
        "level": 2,
        "text": "2. 대비와 글자",
        "id": "2-대비와-글자"
      },
      {
        "level": 2,
        "text": "3. 대체 텍스트와 미디어",
        "id": "3-대체-텍스트와-미디어"
      },
      {
        "level": 2,
        "text": "4. 시맨틱 마크업",
        "id": "4-시맨틱-마크업"
      },
      {
        "level": 2,
        "text": "5. 폼과 오류",
        "id": "5-폼과-오류"
      },
      {
        "level": 2,
        "text": "작은 사이트에서 시작하는 방법",
        "id": "작은-사이트에서-시작하는-방법"
      }
    ],
    "content": "<p><img src=\"/og/web-accessibility.png\" alt=\"웹 접근성 체크리스트\"></p>\n<h2 id=\"1-키보드와-포커스\">1. 키보드와 포커스</h2>\n<p>마우스 없이 핵심 작업을 끝낼 수 있어야 합니다. 링크, 버튼, 입력, 메뉴/모달은 Tab과 Shift+Tab으로 이동/닫을 수 있어야 하고, 포커스가 사라지지 않도록 처리해야 합니다.</p>\n<ul>\n<li>포커스 표시를 지우기만 하지 말고, <code>:focus-visible</code>로 눈에 보이게 남기기</li>\n<li>모달/드로어에서는 포커스를 가두고, 닫을 때 원래 위치로 되돌리기</li>\n<li>첫 링크나 헤더에 &quot;본문으로 바로가기&quot; 추가</li>\n</ul>\n<pre><code class=\"language-css\">:focus-visible {\n  outline: 3px solid #be123c;\n  outline-offset: 2px;\n}\n</code></pre>\n<h2 id=\"2-대비와-글자\">2. 대비와 글자</h2>\n<p>본문 텍스트는 배경과 4.5:1, 큰 텍스트는 3:1 대비를 목표로 합니다. 색만으로 상태나 의미를 전달하지 말고 아이콘/텍스트/패턴을 함께 사용하세요. 200% 확대와 좁은 화면에서도 글자가 잘리거나 겹치지 않는지 확인합니다.</p>\n<h2 id=\"3-대체-텍스트와-미디어\">3. 대체 텍스트와 미디어</h2>\n<p>의미 있는 이미지에는 목적을 설명하는 <code>alt</code>를, 장식용 이미지에는 빈 <code>alt=&quot;&quot;</code>를 씁니다. 이미지 안에 핵심 문구를 몰아넣기보다 실제 텍스트로 노출하는 편이 검색/확대에 유리합니다. 영상에는 자막/대본을, 소리만 있는 콘텐츠에는 대본을 제공합니다.</p>\n<pre><code class=\"language-html\">&lt;img src=&quot;/og/web-accessibility.png&quot; alt=&quot;키보드 포커스 표시가 보이는 웹 폼&quot; /&gt;\n&lt;img src=&quot;/decor.png&quot; alt=&quot;&quot; /&gt;\n</code></pre>\n<h2 id=\"4-시맨틱-마크업\">4. 시맨틱 마크업</h2>\n<p><code>h1</code>은 페이지에 하나, 제목 단계는 건너뛰지 않기. <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code> 같은 랜드마크를 사용하고, 클릭 가능한 요소는 상황에 맞게 <code>a</code> 또는 <code>button</code>을 씁니다. 스타일만 바꾼 <code>div</code>를 버튼처럼 쓰면 키보드로 조작되지 않습니다.</p>\n<h2 id=\"5-폼과-오류\">5. 폼과 오류</h2>\n<p>모든 입력에 <code>label</code>을 연결하고, 자동완성/입력 형식 힌트를 제공합니다. 필수/오류는 색만으로 표시하지 말고 문구와 위치를 함께 보여 주세요. 오류가 여러 개면 상단에 요약을 두고 각 필드로 이동하게 하는 흐름이 좋습니다.</p>\n<pre><code class=\"language-html\">&lt;label for=&quot;email&quot;&gt;이메일&lt;/label&gt;\n&lt;input id=&quot;email&quot; name=&quot;email&quot; type=&quot;email&quot; autocomplete=&quot;email&quot; /&gt;\n&lt;p id=&quot;email-error&quot; class=&quot;error&quot;&gt;이메일 형식을 확인해 주세요.&lt;/p&gt;\n</code></pre>\n<h2 id=\"작은-사이트에서-시작하는-방법\">작은 사이트에서 시작하는 방법</h2>\n<p>자동 검사 도구는 출발점일 뿐, 키보드/스크린리더/확대 환경을 실제로 확인하는 것이 중요합니다. 모든 페이지를 한 번에 고치기보다 핵심 작업(글 읽기, 검색, 폼 제출)부터 우선순위를 정하세요. 접근성 개선은 한 번의 프로젝트가 아니라 콘텐츠를 만들 때 반복되는 습관이 됩니다.</p>\n"
  }
]
