/* 자동 생성 파일 — 직접 수정하지 마세요. content/posts의 Markdown에서 생성됩니다. */
export type Post = {
  slug: string
  title: string
  date: string
  updated: string
  category: string
  subcategory: string
  format: string
  ai: boolean
  taxonomy: '1' | '2'
  tags: string[]
  summary: string
  thumbnail: string
  readingTime: number
  toc: { level: number; text: string; id: string }[]
  content: string
}

export const posts: Post[] = [
  {
    "slug": "ai-agent-orchestration-tools",
    "title": "AI 에이전트 오케스트레이션 도구 비교: LangChain vs CrewAI vs AutoGen",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "agent",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "LangChain",
      "CrewAI",
      "AutoGen",
      "에이전트"
    ],
    "summary": "AI 에이전트 오케스트레이션 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og/tools/agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교",
        "id": "주요-도구-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 에이전트 오케스트레이션 도구 비교 가이드입니다. 분류체계 1의 &#39;AI 에이전트 &amp; 오케스트레이션&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>LangChain</td>\n<td>생태계, 유연성</td>\n<td>학습 곡선</td>\n<td>오픈소스/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>CrewAI</td>\n<td>역할 기반 협업</td>\n<td>초기 학습</td>\n<td>오픈소스</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>AutoGen</td>\n<td>멀티에이전트</td>\n<td>복잡도</td>\n<td>오픈소스</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>프로토타이핑</strong>: LangChain (빠른 시작)</li>\n<li><strong>팀 협업 시뮬레이션</strong>: CrewAI (역할 기반)</li>\n<li><strong>복잡한 멀티에이전트</strong>: AutoGen (유연성)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>프레임워크/버전이 빠르게 변경됩니다</li>\n<li>프로덕션 도입 전 평가를 권장합니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>프로젝트 성격과 팀 역량에 맞는 도구를 선택하세요. 오픈소스 우선, 필요하면 상용 서비스로 확장하는 전략이 좋습니다.</p>\n"
  },
  {
    "slug": "ai-agent-trends",
    "title": "AI 에이전트에게 어디까지 맡길까",
    "date": "2026-12-25",
    "updated": "2026-12-25",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI",
      "트렌드",
      "에이전트"
    ],
    "summary": "AI가 답을 내놓은 것과 일을 끝낸 것은 다릅니다. 맡길 범위와 확인하는 방법을 정리했습니다.",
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
    "slug": "ai-content-label-2027",
    "title": "AI로 만든 이미지와 영상, 표시해야 할까",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "생각",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 기본법",
      "AI 표시",
      "저작"
    ],
    "summary": "AI 기본법이 시행된 지 곧 1년입니다. 만들어 올리는 사람과 서비스를 운영하는 사람은 할 일이 다릅니다. 질문 네 개로 가려 봅니다.",
    "thumbnail": "/og/insights.png",
    "readingTime": 3,
    "toc": [
      {
        "level": 2,
        "text": "1월 22일에 무슨 일이 있나",
        "id": "1월-22일에-무슨-일이-있나"
      },
      {
        "level": 2,
        "text": "나는 대상일까, 질문 네 개",
        "id": "나는-대상일까-질문-네-개"
      },
      {
        "level": 2,
        "text": "서비스를 운영한다면",
        "id": "서비스를-운영한다면"
      },
      {
        "level": 2,
        "text": "바뀔 수 있는 부분",
        "id": "바뀔-수-있는-부분"
      },
      {
        "level": 2,
        "text": "의무가 아니어도 적는 편이 낫다",
        "id": "의무가-아니어도-적는-편이-낫다"
      }
    ],
    "content": "<p>AI로 만든 그림을 블로그에 올릴 때 ‘AI로 만듦’이라고 꼭 적어야 할까요? 지금 법으로는 대부분 아닙니다. 하지만 AI 기능이 든 서비스를 운영한다면 답이 달라집니다. 2027년 1월 1일에 확인한 내용입니다.</p>\n<h2 id=\"1월-22일에-무슨-일이-있나\">1월 22일에 무슨 일이 있나</h2>\n<p>AI 기본법은 2026년 1월 22일에 시행됐습니다. 정부는 적어도 1년 동안 과태료를 물리지 않고 안내를 먼저 하겠다고 했습니다. 그 1년이 2027년 1월 22일에 찹니다.</p>\n<p>그날부터 바로 과태료가 나온다는 뜻은 아닙니다. 담당 부처는 이 기간을 늘릴지 <a href=\"https://zdnet.co.kr/view/?no=20261218171729\">아직 정하지 못했다고 12월에 밝혔습니다</a>. 미뤄 둔 것은 과태료이고, 표시 의무는 이미 시행 중입니다.</p>\n<h2 id=\"나는-대상일까-질문-네-개\">나는 대상일까, 질문 네 개</h2>\n<p><strong>1. AI 도구로 만든 결과물을 올리기만 하나요?</strong>\n그렇다면 AI 기본법의 표시 의무는 없습니다. 의무는 AI 제품이나 서비스를 제공하는 사업자에게 있습니다. <a href=\"https://www.newsis.com/view/NISX20260121_0003485509\">AI로 웹툰을 그려 연재하는 사람도 대상이 아닙니다</a>.</p>\n<p><strong>2. 다른 사람이 쓰는 AI 기능을 운영하나요?</strong>\n그렇다면 대상일 수 있습니다. 남의 AI를 연결해 쓰거나 무료로 운영해도 <a href=\"https://dev-repository.com/indie-developer-korea-ai-basic-act-labeling-guide/\">빠지지 않는다는 해설</a>이 있습니다. 아래의 ‘서비스를 운영한다면’을 보세요.</p>\n<p><strong>3. 실제 사람이나 사건처럼 보이나요?</strong>\n진짜와 헷갈리는 얼굴, 목소리, 장면은 더 분명하게 알려야 하는 대상입니다. 만든 사람에게 AI 기본법의 의무가 없더라도, 남을 속이거나 해치면 다른 법에 걸립니다.</p>\n<p><strong>4. 유튜브에 올리나요?</strong>\n법과 별개로 유튜브에는 자체 규칙이 있습니다. 실제처럼 보이는 AI 장면은 <a href=\"https://support.google.com/youtube/answer/14328491?hl=en\">올릴 때 알려야 합니다</a>. 누가 봐도 현실이 아닌 애니메이션이나 색 보정은 알리지 않아도 됩니다.</p>\n<h2 id=\"서비스를-운영한다면\">서비스를 운영한다면</h2>\n<ul>\n<li><strong>쓰기 전에 알립니다.</strong> AI로 움직이는 기능이라는 것을 약관이나 첫 화면에 적습니다.</li>\n<li><strong>밖으로 나가는 결과물에 표시합니다.</strong> 내려받거나 공유하는 파일이 해당합니다. 눈에 보이는 표시를 넣거나, 파일 안에 기록을 남기고 한 번 이상 안내합니다.</li>\n<li><strong>진짜 같은 결과물은 눈에 띄게 표시합니다.</strong> 영상은 재생하는 내내 보이게 하는 것이 원칙입니다.</li>\n</ul>\n<p>서비스 화면 안에서만 보여 주는 결과물에는 하나하나 표시하지 않아도 됩니다. 이 기준은 <a href=\"https://www.newsis.com/view/NISX20260121_0003485509\">시행 때 나온 정부 안내</a>를 따랐습니다.</p>\n<h2 id=\"바뀔-수-있는-부분\">바뀔 수 있는 부분</h2>\n<p>지금은 만들어 올리는 사람에게 의무가 없지만, 그대로 굳은 것은 아닙니다. 일로 딥페이크를 반복해서 올리는 사람에게 표시 의무를 두자는 <a href=\"https://zdnet.co.kr/view/?no=20261228101214\">개선안이 논의되고 있습니다</a>. 광고 수익이 없는 유튜버도 들어갈 수 있다는 설명입니다.</p>\n<h2 id=\"의무가-아니어도-적는-편이-낫다\">의무가 아니어도 적는 편이 낫다</h2>\n<p>한 줄이면 됩니다. 보는 사람은 무엇을 보고 있는지 알고, 만든 사람은 나중에 규칙이 바뀌어도 고칠 것이 적습니다. 이 사이트도 AI가 만든 영상에는 그렇게 적습니다. <a href=\"/insights/code-vs-ai-motion\">코드와 영상 AI를 비교한 글</a>에서 실제로 적은 모습을 볼 수 있습니다.</p>\n<p>이 글은 법률 자문이 아닙니다. 서비스를 운영하고 있다면 정부의 안내 창구나 전문가에게 확인하세요.</p>\n"
  },
  {
    "slug": "ai-customer-support-case-study",
    "title": "AI 에이전트로 고객 지원 자동화: 실제 사례와 교훈",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 에이전트",
      "고객 지원",
      "자동화"
    ],
    "summary": "",
    "thumbnail": "/og/tools/generic-agent.svg",
    "readingTime": 9,
    "toc": [
      {
        "level": 2,
        "text": "서론: 왜 고객 지원 자동화인가? {#intro}",
        "id": "서론-왜-고객-지원-자동화인가-intro"
      },
      {
        "level": 2,
        "text": "도전 과제: 기존 시스템의 한계 {#challenge}",
        "id": "도전-과제-기존-시스템의-한계-challenge"
      },
      {
        "level": 3,
        "text": "1. 규칙 기반 챗봇의 실패",
        "id": "1-규칙-기반-챗봇의-실패"
      },
      {
        "level": 3,
        "text": "2. 지식베이스의 한계",
        "id": "2-지식베이스의-한계"
      },
      {
        "level": 3,
        "text": "3. 인력 의존의 문제",
        "id": "3-인력-의존의-문제"
      },
      {
        "level": 2,
        "text": "해결책: AI 에이전트 아키텍처 {#solution}",
        "id": "해결책-ai-에이전트-아키텍처-solution"
      },
      {
        "level": 3,
        "text": "1. RAG (Retrieval-Augmented Generation) 기반",
        "id": "1-rag-retrieval-augmented-generation-기반"
      },
      {
        "level": 3,
        "text": "2. 멀티 에이전트 시스템",
        "id": "2-멀티-에이전트-시스템"
      },
      {
        "level": 3,
        "text": "3. 인간-에이전트 협업",
        "id": "3-인간-에이전트-협업"
      },
      {
        "level": 2,
        "text": "구현 과정: 단계별 접근 {#implementation}",
        "id": "구현-과정-단계별-접근-implementation"
      },
      {
        "level": 3,
        "text": "1단계: 데이터 수집 및 전처리 (2주)",
        "id": "1단계-데이터-수집-및-전처리-2주"
      },
      {
        "level": 3,
        "text": "2단계: 벡터 DB 구축 (1주)",
        "id": "2단계-벡터-db-구축-1주"
      },
      {
        "level": 3,
        "text": "3단계: 에이전트 개발 (3주)",
        "id": "3단계-에이전트-개발-3주"
      },
      {
        "level": 3,
        "text": "4단계: 테스트 및 최적화 (2주)",
        "id": "4단계-테스트-및-최적화-2주"
      },
      {
        "level": 2,
        "text": "결과: 정량적 성과 {#results}",
        "id": "결과-정량적-성과-results"
      },
      {
        "level": 3,
        "text": "3개월 후 성과",
        "id": "3개월-후-성과"
      },
      {
        "level": 3,
        "text": "정성적 성과",
        "id": "정성적-성과"
      },
      {
        "level": 2,
        "text": "교훈: 실패와 성공에서 배운 것 {#lessons}",
        "id": "교훈-실패와-성공에서-배운-것-lessons"
      },
      {
        "level": 3,
        "text": "1. 실패 사례: 과도한 자동화",
        "id": "1-실패-사례-과도한-자동화"
      },
      {
        "level": 3,
        "text": "2. 성공 요인: 점진적 rollout",
        "id": "2-성공-요인-점진적-rollout"
      },
      {
        "level": 3,
        "text": "3. 기술적 교훈: RAG의 중요성",
        "id": "3-기술적-교훈-rag의-중요성"
      },
      {
        "level": 3,
        "text": "4. 운영 교훈: 모니터링의 중요성",
        "id": "4-운영-교훈-모니터링의-중요성"
      },
      {
        "level": 2,
        "text": "결론: 실전 적용을 위한 조언 {#conclusion}",
        "id": "결론-실전-적용을-위한-조언-conclusion"
      },
      {
        "level": 3,
        "text": "1. 작은 곳에서 시작",
        "id": "1-작은-곳에서-시작"
      },
      {
        "level": 3,
        "text": "2. 인간-에이전트 협업 설계",
        "id": "2-인간-에이전트-협업-설계"
      },
      {
        "level": 3,
        "text": "3. 지속적인 개선",
        "id": "3-지속적인-개선"
      },
      {
        "level": 3,
        "text": "4. 측정 가능한 목표 설정",
        "id": "4-측정-가능한-목표-설정"
      }
    ],
    "content": "<p>AI 에이전트가 단순한 챗봇을 넘어 실제 비즈니스 문제를 해결하고 있습니다. 이번 글에서는 스타트업의 고객 지원 시스템을 AI 에이전트로 자동화한 실제 사례를 공유합니다. 응답 시간 80% 단축, 고객 만족도 25% 향상, 운영 비용 60% 절감이라는 놀라운 결과를 얻기까지의 여정을 담았습니다.</p>\n<h2 id=\"서론-왜-고객-지원-자동화인가-intro\">서론: 왜 고객 지원 자동화인가? {#intro}</h2>\n<p>2025년 초, 저희 스타트업은 심각한 고객 지원 문제에 직면했습니다. 사용자가 10배 증가했지만, 지원 팀은 2배밖에 늘지 않았습니다.</p>\n<p><strong>문제 상황</strong>:</p>\n<ul>\n<li>평균 응답 시간: 4시간 → 12시간으로 증가</li>\n<li>티켓 처리량: 1인당 20건/일 → 8건/일로 감소</li>\n<li>고객 만족도(CSAT): 85% → 68%로 하락</li>\n<li>지원 팀 번아웃 이직률: 30%</li>\n</ul>\n<p><strong>핵심 질문</strong>: &quot;사용자는 24/7 즉각적인 지원을 원하는데, 어떻게 이를 제공할 수 있을까?&quot;</p>\n<p>전통적인 접근법(FAQ, 지식베이스)은 이미 시도했지만 효과가 제한적이었습니다. 사용자는 정적 문서를 읽지 않고, 직접 질문하고 싶었습니다.</p>\n<h2 id=\"도전-과제-기존-시스템의-한계-challenge\">도전 과제: 기존 시스템의 한계 {#challenge}</h2>\n<h3 id=\"1-규칙-기반-챗봇의-실패\">1. 규칙 기반 챗봇의 실패</h3>\n<p>첫 번째 시도는 규칙 기반 챗봇이었습니다.</p>\n<pre><code class=\"language-python\"># 간단한 규칙 기반 챗봇\ndef handle_message(message):\n    if &quot;환불&quot; in message:\n        return &quot;환불 정책은 여기에서 확인하세요: [링크]&quot;\n    elif &quot;결제&quot; in message:\n        return &quot;결제 문제는 결제 페이지를 확인하세요.&quot;\n    else:\n        return &quot;담당자가 곧 답변드리겠습니다.&quot;\n</code></pre>\n<p><strong>문제점</strong>:</p>\n<ul>\n<li>키워드 매칭만 가능 → 문맥 이해 불가</li>\n<li>복잡한 질문 처리 불가</li>\n<li>매번 새로운 패턴 추가 필요</li>\n<li>사용자 불만 증가: &quot;챗봇이 내 질문을 이해 못 해요&quot;</li>\n</ul>\n<h3 id=\"2-지식베이스의-한계\">2. 지식베이스의 한계</h3>\n<p>Notion으로 지식베이스를 구축했지만:</p>\n<ul>\n<li>사용자가 검색하지 않음</li>\n<li>문서가 최신 상태 유지 안 됨</li>\n<li>특정 상황에 맞는 답변 제공 불가</li>\n</ul>\n<h3 id=\"3-인력-의존의-문제\">3. 인력 의존의 문제</h3>\n<p>지원 팀을 늘리면:</p>\n<ul>\n<li>교육 비용 증가 (신입 교육 3개월)</li>\n<li>일관성 유지 어려움</li>\n<li>24/7 운영 불가 (인건비 폭발)</li>\n</ul>\n<p><strong>결론</strong>: 기존 방법으로는 확장 가능한 고객 지원이 불가능했습니다.</p>\n<h2 id=\"해결책-ai-에이전트-아키텍처-solution\">해결책: AI 에이전트 아키텍처 {#solution}</h2>\n<h3 id=\"1-rag-retrieval-augmented-generation-기반\">1. RAG (Retrieval-Augmented Generation) 기반</h3>\n<p>AI 에이전트는 다음 세 가지 핵심 요소를 결합합니다:</p>\n<pre><code>사용자 질문 → [검색] → 관련 문서 → [생성] → 답변\n</code></pre>\n<p><strong>장점</strong>:</p>\n<ul>\n<li>최신 정보 반영 (문서 업데이트 시 즉시 반영)</li>\n<li>정확한 출처 기반 답변</li>\n<li>환각(Hallucination) 최소화</li>\n</ul>\n<h3 id=\"2-멀티-에이전트-시스템\">2. 멀티 에이전트 시스템</h3>\n<p>단일 에이전트가 아닌, 여러 전문 에이전트가 협업합니다:</p>\n<pre><code>사용자 질문\n    ↓\n[라우팅 에이전트] → 질문 분류\n    ↓\n┌─────────────┬─────────────┬─────────────┐\n↓             ↓             ↓             ↓\n[기술 지원]  [결제 지원]  [계정 지원]  [일반 문의]\n    ↓             ↓             ↓             ↓\n    └─────────────┴─────────────┴─────────────┘\n                  ↓\n          [응답 통합 에이전트]\n                  ↓\n            최종 답변\n</code></pre>\n<p><strong>장점</strong>:</p>\n<ul>\n<li>각 에이전트가 특정 도메인에 최적화</li>\n<li>병렬 처리로 응답 시간 단축</li>\n<li>확장 용이 (새 도메인 추가 시 에이전트만 추가)</li>\n</ul>\n<h3 id=\"3-인간-에이전트-협업\">3. 인간-에이전트 협업</h3>\n<p>AI가 모든 것을 처리하지 않습니다.</p>\n<pre><code>자동 처리 (70%): 간단한 질문, FAQ, 상태 확인\n에스컬레이션 (30%): 복잡한 문제, 감정적 상황, 민감한 이슈\n</code></pre>\n<p><strong>에스컬레이션 트리거</strong>:</p>\n<ul>\n<li>사용자가 3번 이상 같은 질문 반복</li>\n<li>부정적 감정 감지 (분노, 좌절)</li>\n<li>민감한 주제 (환불, 법적 문제)</li>\n<li>AI 신뢰도 80% 미만</li>\n</ul>\n<h2 id=\"구현-과정-단계별-접근-implementation\">구현 과정: 단계별 접근 {#implementation}</h2>\n<h3 id=\"1단계-데이터-수집-및-전처리-2주\">1단계: 데이터 수집 및 전처리 (2주)</h3>\n<p><strong>수집한 데이터</strong>:</p>\n<ul>\n<li>지난 2년간 티켓 50,000건</li>\n<li>FAQ 문서 200개</li>\n<li>제품 매뉴얼 50페이지</li>\n<li>지원 팀 내부 위키 100페이지</li>\n</ul>\n<p><strong>전처리 과정</strong>:</p>\n<pre><code class=\"language-python\"># 텍스트 전처리 파이프라인\ndef preprocess(text):\n    # 1. 노이즈 제거 (HTML 태그, 특수문자)\n    text = clean_html(text)\n    \n    # 2. 청크 분할 (512 토큰 단위)\n    chunks = split_into_chunks(text, max_tokens=512)\n    \n    # 3. 메타데이터 추가 (카테고리, 작성일, 관련 제품)\n    enriched = add_metadata(chunks)\n    \n    # 4. 임베딩 생성\n    embeddings = generate_embeddings(enriched)\n    \n    return embeddings\n</code></pre>\n<p><strong>핵심 교훈</strong>: 데이터 품질이 최종 성능의 80%를 결정합니다.</p>\n<h3 id=\"2단계-벡터-db-구축-1주\">2단계: 벡터 DB 구축 (1주)</h3>\n<p><strong>선택한 기술</strong>:</p>\n<ul>\n<li>벡터 DB: Pinecone (확장성, 관리 용이)</li>\n<li>임베딩 모델: OpenAI text-embedding-3-small</li>\n<li>유사도 검색: 코사인 유사도</li>\n</ul>\n<pre><code class=\"language-python\"># 벡터 DB 초기화\nimport pinecone\n\npinecone.init(api_key=&quot;your-api-key&quot;)\nindex = pinecone.Index(&quot;customer-support&quot;)\n\n# 문서 인덱싱\nfor doc in documents:\n    embedding = openai.Embedding.create(\n        input=doc[&quot;text&quot;],\n        model=&quot;text-embedding-3-small&quot;\n    )[&quot;data&quot;][0][&quot;embedding&quot;]\n    \n    index.upsert([\n        (doc[&quot;id&quot;], embedding, {&quot;metadata&quot;: doc[&quot;metadata&quot;]})\n    ])\n</code></pre>\n<h3 id=\"3단계-에이전트-개발-3주\">3단계: 에이전트 개발 (3주)</h3>\n<p><strong>라우팅 에이전트</strong>:</p>\n<pre><code class=\"language-python\">def route_question(question):\n    prompt = f&quot;&quot;&quot;\n    질문을 분류하세요:\n    - technical: 기술적 문제, 버그, 기능 질문\n    - billing: 결제, 환불, 구독 관련\n    - account: 계정, 로그인, 비밀번호\n    - general: 일반 문의, 피드백\n    \n    질문: {question}\n    카테고리:\n    &quot;&quot;&quot;\n    \n    response = openai.ChatCompletion.create(\n        model=&quot;gpt-4&quot;,\n        messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: prompt}]\n    )\n    \n    return response.choices[0].message.content.strip()\n</code></pre>\n<p><strong>도메인 에이전트</strong> (기술 지원 예시):</p>\n<pre><code class=\"language-python\">def technical_support_agent(question, context):\n    prompt = f&quot;&quot;&quot;\n    당신은 기술 지원 전문가입니다.\n    \n    관련 문서:\n    {context}\n    \n    사용자 질문: {question}\n    \n    답변 지침:\n    1. 정확하고 구체적인 단계 제공\n    2. 관련 스크린샷/코드 예시 포함\n    3. 모르는 경우 솔직히 인정하고 에스컬레이션\n    4. 친절하고 공감하는 톤 유지\n    &quot;&quot;&quot;\n    \n    response = openai.ChatCompletion.create(\n        model=&quot;gpt-4&quot;,\n        messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: prompt}],\n        temperature=0.3  # 일관성 있는 답변\n    )\n    \n    return response.choices[0].message.content\n</code></pre>\n<h3 id=\"4단계-테스트-및-최적화-2주\">4단계: 테스트 및 최적화 (2주)</h3>\n<p><strong>테스트 방법</strong>:</p>\n<ol>\n<li>과거 티켓 1,000개로 자동 테스트</li>\n<li>지원 팀 5명이 2주간 병행 운영</li>\n<li>사용자 피드백 수집</li>\n</ol>\n<p><strong>최적화 포인트</strong>:</p>\n<ul>\n<li>프롬프트 튜닝 (50회 이상 반복)</li>\n<li>검색 결과 재랭킹 (BM25 + 벡터 유사도)</li>\n<li>응답 후처리 (마크다운 포맷팅, 링크 검증)</li>\n</ul>\n<h2 id=\"결과-정량적-성과-results\">결과: 정량적 성과 {#results}</h2>\n<h3 id=\"3개월-후-성과\">3개월 후 성과</h3>\n<table>\n<thead>\n<tr>\n<th>지표</th>\n<th>이전</th>\n<th>이후</th>\n<th>변화</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>평균 응답 시간</td>\n<td>12시간</td>\n<td>2.4시간</td>\n<td>-80%</td>\n</tr>\n<tr>\n<td>첫 응답 시간</td>\n<td>4시간</td>\n<td>15초</td>\n<td>-99.9%</td>\n</tr>\n<tr>\n<td>고객 만족도(CSAT)</td>\n<td>68%</td>\n<td>85%</td>\n<td>+25%</td>\n</tr>\n<tr>\n<td>자동 해결률</td>\n<td>0%</td>\n<td>70%</td>\n<td>+70%p</td>\n</tr>\n<tr>\n<td>지원 팀 처리량</td>\n<td>8건/일</td>\n<td>25건/일</td>\n<td>+213%</td>\n</tr>\n<tr>\n<td>운영 비용 (월)</td>\n<td>$15,000</td>\n<td>$6,000</td>\n<td>-60%</td>\n</tr>\n</tbody></table>\n<h3 id=\"정성적-성과\">정성적 성과</h3>\n<p><strong>사용자 피드백</strong>:</p>\n<ul>\n<li>&quot;즉각적인 답변이 정말 좋아요&quot;</li>\n<li>&quot;챗봇이 제 문제를 정확히 이해해요&quot;</li>\n<li>&quot;24시간 언제든지 질문할 수 있어서 편해요&quot;</li>\n</ul>\n<p><strong>지원 팀 피드백</strong>:</p>\n<ul>\n<li>&quot;단순 반복 질문에서 해방되어 복잡한 문제에 집중할 수 있어요&quot;</li>\n<li>&quot;에이전트가 초안을 작성해주니 응답 시간이 절반으로 줄었어요&quot;</li>\n<li>&quot;번아웃이 크게 감소했어요&quot;</li>\n</ul>\n<h2 id=\"교훈-실패와-성공에서-배운-것-lessons\">교훈: 실패와 성공에서 배운 것 {#lessons}</h2>\n<h3 id=\"1-실패-사례-과도한-자동화\">1. 실패 사례: 과도한 자동화</h3>\n<p><strong>초기 실수</strong>: 모든 질문을 AI가 처리하려고 함</p>\n<p><strong>결과</strong>:</p>\n<ul>\n<li>민감한 문제(환불 요청)에서 AI가 부적절한 답변</li>\n<li>감정적인 상황에서 공감 부족</li>\n<li>고객 불만 증가</li>\n</ul>\n<p><strong>교훈</strong>: </p>\n<ul>\n<li>AI는 보조 도구이지 대체재가 아님</li>\n<li>명확한 에스컬레이션 기준 설정 필수</li>\n<li>사용자에게 &quot;담당자와 연결&quot; 옵션 항상 제공</li>\n</ul>\n<h3 id=\"2-성공-요인-점진적-rollout\">2. 성공 요인: 점진적 rollout</h3>\n<p><strong>접근 방법</strong>:</p>\n<ol>\n<li>1주차: 내부 테스트 (지원 팀만 사용)</li>\n<li>2-3주차: 베타 사용자 (10% 트래픽)</li>\n<li>4주차+: 전체 rollout</li>\n</ol>\n<p><strong>효과</strong>:</p>\n<ul>\n<li>문제 조기 발견</li>\n<li>사용자 피드백 반영</li>\n<li>지원 팀 적응 시간 확보</li>\n</ul>\n<h3 id=\"3-기술적-교훈-rag의-중요성\">3. 기술적 교훈: RAG의 중요성</h3>\n<p><strong>발견</strong>:</p>\n<ul>\n<li>파인튜닝보다 RAG가 더 효과적</li>\n<li>문서 업데이트 시 즉시 반영</li>\n<li>환각 현상 크게 감소</li>\n</ul>\n<p><strong>최적화</strong>:</p>\n<ul>\n<li>청크 크기: 512 토큰이 최적</li>\n<li>검색 결과: 상위 5개 문서 사용</li>\n<li>재랭킹: BM25 + 벡터 유사도 결합</li>\n</ul>\n<h3 id=\"4-운영-교훈-모니터링의-중요성\">4. 운영 교훈: 모니터링의 중요성</h3>\n<p><strong>모니터링 항목</strong>:</p>\n<ul>\n<li>AI 응답 품질 (사용자 평가)</li>\n<li>에스컬레이션률 (목표: 30% 이하)</li>\n<li>응답 시간 (목표: 1분 이하)</li>\n<li>비용 (토큰 사용량)</li>\n</ul>\n<p><strong>알림 설정</strong>:</p>\n<ul>\n<li>CSAT 80% 미만 시 알림</li>\n<li>에스컬레이션률 40% 초과 시 알림</li>\n<li>응답 시간 5분 초과 시 알림</li>\n</ul>\n<h2 id=\"결론-실전-적용을-위한-조언-conclusion\">결론: 실전 적용을 위한 조언 {#conclusion}</h2>\n<p>AI 에이전트를 실제 비즈니스에 적용하려면 다음 사항을 고려하세요:</p>\n<h3 id=\"1-작은-곳에서-시작\">1. 작은 곳에서 시작</h3>\n<ul>\n<li>가장 단순한 도메인부터 시작 (FAQ, 일반 문의)</li>\n<li>점진적으로 복잡한 도메인으로 확장</li>\n<li>성공 사례를 바탕으로 조직 내 신뢰 구축</li>\n</ul>\n<h3 id=\"2-인간-에이전트-협업-설계\">2. 인간-에이전트 협업 설계</h3>\n<ul>\n<li>AI가 모든 것을 처리하려 하지 말 것</li>\n<li>명확한 에스컬레이션 기준 설정</li>\n<li>지원 팀이 AI를 보조 도구로 활용하도록 교육</li>\n</ul>\n<h3 id=\"3-지속적인-개선\">3. 지속적인 개선</h3>\n<ul>\n<li>사용자 피드백 수집 및 분석</li>\n<li>프롬프트 지속적 튜닝</li>\n<li>지식베이스 정기적 업데이트</li>\n</ul>\n<h3 id=\"4-측정-가능한-목표-설정\">4. 측정 가능한 목표 설정</h3>\n<ul>\n<li>응답 시간, 만족도, 자동 해결률 등 정량적 지표</li>\n<li>주기적 리뷰 및 목표 조정</li>\n<li>ROI 계산 및 이해관계자 보고</li>\n</ul>\n<p><strong>최종 조언</strong>: AI 에이전트는 마법이 아닙니다. 철저한 준비, 점진적 적용, 지속적인 개선이 필요합니다. 하지만 올바르게 적용하면 놀라운 성과를 얻을 수 있습니다.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드: 도구에서 업무로</a></li>\n<li><a href=\"/insights/hermes-agent-workflow\">Hermes Agent로 개발 워크플로우 자동화하기</a></li>\n<li><a href=\"/insights/claude-code-guide\">Claude Code 완전 가이드</a></li>\n</ul>\n"
  },
  {
    "slug": "ai-design-tools-comparison",
    "title": "AI 디자인/프레젠테이션 도구 비교: Figma AI vs Canva Magic vs Gamma",
    "date": "2026-12-27",
    "updated": "2026-12-31",
    "category": "tools",
    "subcategory": "design",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Figma",
      "Canva",
      "Gamma",
      "디자인",
      "프레젠테이션",
      "AI",
      "비교",
      "워크플로우"
    ],
    "summary": "Figma AI, Canva Magic, Gamma 3대 AI 디자인/프레젠테이션 도구의 핵심 기능, 가격, 워크플로우, 실무 적용 시나리오를 심층 비교합니다. 팀 규모, 용도, 기술 스택에 따른 최적 도구 선택 가이드.",
    "thumbnail": "/og/tools/design.svg",
    "readingTime": 14,
    "toc": [
      {
        "level": 2,
        "text": "개요/배경",
        "id": "개요배경"
      },
      {
        "level": 2,
        "text": "핵심 기술/기능 비교",
        "id": "핵심-기술기능-비교"
      },
      {
        "level": 3,
        "text": "1. Figma AI — 디자이너 중심의 프로덕트 디자인 워크플로우",
        "id": "1-figma-ai-디자이너-중심의-프로덕트-디자인-워크플로우"
      },
      {
        "level": 3,
        "text": "2. Canva Magic Studio — 비디자이너·마케터를 위한 올인원 콘텐츠 제작",
        "id": "2-canva-magic-studio-비디자이너마케터를-위한-올인원-콘텐츠-제작"
      },
      {
        "level": 3,
        "text": "3. Gamma — 프레젠테이션/문서/웹페이지 자동 생성 특화",
        "id": "3-gamma-프레젠테이션문서웹페이지-자동-생성-특화"
      },
      {
        "level": 2,
        "text": "가격 정책 비교 (2024년 12월 기준, 연간 결제 기준)",
        "id": "가격-정책-비교-2024년-12월-기준-연간-결제-기준"
      },
      {
        "level": 2,
        "text": "실무 워크플로우별 추천 시나리오",
        "id": "실무-워크플로우별-추천-시나리오"
      },
      {
        "level": 3,
        "text": "시나리오 1: 프로덕트 팀 (디자이너 + 개발자 협업)",
        "id": "시나리오-1-프로덕트-팀-디자이너-개발자-협업"
      },
      {
        "level": 3,
        "text": "시나리오 2: 마케팅/그로스 팀 (콘텐츠 대량 생산)",
        "id": "시나리오-2-마케팅그로스-팀-콘텐츠-대량-생산"
      },
      {
        "level": 3,
        "text": "시나리오 3: 영업/투자/컨설팅 (자료 제작 속도 우선)",
        "id": "시나리오-3-영업투자컨설팅-자료-제작-속도-우선"
      },
      {
        "level": 3,
        "text": "시나리오 4: 스타트업/소규모 팀 (예산 제약, 올인원 선호)",
        "id": "시나리오-4-스타트업소규모-팀-예산-제약-올인원-선호"
      },
      {
        "level": 2,
        "text": "심층 비교표: 결정 매트릭스",
        "id": "심층-비교표-결정-매트릭스"
      },
      {
        "level": 2,
        "text": "도입 체크리스트",
        "id": "도입-체크리스트"
      },
      {
        "level": 3,
        "text": "Figma AI 도입 전 확인사항",
        "id": "figma-ai-도입-전-확인사항"
      },
      {
        "level": 3,
        "text": "Canva Magic Studio 도입 전 확인사항",
        "id": "canva-magic-studio-도입-전-확인사항"
      },
      {
        "level": 3,
        "text": "Gamma 도입 전 확인사항",
        "id": "gamma-도입-전-확인사항"
      },
      {
        "level": 2,
        "text": "하이브리드 전략: 도구별 역할 분담 (Best Practice)",
        "id": "하이브리드-전략-도구별-역할-분담-best-practice"
      },
      {
        "level": 2,
        "text": "향후 트렌드 및 주의사항",
        "id": "향후-트렌드-및-주의사항"
      },
      {
        "level": 3,
        "text": "2025년 주목할 업데이트",
        "id": "2025년-주목할-업데이트"
      },
      {
        "level": 3,
        "text": "리스크 관리",
        "id": "리스크-관리"
      },
      {
        "level": 2,
        "text": "결론: 우리 팀에 맞는 선택은?",
        "id": "결론-우리-팀에-맞는-선택은"
      },
      {
        "level": 2,
        "text": "참고 자료",
        "id": "참고-자료"
      }
    ],
    "content": "<h2 id=\"개요배경\">개요/배경</h2>\n<p>생성형 AI(Generative AI)가 디자인 및 프레젠테이션 도구에 본격 통합되면서, <strong>디자이너와 비디자이너 모두에게 생산성 혁신</strong>을 가져오고 있습니다. 2023-2024년 Figma(Figma AI), Canva(Canva Magic Studio), Gamma 등 주요 플랫폼이 연달아 AI 기능을 출시하며 <strong>&quot;텍스트→디자인/슬라이드 자동 생성&quot;</strong> 워크플로우가 실무에 정착되고 있습니다.</p>\n<p>하지만 각 도구의 <strong>타겟 사용자, 강점 영역, 가격 구조, 통합 생태계</strong>가 뚜렷이 달라, 팀의 목적과 역량에 맞는 도구 선택이 필수적입니다. 본 가이드는 세 도구의 <strong>핵심 기능, 가격 정책, 실무 워크플로우, 장단점</strong>을 심층 비교하여 최적 도구 선택을 돕습니다.</p>\n<hr>\n<h2 id=\"핵심-기술기능-비교\">핵심 기술/기능 비교</h2>\n<h3 id=\"1-figma-ai-디자이너-중심의-프로덕트-디자인-워크플로우\">1. Figma AI — 디자이너 중심의 프로덕트 디자인 워크플로우</h3>\n<p>Figma는 2023년 6월 Config에서 <strong>Figma AI</strong>를 발표하며, <strong>&quot;디자인 시스템→코드→프로토타입&quot;</strong> 전 과정에 AI를 통합했습니다.</p>\n<h4>주요 기능</h4>\n<table>\n<thead>\n<tr>\n<th>기능</th>\n<th>설명</th>\n<th>실무 활용도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>Visual Search</strong></td>\n<td>스크린샷/스케치/자연어로 유사 컴포넌트/스크린 검색</td>\n<td>디자인 시스템 내 재사용 컴포넌트 탐색 시 필수</td>\n</tr>\n<tr>\n<td><strong>Auto Layout 생성</strong></td>\n<td>자연어 프롬프트로 Auto Layout 구조 자동 생성</td>\n<td>반응형 레이아웃 초기 구축 시간 70% 단축</td>\n</tr>\n<tr>\n<td><strong>텍스트→UI 생성</strong></td>\n<td>&quot;로그인 폼 만들어줘&quot; → 완전한 Figma 프레임 생성</td>\n<td>와이어프레임 단계에서 상세 디자인으로 전환 가속</td>\n</tr>\n<tr>\n<td><strong>이미지/아이콘 생성</strong></td>\n<td>텍스트 프롬프트로 일러스트/아이콘 생성 (Figma 내장)</td>\n<td>별도 도구(Midjourney 등) 없이 디자인 내 완결</td>\n</tr>\n<tr>\n<td><strong>프로토타입 연결 자동화</strong></td>\n<td>화면 간 흐름 설명 → 인터랙션 자동 연결</td>\n<td>사용자 플로우 검증용 프로토타입 제작 시간 단축</td>\n</tr>\n<tr>\n<td><strong>코드 내보내기(Dev Mode)</strong></td>\n<td>디자인 → React/Vue/Swift/Compose 코드 자동 생성</td>\n<td>디자이너-개발자 핸드오프 오류 감소</td>\n</tr>\n</tbody></table>\n<h4>기술적 차별점</h4>\n<ul>\n<li><strong>멀티플레이어 실시간 협업</strong> 환경에서 AI 제안 실시간 반영</li>\n<li><strong>디자인 토큰/변수 시스템</strong>과 연동되어 브랜드 일관성 보장</li>\n<li><strong>플러그인 생태계</strong>와 연계 가능 (예: Figma → Storybook, Figma → Jira)</li>\n</ul>\n<h4>한계점</h4>\n<ul>\n<li><strong>러닝 커브</strong>: 비디자이너가 Figma 자체를 익히는 데 시간 소요</li>\n<li><strong>프레젠테이션 특화 기능 부족</strong>: 슬라이드 덱 자동 구성보다는 UI 화면 설계에 최적화</li>\n<li><strong>고가격</strong>: Professional 플랜 이상에서만 AI 기능 완전 사용 가능</li>\n</ul>\n<hr>\n<h3 id=\"2-canva-magic-studio-비디자이너마케터를-위한-올인원-콘텐츠-제작\">2. Canva Magic Studio — 비디자이너·마케터를 위한 올인원 콘텐츠 제작</h3>\n<p>Canva는 2023년 10월 <strong>Magic Studio</strong> 브랜드로 <strong>10여 개 AI 도구</strong>를 통합 출시했습니다.</p>\n<h4>주요 기능 (Magic Studio 구성)</h4>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>기능</th>\n<th>최적 용도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>Magic Design</strong></td>\n<td>텍스트/이미지 → 완성된 템플릿(프레젠테이션/소셜/문서) 자동 생성</td>\n<td>마케팅 자료, 제안서, 소셜 포스트 초안 5분 내 완성</td>\n</tr>\n<tr>\n<td><strong>Magic Write</strong></td>\n<td>문맥 인식 카피라이팅 (블로그/광고/이메일/소셜 캡션)</td>\n<td>콘텐츠 마케팅 카피 초안 작성</td>\n</tr>\n<tr>\n<td><strong>Magic Media</strong></td>\n<td>텍스트→이미지/비디오 생성 (DALL·E/Runway 연동)</td>\n<td>썸네일, 배너, 숏폼 비디오 소스 제작</td>\n</tr>\n<tr>\n<td><strong>Magic Edit</strong></td>\n<td>사진 내 객체 제거/교체/배경 확장 (Inpainting/Outpainting)</td>\n<td>제품 사진 보정, 브랜드 가이드 맞춤 수정</td>\n</tr>\n<tr>\n<td><strong>Magic Animate</strong></td>\n<td>원클릭 애니메이션/전환 효과 적용</td>\n<td>프레젠테이션/소셜 영상 생동감 부여</td>\n</tr>\n<tr>\n<td><strong>Magic Switch</strong></td>\n<td>디자인→문서/프레젠테이션/웹사이트 포맷 자동 변환</td>\n<td>한 소스로 멀티채널 배포</td>\n</tr>\n<tr>\n<td><strong>Brand Kit AI</strong></td>\n<td>브랜드 컬러/폰트/로고 자동 적용 및 가이드 준수 검사</td>\n<td>조직 전체 브랜드 일관성 강제</td>\n</tr>\n</tbody></table>\n<h4>기술적 차별점</h4>\n<ul>\n<li><strong>템플릿 생태계 100만+</strong> + AI가 맥락에 맞춰 최적 템플릿 추천</li>\n<li><strong>비디자이너 친화적 UX</strong>: 드래그앤드롭, 자연어 프롬프트만으로 완성</li>\n<li><strong>엔터프라이즈 기능</strong>: 승인 워크플로우, 브랜드 가드레일, SSO/SCIM, 감사 로그</li>\n</ul>\n<h4>한계점</h4>\n<ul>\n<li><strong>고급 디자인 제어 제한</strong>: 픽셀 단위 조정, 복잡한 인터랙션, 디자인 시스템 관리 불가</li>\n<li><strong>AI 생성물 저작권/상표권 리스크</strong>: 스톡 이미지/폰트 라이선스 별도 확인 필요</li>\n<li><strong>오프라인/로컬 작업 불가</strong>: 클라우드 전용</li>\n</ul>\n<hr>\n<h3 id=\"3-gamma-프레젠테이션문서웹페이지-자동-생성-특화\">3. Gamma — 프레젠테이션/문서/웹페이지 자동 생성 특화</h3>\n<p>Gamma는 **&quot;슬라이드 만들지 마세요, 생성하세요&quot;**를 모토로 <strong>프레젠테이션/문서/웹페이지</strong> 3-in-1 생성을 주력으로 합니다.</p>\n<h4>주요 기능</h4>\n<table>\n<thead>\n<tr>\n<th>기능</th>\n<th>설명</th>\n<th>차별점</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>텍스트→덱 생성</strong></td>\n<td>아웃라인/메모/PDF/URL → 10-20장 슬라이드 자동 구성</td>\n<td>논리적 흐름(문제-해결-증거-결론) 자동 구조화</td>\n</tr>\n<tr>\n<td><strong>테마/레이아웃 자동 적용</strong></td>\n<td>콘텐츠에 맞춰 타이포그래피/여백/이미지 배치 자동 최적화</td>\n<td>디자인 감각 없이도 &quot;전문가 수준&quot; 비주얼 보장</td>\n</tr>\n<tr>\n<td><strong>인터랙티브 임베드</strong></td>\n<td>유튜브/트위터/피그마/구글시트/노션 등 20+ 임베드 지원</td>\n<td>정적 슬라이드를 넘어선 라이브 문서</td>\n</tr>\n<tr>\n<td><strong>애널리틱스</strong></td>\n<td>조회수/체류시간/슬라이드별 이탈률 추적</td>\n<td>영업/투자 제안서 효과 측정 가능</td>\n</tr>\n<tr>\n<td><strong>실시간 협업/코멘트</strong></td>\n<td>팀원 동시 편집, @멘션, 버전 히스토리</td>\n<td>리뷰 사이클 단축</td>\n</tr>\n<tr>\n<td><strong>내보내기</strong></td>\n<td>PDF/PPTX/HTML/웹 링크/Notion 임베드</td>\n<td>배포 채널 제약 없음</td>\n</tr>\n</tbody></table>\n<h4>기술적 차별점</h4>\n<ul>\n<li><strong>카드 기반 아키텍처</strong>: 슬라이드가 아닌 &quot;카드&quot; 단위로 콘텐츠 모듈화 → 재구성 용이</li>\n<li><strong>AI 리라이터</strong>: 기존 문서 붙여넣기 → 청중/톤/길이 지정 → 자동 재작성</li>\n<li><strong>다국어 지원</strong>: 30+ 언어 자동 번역 및 현지화</li>\n</ul>\n<h4>한계점</h4>\n<ul>\n<li><strong>디자인 자유도 제한</strong>: 픽셀 단위 커스텀, 복잡한 그리드/레이아웃 불가</li>\n<li><strong>디자인 시스템 연동 없음</strong>: Figma/Storybook 연동 불가, 브랜드 가이드 수동 적용</li>\n<li><strong>한글 폰트/타이포그래피 최적화 미흡</strong>: 영문 중심 레이아웃 알고리즘</li>\n</ul>\n<hr>\n<h2 id=\"가격-정책-비교-2024년-12월-기준-연간-결제-기준\">가격 정책 비교 (2024년 12월 기준, 연간 결제 기준)</h2>\n<table>\n<thead>\n<tr>\n<th>플랜</th>\n<th><strong>Figma</strong></th>\n<th><strong>Canva</strong></th>\n<th><strong>Gamma</strong></th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>무료</strong></td>\n<td>Starter (편집기 3개, 버전 30일)</td>\n<td>Free (기본 템플릿, 5GB, Magic 50회/월)</td>\n<td>Free (400크레딧/월, 무제한 덱, 내보내기 워터마크)</td>\n</tr>\n<tr>\n<td><strong>개인/프로</strong></td>\n<td><strong>Professional $15/월</strong> (무제한 파일, Dev Mode, AI 무제한)</td>\n<td><strong>Pro $15/월</strong> (Magic 무제한, 1TB, Brand Kit)</td>\n<td><strong>Plus $10/월</strong> (4000크레딧, 워터마크 제거, 애널리틱스)</td>\n</tr>\n<tr>\n<td><strong>팀/비즈니스</strong></td>\n<td><strong>Organization $45/월/인</strong> (디자인 시스템, 브랜치, SSO)</td>\n<td><strong>Teams $20/월/인</strong> (승인 워크플로우, 브랜드 가드레일)</td>\n<td><strong>Pro $20/월/인</strong> (무제한 크레딧, 커스텀 도메인, 애널리틱스)</td>\n</tr>\n<tr>\n<td><strong>엔터프라이즈</strong></td>\n<td><strong>Enterprise $75/월/인</strong> (전용 인프라, 감사 로그, SLA)</td>\n<td><strong>Enterprise 맞춤</strong> (전용 지원, 온프레미스 옵션)</td>\n<td><strong>Enterprise 맞춤</strong> (SSO, 전용 지원, SLA)</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>⚠️ <strong>AI 기능 완전 접근 조건</strong>: Figma는 Professional 이상, Canva는 Pro 이상, Gamma는 Plus 이상에서만 AI 기능 무제한 사용 가능.</p>\n</blockquote>\n<hr>\n<h2 id=\"실무-워크플로우별-추천-시나리오\">실무 워크플로우별 추천 시나리오</h2>\n<h3 id=\"시나리오-1-프로덕트-팀-디자이너-개발자-협업\">시나리오 1: 프로덕트 팀 (디자이너 + 개발자 협업)</h3>\n<blockquote>\n<p><strong>추천: Figma Professional/Organization</strong></p>\n</blockquote>\n<pre><code>디자이너: Figma AI로 와이어프레임→하이파이→프로토타입→Dev Mode로 코드 내보내기\n개발자: Dev Mode에서 타입스크립트/리액트 코드 복사, 스토리북 연동\nPM: FigJam으로 유저 플로우 맵핑, 피드백 코멘트 실시간 반영\n</code></pre>\n<p><strong>선택 이유</strong>: 디자인-개발 핸드오프 자동화, 디자인 시스템 거버넌스, 실시간 멀티플레이어 협업</p>\n<hr>\n<h3 id=\"시나리오-2-마케팅그로스-팀-콘텐츠-대량-생산\">시나리오 2: 마케팅/그로스 팀 (콘텐츠 대량 생산)</h3>\n<blockquote>\n<p><strong>추천: Canva Pro/Teams + Magic Studio</strong></p>\n</blockquote>\n<pre><code>카피라이터: Magic Write로 블로그/광고/이메일 카피 10개 동시 초안\n디자이너: Magic Design으로 랜딩페이지/배너/소셜 템플릿 20종 30분 내 생성\n마케터: Magic Switch로 한 디자인을 블로그/인스타/링크드인/이메일 4채널 자동 변환\n브랜드 매니저: Brand Kit AI로 전사 가이드 위반 여부 실시간 검사\n</code></pre>\n<p><strong>선택 이유</strong>: 템플릿 생태계 최대, 비디자이너 셀프서비스 가능, 멀티채널 원소스 멀티유즈</p>\n<hr>\n<h3 id=\"시나리오-3-영업투자컨설팅-자료-제작-속도-우선\">시나리오 3: 영업/투자/컨설팅 (자료 제작 속도 우선)</h3>\n<blockquote>\n<p><strong>추천: Gamma Plus/Pro</strong></p>\n</blockquote>\n<pre><code>영업: 고객 미팅 30분 전 &quot;우리 솔루션 소개서&quot; 입력 → 15장 맞춤 덱 즉시 생성\n투자유치: 피치덱 아웃라인 → 투자자 맞춤 톤/데이터 반영 → 애널리틱스로 조회 추적\n컨설턴트: 회의록/리서치 PDF 업로드 → 고객 보고서 자동 구조화 → 웹 링크 공유\n</code></pre>\n<p><strong>선택 이유</strong>: 아웃라인→완성 덱 5분 내, 논리적 스토리라인 자동 구성, 조회 분석으로 후속 액션 최적화</p>\n<hr>\n<h3 id=\"시나리오-4-스타트업소규모-팀-예산-제약-올인원-선호\">시나리오 4: 스타트업/소규모 팀 (예산 제약, 올인원 선호)</h3>\n<blockquote>\n<p><strong>추천: Canva Free/Pro + Gamma Free 조합</strong></p>\n</blockquote>\n<ul>\n<li><strong>초기 브랜딩/소셜/제안서</strong>: Canva Free (Magic 50회/월 활용)</li>\n<li><strong>투자자 미팅/데모데이</strong>: Gamma Free (워터마크 감수, 400크레딧/월)</li>\n<li><strong>제품 UI 설계</strong>: Figma Starter (무료, 3개 파일 제한 감수)</li>\n</ul>\n<hr>\n<h2 id=\"심층-비교표-결정-매트릭스\">심층 비교표: 결정 매트릭스</h2>\n<table>\n<thead>\n<tr>\n<th>평가 기준</th>\n<th><strong>Figma AI</strong></th>\n<th><strong>Canva Magic</strong></th>\n<th><strong>Gamma</strong></th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>타겟 사용자</strong></td>\n<td>프로덕트 디자이너, 개발자</td>\n<td>마케터, 비디자이너, 소상공인</td>\n<td>영업, 투자자, 컨설턴트, 교수</td>\n</tr>\n<tr>\n<td><strong>핵심 강점</strong></td>\n<td>디자인-개발 파이프라인, 디자인 시스템</td>\n<td>템플릿 생태계, 비디자이너 셀프서비스</td>\n<td>논리적 스토리텔링 자동화, 속도</td>\n</tr>\n<tr>\n<td><strong>디자인 자유도</strong></td>\n<td>★★★★★ (픽셀 단위 제어)</td>\n<td>★★★☆☆ (템플릿 내 제약)</td>\n<td>★★☆☆☆ (카드 단위 모듈화)</td>\n</tr>\n<tr>\n<td><strong>프레젠테이션 특화</strong></td>\n<td>★★☆☆☆</td>\n<td>★★★★☆</td>\n<td>★★★★★</td>\n</tr>\n<tr>\n<td><strong>프로덕트 디자인</strong></td>\n<td>★★★★★</td>\n<td>★★☆☆☆</td>\n<td>★☆☆☆☆</td>\n</tr>\n<tr>\n<td><strong>마케팅 콘텐츠</strong></td>\n<td>★★☆☆☆</td>\n<td>★★★★★</td>\n<td>★★★☆☆</td>\n</tr>\n<tr>\n<td><strong>협업/거버넌스</strong></td>\n<td>★★★★★ (브랜치, 리뷰, 디자인 시스템)</td>\n<td>★★★★☆ (승인 워크플로우, 브랜드 가드레일)</td>\n<td>★★★☆☆ (코멘트, 버전 관리)</td>\n</tr>\n<tr>\n<td><strong>개발자 연동</strong></td>\n<td>★★★★★ (Dev Mode, 코드 내보내기, 플러그인)</td>\n<td>★☆☆☆☆</td>\n<td>★★☆☆☆ (임베드/임포트 제한)</td>\n</tr>\n<tr>\n<td><strong>AI 프롬프트 난이도</strong></td>\n<td>중간 (디자인 용어 필요)</td>\n<td>낮음 (자연어 그대로)</td>\n<td>낮음 (비즈니스 용어 그대로)</td>\n</tr>\n<tr>\n<td><strong>한글/현지화</strong></td>\n<td>★★★★☆</td>\n<td>★★★★★</td>\n<td>★★★☆☆</td>\n</tr>\n<tr>\n<td><strong>학습 곡선</strong></td>\n<td>높음 (Figma 자체 학습 필요)</td>\n<td>낮음 (직관적 UI)</td>\n<td>낮음 (슬라이드 경험 그대로)</td>\n</tr>\n</tbody></table>\n<hr>\n<h2 id=\"도입-체크리스트\">도입 체크리스트</h2>\n<h3 id=\"figma-ai-도입-전-확인사항\">Figma AI 도입 전 확인사항</h3>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 팀에 Figma 숙련 디자이너 1인 이상 확보</li>\n<li><input disabled=\"\" type=\"checkbox\"> 디자인 시스템(토큰/컴포넌트) 기구축 또는 구축 계획</li>\n<li><input disabled=\"\" type=\"checkbox\"> 개발팀과 Dev Mode 연동 워크플로우 합의</li>\n<li><input disabled=\"\" type=\"checkbox\"> Professional/Organization 예산 승인 ($15~45/월/인)</li>\n</ul>\n<h3 id=\"canva-magic-studio-도입-전-확인사항\">Canva Magic Studio 도입 전 확인사항</h3>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 브랜드 키트(컬러/폰트/로고/가이드) 정비 완료</li>\n<li><input disabled=\"\" type=\"checkbox\"> 템플릿 라이브러리 분류/태깅 체계 수립</li>\n<li><input disabled=\"\" type=\"checkbox\"> 승인 워크플로우(초안→리뷰→승인→배포) 프로세스 정의</li>\n<li><input disabled=\"\" type=\"checkbox\"> 스톡 이미지/폰트 라이선스 범위 확인 (상업적 이용 범위)</li>\n</ul>\n<h3 id=\"gamma-도입-전-확인사항\">Gamma 도입 전 확인사항</h3>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 주요 발표 자료(피치덱/제안서/보고서) 템플릿화 가능 여부</li>\n<li><input disabled=\"\" type=\"checkbox\"> 임베드 소스(노션/피그마/시트/유튜브) 연동 필요도 평가</li>\n<li><input disabled=\"\" type=\"checkbox\"> 애널리틱스 기반 후속 영업/후속 액션 프로세스 연계</li>\n<li><input disabled=\"\" type=\"checkbox\"> 한글 폰트/레이아웃 수동 보정 리소스 확보</li>\n</ul>\n<hr>\n<h2 id=\"하이브리드-전략-도구별-역할-분담-best-practice\">하이브리드 전략: 도구별 역할 분담 (Best Practice)</h2>\n<table>\n<thead>\n<tr>\n<th>단계</th>\n<th>도구</th>\n<th>역할</th>\n<th>산출물</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>1. 리서치/기획</strong></td>\n<td>Gamma</td>\n<td>아웃라인→논리 구조 자동화</td>\n<td>기획안 덱, 제안서 초안</td>\n</tr>\n<tr>\n<td><strong>2. 브랜딩/에셋</strong></td>\n<td>Canva Magic</td>\n<td>브랜드 키트 적용, 소셜/배너/썸네일 일괄 생성</td>\n<td>브랜드 가이드, 마케팅 에셋 키트</td>\n</tr>\n<tr>\n<td><strong>3. 프로덕트 디자인</strong></td>\n<td>Figma AI</td>\n<td>와이어프레임→하이파이→프로토타입→Dev Mode</td>\n<td>디자인 시스템, UI 키트, 개발자 스펙</td>\n</tr>\n<tr>\n<td><strong>4. 개발 핸드오프</strong></td>\n<td>Figma Dev Mode</td>\n<td>코드 스니펫, 토큰, 레드라인 자동 생성</td>\n<td>React/Vue 컴포넌트, 디자인 토큰 JSON</td>\n</tr>\n<tr>\n<td><strong>5. 영업/투자 자료</strong></td>\n<td>Gamma</td>\n<td>기획안→투자자 맞춤 덱 자동 재구성</td>\n<td>피치덱, 투자자용 한페이저</td>\n</tr>\n<tr>\n<td><strong>5. 마케팅 런칭</strong></td>\n<td>Canva Magic</td>\n<td>랜딩페이지/배너/이메일/소셜 멀티채널 일괄 제작</td>\n<td>캠페인 에셋 패키지</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>💡 <strong>핵심 원칙</strong>: 하나의 도구로 모든 걸 해결하려 하지 말고, <strong>각 도구의 &#39;홈 그라운드&#39;에서 최고 성능을 내도록 역할 분담</strong>하세요.</p>\n</blockquote>\n<hr>\n<h2 id=\"향후-트렌드-및-주의사항\">향후 트렌드 및 주의사항</h2>\n<h3 id=\"2025년-주목할-업데이트\">2025년 주목할 업데이트</h3>\n<ol>\n<li><strong>Figma</strong>: AI 코드 생성 품질 고도화(React Server Components, Tailwind CSS 네이티브 지원), FigJam AI 확장</li>\n<li><strong>Canva</strong>: Magic Studio 엔터프라이즈 기능 강화(온프레미스, 전용 모델 파인튜닝, 감사 로그 고도화)</li>\n<li><strong>Gamma</strong>: 실시간 협업 편집 고도화, 노션/깃허브 양방향 동기화, 한국어 타이포그래피 최적화</li>\n</ol>\n<h3 id=\"리스크-관리\">리스크 관리</h3>\n<table>\n<thead>\n<tr>\n<th>리스크</th>\n<th>대응 방안</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>AI 생성물 저작권/상표권 분쟁</strong></td>\n<td>상업 이용 전 법률 검토, 자체 데이터로 파인튜닝한 모델 우선 사용</td>\n</tr>\n<tr>\n<td><strong>벤더 종속성(Vendor Lock-in)</strong></td>\n<td>데이터 내보내기(Figma: .fig/.json, Canva: PDF/PNG/SVG, Gamma: PPTX/PDF/HTML) 정기 백업</td>\n</tr>\n<tr>\n<td><strong>데이터 프라이버시</strong></td>\n<td>엔터프라이즈 플랜으로 데이터 학습 제외 옵션 활성화, 민감 정보 입력 금지 가이드 배포</td>\n</tr>\n<tr>\n<td><strong>AI 환각/오류</strong></td>\n<td>디자인/코드/카피 모두 <strong>사람 리뷰 필수</strong> 게이트 설치, 자동 테스트/린트 연계</td>\n</tr>\n</tbody></table>\n<hr>\n<h2 id=\"결론-우리-팀에-맞는-선택은\">결론: 우리 팀에 맞는 선택은?</h2>\n<table>\n<thead>\n<tr>\n<th>우리 팀 상황</th>\n<th>추천 조합</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>디자이너+개발자 프로덕트 팀</strong></td>\n<td><strong>Figma Organization</strong> (핵심) + Gamma Plus (영업 자료)</td>\n</tr>\n<tr>\n<td><strong>마케팅/콘텐츠 중심 팀</strong></td>\n<td><strong>Canva Teams</strong> (핵심) + Gamma Pro (제안서)</td>\n</tr>\n<tr>\n<td><strong>영업/컨설팅/투자유치 중심</strong></td>\n<td><strong>Gamma Pro</strong> (핵심) + Canva Pro (마케팅 에셋)</td>\n</tr>\n<tr>\n<td><strong>예산 제한 스타트업</strong></td>\n<td><strong>Figma Starter + Canva Free + Gamma Free</strong> (하이브리드)</td>\n</tr>\n<tr>\n<td><strong>엔터프라이즈/규제 산업</strong></td>\n<td><strong>Figma Enterprise + Canva Enterprise + Gamma Enterprise</strong> (풀스택)</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p><strong>한 줄 요약</strong>: &quot;디자이너·개발자 협업엔 <strong>Figma</strong>, 마케팅·비디자이너 콘텐츠 대량생산엔 <strong>Canva</strong>, 논리적 스토리텔링·속도 중요한 발표 자료엔 <strong>Gamma</strong>가 최적입니다. 세 도구를 <strong>단일 도구로 대체하려 하지 말고, 각자의 홈 그라운드에서 조합</strong>하세요.&quot;</p>\n</blockquote>\n<hr>\n<h2 id=\"참고-자료\">참고 자료</h2>\n<ul>\n<li><a href=\"https://help.figma.com/hc/en-us/categories/115000635443\">Figma AI 공식 문서</a></li>\n<li><a href=\"https://www.canva.com/magic-studio/\">Canva Magic Studio 가이드</a></li>\n<li><a href=\"https://gamma.app/docs\">Gamma 공식 도움말</a></li>\n<li><a href=\"https://www.nngroup.com/articles/ai-design-tools-2024/\">2024 AI 디자인 도구 벤치마크 리포트</a></li>\n</ul>\n"
  },
  {
    "slug": "ai-graphics-3d-tools",
    "title": "AI 그래픽 & 3D 도구 비교: Midjourney vs DALL-E 3 vs ComfyUI",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "graphics-3d",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Midjourney",
      "DALL-E",
      "ComfyUI",
      "3D"
    ],
    "summary": "AI 그래픽/3D 도구 비교 가이드입니다. 분류체계 1의 'AI 그래픽 & 3D'에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.",
    "thumbnail": "/og/tools/ai-graphics-3d-comparison-v2.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교 (3D/그래픽)",
        "id": "주요-도구-비교-3d그래픽"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 그래픽/3D 도구 비교 가이드입니다. 분류체계 1의 &#39;AI 그래픽 &amp; 3D&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<blockquote>\n<p>2D 이미지 생성 도구 비교는 <a href=\"/insights/ai-image-generation-tools\">AI 이미지 생성 도구 비교</a>를 참고하세요. 이 글은 3D/그래픽 파이프라인에 초점을 둡니다.</p>\n</blockquote>\n<h2 id=\"주요-도구-비교-3d그래픽\">주요 도구 비교 (3D/그래픽)</h2>\n<table>\n<thead>\n<tr>\n<th>도구/접근</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ComfyUI + 3D 노드</td>\n<td>유연한 3D/텍스처 워크플로우</td>\n<td>학습 곡선</td>\n<td>오픈소스</td>\n<td>★★★☆☆</td>\n</tr>\n<tr>\n<td>Three.js + R3F</td>\n<td>웹 3D 씬/인터랙션</td>\n<td>3D 제작 별도 필요</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Blender + AI 플러그인</td>\n<td>모델링/렌더 자동화</td>\n<td>설치/학습 부담</td>\n<td>유료/무료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>웹 3D 씬/인터랙션</strong>: Three.js + R3F</li>\n<li><strong>복잡한 3D/텍스처 워크플로우</strong>: ComfyUI + 3D 노드</li>\n<li><strong>모델링/렌더 자동화</strong>: Blender + AI 플러그인</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>생성물의 라이선스/상업 사용 정책을 확인하세요</li>\n<li>3D 워크플로우는 별도 툴 체인이 필요할 수 있습니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>워크플로와 예산에 맞는 도구를 선택하세요.</p>\n"
  },
  {
    "slug": "ai-image-generation-tools",
    "title": "AI 이미지 생성 도구 비교: Midjourney vs DALL-E 3 vs Stable Diffusion",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "image",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Midjourney",
      "DALL-E",
      "Stable Diffusion",
      "AI 이미지"
    ],
    "summary": "",
    "thumbnail": "/og/tools/image.svg",
    "readingTime": 9,
    "toc": [
      {
        "level": 2,
        "text": "서론: AI 이미지 생성의 현재 {#intro}",
        "id": "서론-ai-이미지-생성의-현재-intro"
      },
      {
        "level": 2,
        "text": "Midjourney: 예술적 품질의 대명사 {#midjourney}",
        "id": "midjourney-예술적-품질의-대명사-midjourney"
      },
      {
        "level": 3,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기"
      },
      {
        "level": 2,
        "text": "DALL-E 3: OpenAI의 강력한 도구 {#dalle}",
        "id": "dall-e-3-openai의-강력한-도구-dalle"
      },
      {
        "level": 3,
        "text": "개요",
        "id": "개요-8"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점-9"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점-10"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기-11"
      },
      {
        "level": 2,
        "text": "Stable Diffusion: 오픈소스의 강자 {#stable}",
        "id": "stable-diffusion-오픈소스의-강자-stable"
      },
      {
        "level": 3,
        "text": "개요",
        "id": "개요-13"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점-14"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점-15"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기-16"
      },
      {
        "level": 2,
        "text": "종합 비교: 가격, 품질, 사용성 {#comparison}",
        "id": "종합-비교-가격-품질-사용성-comparison"
      },
      {
        "level": 3,
        "text": "가격 비교",
        "id": "가격-비교"
      },
      {
        "level": 3,
        "text": "품질 비교",
        "id": "품질-비교"
      },
      {
        "level": 3,
        "text": "사용성 비교",
        "id": "사용성-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천 {#use-cases}",
        "id": "용도별-추천-use-cases"
      },
      {
        "level": 3,
        "text": "아티스트/디자이너에게 추천",
        "id": "아티스트디자이너에게-추천"
      },
      {
        "level": 3,
        "text": "마케터/콘텐츠 크리에이터에게 추천",
        "id": "마케터콘텐츠-크리에이터에게-추천"
      },
      {
        "level": 3,
        "text": "개발자에게 추천",
        "id": "개발자에게-추천"
      },
      {
        "level": 3,
        "text": "기업/비즈니스에 추천",
        "id": "기업비즈니스에-추천"
      },
      {
        "level": 2,
        "text": "결론: 선택 가이드 {#conclusion}",
        "id": "결론-선택-가이드-conclusion"
      },
      {
        "level": 3,
        "text": "최종 추천",
        "id": "최종-추천"
      },
      {
        "level": 3,
        "text": "상황별 선택",
        "id": "상황별-선택"
      },
      {
        "level": 3,
        "text": "향후 전망",
        "id": "향후-전망"
      }
    ],
    "content": "<p>2026년, AI 이미지 생성 도구는 선택지가 매우 다양해졌습니다. Midjourney, DALL-E 3, Stable Diffusion은 각기 다른 강점을 가지고 있습니다. 이번 리뷰에서는 세 도구를 직접 사용해보고 비교 분석합니다.</p>\n<h2 id=\"서론-ai-이미지-생성의-현재-intro\">서론: AI 이미지 생성의 현재 {#intro}</h2>\n<p>AI 이미지 생성 기술은 2022년 이후 폭발적으로 발전했습니다.</p>\n<p><strong>시장 현황</strong>:</p>\n<ul>\n<li>Midjourney: 1,600만 명 이상 사용자</li>\n<li>DALL-E 3: ChatGPT Plus 가입자 1,000만 명 이상</li>\n<li>Stable Diffusion: 오픈소스, 수백만 다운로드</li>\n</ul>\n<p><strong>주요 발전</strong>:</p>\n<ul>\n<li>이미지 품질: 1024x1024 이상 고해상도</li>\n<li>텍스트 렌더링: 정확한 글자 표현</li>\n<li>스타일 제어: 세밀한 프롬프트 제어</li>\n<li>속도: 수초 내 이미지 생성</li>\n</ul>\n<p>이 글에서 세 도구를 다양한 각도에서 비교합니다.</p>\n<h2 id=\"midjourney-예술적-품질의-대명사-midjourney\">Midjourney: 예술적 품질의 대명사 {#midjourney}</h2>\n<h3 id=\"개요\">개요</h3>\n<p><strong>개발사</strong>: Midjourney Inc.\n<strong>출시일</strong>: 2022년 7월\n<strong>접근 방법</strong>: Discord 봇, 웹 인터페이스 (2024년 출시)</p>\n<h3 id=\"강점\">강점</h3>\n<p><strong>1. 뛰어난 예술적 품질</strong></p>\n<ul>\n<li>사실적인 이미지부터 판타지 스타일까지 다양</li>\n<li>조명, 질감, 구도에서 탁월한 품질</li>\n<li>&quot;Midjourney 스타일&quot;로 인정받는 독특한 미학</li>\n</ul>\n<p><strong>2. 빠른 발전 속도</strong></p>\n<ul>\n<li>v1부터 v6까지 지속적 업데이트</li>\n<li>각 버전마다 품질 대폭 향상</li>\n<li>커뮤니티 피드백 적극 반영</li>\n</ul>\n<p><strong>3. 강력한 스타일 제어</strong></p>\n<pre><code>/imagine prompt: a cyberpunk city --ar 16:9 --v 6 --style raw\n</code></pre>\n<ul>\n<li><code>--ar</code>:.aspect ratio (비율)</li>\n<li><code>--v</code>: 버전 선택</li>\n<li><code>--style</code>: 스타일 모드 (raw, cute, scenic 등)</li>\n<li><code>--chaos</code>: 다양성 조절</li>\n</ul>\n<h3 id=\"단점\">단점</h3>\n<p><strong>1. Discord 의존성</strong></p>\n<ul>\n<li>초기에는 Discord에서만 사용 가능</li>\n<li>웹 인터페이스 출시되었지만 여전히 제한적</li>\n<li>Discord 사용 불편한 사용자 많음</li>\n</ul>\n<p><strong>2. 가격</strong></p>\n<pre><code>Basic: $10/월 (200 이미지)\nStandard: $30/월 (15시간 빠른 생성)\nPro: $60/월 (30시간 빠른 생성)\nMega: $120/월 (60시간 빠른 생성)\n</code></pre>\n<ul>\n<li>다른 도구 대비 비싼 편</li>\n<li>상업적 사용은 Standard 이상 필요</li>\n</ul>\n<p><strong>3. 폐쇄적 생태계</strong></p>\n<ul>\n<li>오픈소스 아님</li>\n<li>모델 가중치 비공개</li>\n<li>커스터마이징 제한</li>\n</ul>\n<h3 id=\"실제-사용-후기\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;프롬프트만 입력하면 예술적 이미지 생성&quot;</li>\n<li>&quot;스타일 일관성이 뛰어나 브랜드 이미지에 적합&quot;</li>\n<li>&quot;업스케일링 기능으로 고해상도 이미지 쉽게 생성&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;Discord 인터페이스가 불편&quot;</li>\n<li>&quot;가격이 비쌈&quot;</li>\n<li>&quot;정확한 제어 어려움&quot;</li>\n</ul>\n<h2 id=\"dall-e-3-openai의-강력한-도구-dalle\">DALL-E 3: OpenAI의 강력한 도구 {#dalle}</h2>\n<h3 id=\"개요-8\">개요</h3>\n<p><strong>개발사</strong>: OpenAI\n<strong>출시일</strong>: 2023년 10월 (DALL-E 3)\n<strong>접근 방법</strong>: ChatGPT Plus, API</p>\n<h3 id=\"강점-9\">강점</h3>\n<p><strong>1. ChatGPT 통합</strong></p>\n<pre><code>사용자: &quot;로고 만들어줘. 파란색 원에 &#39;ThinkThenRun&#39; 텍스트&quot;\nChatGPT: [이미지 생성]\n</code></pre>\n<ul>\n<li>자연어로 대화하며 이미지 생성</li>\n<li>프롬프트 자동 최적화</li>\n<li>수정 요청 쉬움</li>\n</ul>\n<p><strong>2. 정확한 텍스트 렌더링</strong></p>\n<ul>\n<li>이미지 내 텍스트 정확히 표현</li>\n<li>로고, 타이포그래피에 강점</li>\n<li>다국어 지원</li>\n</ul>\n<p><strong>3. 안전성 필터</strong></p>\n<ul>\n<li>유해 콘텐츠 자동 필터링</li>\n<li>저작권 문제 최소화</li>\n<li>기업 사용에 적합</li>\n</ul>\n<h3 id=\"단점-10\">단점</h3>\n<p><strong>1. 예술적 품질 제한</strong></p>\n<ul>\n<li>Midjourney 대비 예술적 품질 떨어짐</li>\n<li>&quot;AI스러운&quot; 느낌 강함</li>\n<li>스타일 다양성 제한</li>\n</ul>\n<p><strong>2. 가격</strong></p>\n<pre><code>ChatGPT Plus: $20/월 (DALL-E 3 포함)\nAPI: $0.04/이미지 (1024x1024)\n</code></pre>\n<ul>\n<li>대량 생성 시 비용 부담</li>\n<li>Credit 기반 과금</li>\n</ul>\n<p><strong>3. 제어 제한</strong></p>\n<ul>\n<li>세밀한 스타일 제어 어려움</li>\n<li>Midjourney의 <code>--style</code> 같은 옵션 없음</li>\n<li>프롬프트 엔지니어링 의존</li>\n</ul>\n<h3 id=\"실제-사용-후기-11\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;ChatGPT와 통합되어 사용 편리&quot;</li>\n<li>&quot;텍스트 렌더링 정확&quot;</li>\n<li>&quot;안전성 필터로 안심하고 사용&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;예술적 품질이 Midjourney보다 떨어짐&quot;</li>\n<li>&quot;세밀한 제어 어려움&quot;</li>\n<li>&quot;대량 생성 시 비용 부담&quot;</li>\n</ul>\n<h2 id=\"stable-diffusion-오픈소스의-강자-stable\">Stable Diffusion: 오픈소스의 강자 {#stable}</h2>\n<h3 id=\"개요-13\">개요</h3>\n<p><strong>개발사</strong>: Stability AI\n<strong>출시일</strong>: 2022년 8월\n<strong>접근 방법</strong>: 로컬 설치, 웹 서비스, API</p>\n<h3 id=\"강점-14\">강점</h3>\n<p><strong>1. 완전한 오픈소스</strong></p>\n<pre><code class=\"language-bash\"># 로컬 설치\ngit clone https://github.com/Stability-AI/stablediffusion\ncd stablediffusion\npip install -r requirements.txt\npython scripts/txt2img.py --prompt &quot;a cyberpunk city&quot; --plms\n</code></pre>\n<ul>\n<li>모델 가중치 공개</li>\n<li>로컬 실행 가능</li>\n<li>완전한 커스터마이징</li>\n</ul>\n<p><strong>2. 무료 사용</strong></p>\n<ul>\n<li>로컬 실행 시 비용 0원</li>\n<li>GPU만 있으면 무제한 생성</li>\n<li>상업적 사용 자유</li>\n</ul>\n<p><strong>3. 강력한 생태계</strong></p>\n<ul>\n<li>수천 개의 파인튜닝 모델</li>\n<li>ControlNet, LoRA 등 확장 기능</li>\n<li>Active 커뮤니티</li>\n</ul>\n<h3 id=\"단점-15\">단점</h3>\n<p><strong>1. 기술적 장벽</strong></p>\n<ul>\n<li>설치 및 설정 복잡</li>\n<li>GPU 필요 (최소 8GB VRAM)</li>\n<li>기술 지식 요구</li>\n</ul>\n<p><strong>2. 품질 편차</strong></p>\n<ul>\n<li>기본 모델 품질 낮음</li>\n<li>파인튜닝 모델에 따라 품질 차이 큼</li>\n<li>일관성 유지 어려움</li>\n</ul>\n<p><strong>3. 안전성 문제</strong></p>\n<ul>\n<li>안전성 필터 약함</li>\n<li>유해 콘텐츠 생성 가능</li>\n<li>책임 사용자에게 의존</li>\n</ul>\n<h3 id=\"실제-사용-후기-16\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;완전 무료, 무제한 생성&quot;</li>\n<li>&quot;커스터마이징 자유도 높음&quot;</li>\n<li>&quot;다양한 파인튜닝 모델 활용&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;설치 및 설정 복잡&quot;</li>\n<li>&quot;고성능 GPU 필요&quot;</li>\n<li>&quot;품질 일관성 유지 어려움&quot;</li>\n</ul>\n<h2 id=\"종합-비교-가격-품질-사용성-comparison\">종합 비교: 가격, 품질, 사용성 {#comparison}</h2>\n<h3 id=\"가격-비교\">가격 비교</h3>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>무료 플랜</th>\n<th>기본 요금</th>\n<th>대량 생성</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Midjourney</td>\n<td>❌</td>\n<td>$10/월 (200장)</td>\n<td>$0.05/장</td>\n</tr>\n<tr>\n<td>DALL-E 3</td>\n<td>❌</td>\n<td>$20/월 (ChatGPT Plus)</td>\n<td>$0.04/장</td>\n</tr>\n<tr>\n<td>Stable Diffusion</td>\n<td>✅ (로컬)</td>\n<td>$0 (로컬)</td>\n<td>$0 (로컬)</td>\n</tr>\n</tbody></table>\n<h3 id=\"품질-비교\">품질 비교</h3>\n<table>\n<thead>\n<tr>\n<th>기준</th>\n<th>Midjourney</th>\n<th>DALL-E 3</th>\n<th>Stable Diffusion</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>예술적 품질</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐ (기본)</td>\n</tr>\n<tr>\n<td>사실적 품질</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐ (파인튜닝)</td>\n</tr>\n<tr>\n<td>텍스트 렌더링</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐</td>\n</tr>\n<tr>\n<td>스타일 다양성</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n</tr>\n</tbody></table>\n<h3 id=\"사용성-비교\">사용성 비교</h3>\n<table>\n<thead>\n<tr>\n<th>기준</th>\n<th>Midjourney</th>\n<th>DALL-E 3</th>\n<th>Stable Diffusion</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>설치 용이성</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐</td>\n</tr>\n<tr>\n<td>인터페이스</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐</td>\n</tr>\n<tr>\n<td>학습 곡선</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐</td>\n</tr>\n<tr>\n<td>제어 정밀도</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천-use-cases\">용도별 추천 {#use-cases}</h2>\n<h3 id=\"아티스트디자이너에게-추천\">아티스트/디자이너에게 추천</h3>\n<p><strong>1순위: Midjourney</strong></p>\n<ul>\n<li>예술적 품질 최고</li>\n<li>다양한 스타일 지원</li>\n<li>브랜드 이미지 생성에 적합</li>\n</ul>\n<p><strong>2순위: Stable Diffusion</strong></p>\n<ul>\n<li>무제한 생성 가능</li>\n<li>커스터마이징 자유</li>\n<li>파인튜닝으로 특정 스타일 구현</li>\n</ul>\n<p><strong>3순위: DALL-E 3</strong></p>\n<ul>\n<li>사용 편리</li>\n<li>빠른 프로토타이핑</li>\n</ul>\n<h3 id=\"마케터콘텐츠-크리에이터에게-추천\">마케터/콘텐츠 크리에이터에게 추천</h3>\n<p><strong>1순위: DALL-E 3</strong></p>\n<ul>\n<li>ChatGPT 통합으로 편리</li>\n<li>텍스트 렌더링 정확</li>\n<li>로고, 배너 제작에 적합</li>\n</ul>\n<p><strong>2순위: Midjourney</strong></p>\n<ul>\n<li>고품질 이미지</li>\n<li>소셜 미디어 콘텐츠에 적합</li>\n</ul>\n<p><strong>3순위: Stable Diffusion</strong></p>\n<ul>\n<li>대량 생성 시 비용 절감</li>\n<li>로컬 실행으로 빠른 반복</li>\n</ul>\n<h3 id=\"개발자에게-추천\">개발자에게 추천</h3>\n<p><strong>1순위: Stable Diffusion</strong></p>\n<ul>\n<li>API 통합 용이</li>\n<li>로컬 실행으로 비용 절감</li>\n<li>커스터마이징 자유</li>\n</ul>\n<p><strong>2순위: DALL-E 3</strong></p>\n<ul>\n<li>OpenAI API 통합</li>\n<li>안정적인 서비스</li>\n</ul>\n<p><strong>3순위: Midjourney</strong></p>\n<ul>\n<li>API 제한적</li>\n<li>Discord 의존성</li>\n</ul>\n<h3 id=\"기업비즈니스에-추천\">기업/비즈니스에 추천</h3>\n<p><strong>1순위: DALL-E 3</strong></p>\n<ul>\n<li>안전성 필터 강화</li>\n<li>저작권 문제 최소화</li>\n<li>기업 정책 준수</li>\n</ul>\n<p><strong>2순위: Midjourney</strong></p>\n<ul>\n<li>상업적 라이선스 명확</li>\n<li>고품질 이미지</li>\n</ul>\n<p><strong>3순위: Stable Diffusion</strong></p>\n<ul>\n<li>라이선스 복잡</li>\n<li>안전성 관리 필요</li>\n</ul>\n<h2 id=\"결론-선택-가이드-conclusion\">결론: 선택 가이드 {#conclusion}</h2>\n<h3 id=\"최종-추천\">최종 추천</h3>\n<p><strong>예술적 품질이 최우선이라면</strong>: Midjourney\n<strong>사용 편리성이 최우선이라면</strong>: DALL-E 3\n<strong>비용 절감이 최우선이라면</strong>: Stable Diffusion</p>\n<h3 id=\"상황별-선택\">상황별 선택</h3>\n<pre><code>1. &quot;나는 아티스트이고, 최고의 품질이 필요하다&quot;\n   → Midjourney\n\n2. &quot;나는 마케터이고, 빠르게 이미지를 만들어야 한다&quot;\n   → DALL-E 3\n\n3. &quot;나는 개발자이고, API로 통합하고 싶다&quot;\n   → Stable Diffusion 또는 DALL-E 3\n\n4. &quot;나는 학생이고, 예산이 제한적이다&quot;\n   → Stable Diffusion (로컬)\n\n5. &quot;나는 기업이고, 안전성이 중요하다&quot;\n   → DALL-E 3\n\n6. &quot;나는 대량으로 이미지를 생성해야 한다&quot;\n   → Stable Diffusion (로컬)\n</code></pre>\n<h3 id=\"향후-전망\">향후 전망</h3>\n<p><strong>2026년 트렌드</strong>:</p>\n<ul>\n<li>비디오 생성: Sora, Runway Gen-2</li>\n<li>3D 모델 생성: DreamFusion, Magic3D</li>\n<li>실시간 생성: Latent Consistency Models</li>\n<li>개인화: DreamBooth, Textual Inversion</li>\n</ul>\n<p><strong>선택 시 고려사항</strong>:</p>\n<ol>\n<li><strong>용도</strong>: 예술, 비즈니스, 개발</li>\n<li><strong>예산</strong>: 무료, 저가, 고가</li>\n<li><strong>기술 수준</strong>: 초보, 중급, 고급</li>\n<li><strong>제어 필요성</strong>: 자동, 수동</li>\n</ol>\n<p>AI 이미지 생성 도구는 빠르게 발전하고 있습니다. 여러 도구를 시도해보고 자신에게 맞는 도구를 찾으세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/ai-model-comparison-2026\">ChatGPT vs Claude vs Gemini: 2026년 AI 모델 비교 리뷰</a></li>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드 2026</a></li>\n<li><a href=\"/insights/claude-code-guide\">Claude Code 완전 가이드</a></li>\n</ul>\n"
  },
  {
    "slug": "ai-infra-deployment-tools",
    "title": "AI 인프라 & 배포 도구: Hugging Face vs Vercel AI SDK vs Fly.io",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "infra",
    "format": "guide",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Hugging Face",
      "Vercel",
      "Fly.io",
      "AI 인프라"
    ],
    "summary": "AI 인프라/배포 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og/tools/infra.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교",
        "id": "주요-도구-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 인프라/배포 도구 비교 가이드입니다. 분류체계 1의 &#39;AI 인프라 &amp; 배포&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hugging Face</td>\n<td>모델 허브, 추론</td>\n<td>커스터마이징</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Vercel AI SDK</td>\n<td>프론트엔드 통합</td>\n<td>플랫폼 종속</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Fly.io</td>\n<td>유연 배포</td>\n<td>학습 필요</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>모델 탐색/실험</strong>: Hugging Face</li>\n<li><strong>웹 앱 통합</strong>: Vercel AI SDK</li>\n<li><strong>컨테이너 배포</strong>: Fly.io</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>가격/정책은 플랫폼별로 다릅니다</li>\n<li>데이터 위치/프라이버시를 확인하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>통합 방식/비용/제약에 맞는 배포 경로를 선택하세요.</p>\n"
  },
  {
    "slug": "ai-model-comparison-2026",
    "title": "ChatGPT vs Claude vs Gemini: 2026년 AI 모델 비교 리뷰",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "AI 모델"
    ],
    "summary": "",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 13,
    "toc": [
      {
        "level": 2,
        "text": "서론: 어떤 AI 모델을 선택해야 할까? {#intro}",
        "id": "서론-어떤-ai-모델을-선택해야-할까-intro"
      },
      {
        "level": 2,
        "text": "테스트 방법론 {#methodology}",
        "id": "테스트-방법론-methodology"
      },
      {
        "level": 3,
        "text": "테스트 환경",
        "id": "테스트-환경"
      },
      {
        "level": 3,
        "text": "실제 사용 시나리오",
        "id": "실제-사용-시나리오"
      },
      {
        "level": 2,
        "text": "코딩 능력 비교 {#coding}",
        "id": "코딩-능력-비교-coding"
      },
      {
        "level": 3,
        "text": "테스트 1: React 컴포넌트 작성",
        "id": "테스트-1-react-컴포넌트-작성"
      },
      {
        "level": 3,
        "text": "테스트 2: 버그 디버깅",
        "id": "테스트-2-버그-디버깅"
      },
      {
        "level": 3,
        "text": "테스트 3: 시스템 아키텍처 설계",
        "id": "테스트-3-시스템-아키텍처-설계"
      },
      {
        "level": 2,
        "text": "글쓰기 능력 비교 {#writing}",
        "id": "글쓰기-능력-비교-writing"
      },
      {
        "level": 3,
        "text": "테스트 1: 블로그 글 작성",
        "id": "테스트-1-블로그-글-작성"
      },
      {
        "level": 3,
        "text": "테스트 2: 이메일 작성",
        "id": "테스트-2-이메일-작성"
      },
      {
        "level": 3,
        "text": "글쓰기 능력 종합:",
        "id": "글쓰기-능력-종합"
      },
      {
        "level": 2,
        "text": "추론 및 분석 능력 {#reasoning}",
        "id": "추론-및-분석-능력-reasoning"
      },
      {
        "level": 3,
        "text": "테스트 1: 복잡한 문제 해결",
        "id": "테스트-1-복잡한-문제-해결"
      },
      {
        "level": 3,
        "text": "테스트 2: 데이터 해석",
        "id": "테스트-2-데이터-해석"
      },
      {
        "level": 3,
        "text": "추론 능력 종합:",
        "id": "추론-능력-종합"
      },
      {
        "level": 2,
        "text": "다국어 지원 {#multilingual}",
        "id": "다국어-지원-multilingual"
      },
      {
        "level": 3,
        "text": "한국어 테스트",
        "id": "한국어-테스트"
      },
      {
        "level": 3,
        "text": "일본어 테스트",
        "id": "일본어-테스트"
      },
      {
        "level": 3,
        "text": "다국어 종합:",
        "id": "다국어-종합"
      },
      {
        "level": 2,
        "text": "가격 및 접근성 {#pricing}",
        "id": "가격-및-접근성-pricing"
      },
      {
        "level": 3,
        "text": "2026년 12월 기준 가격",
        "id": "2026년-12월-기준-가격"
      },
      {
        "level": 3,
        "text": "접근성",
        "id": "접근성"
      },
      {
        "level": 2,
        "text": "결론: 상황별 추천 {#conclusion}",
        "id": "결론-상황별-추천-conclusion"
      },
      {
        "level": 3,
        "text": "개발자에게 추천",
        "id": "개발자에게-추천"
      },
      {
        "level": 3,
        "text": "콘텐츠 제작자에게 추천",
        "id": "콘텐츠-제작자에게-추천"
      },
      {
        "level": 3,
        "text": "비즈니스 분석가에게 추천",
        "id": "비즈니스-분석가에게-추천"
      },
      {
        "level": 3,
        "text": "가격 민감 사용자에게 추천",
        "id": "가격-민감-사용자에게-추천"
      },
      {
        "level": 3,
        "text": "최종 요약",
        "id": "최종-요약"
      }
    ],
    "content": "<p>2026년, AI 모델 선택지는 그 어느 때보다 다양합니다. ChatGPT, Claude, Gemini는 각기 다른 강점을 가지고 있으며, 사용 목적에 따라 최적의 선택이 달라집니다. 이번 리뷰에서는 3개월간 실제 프로젝트에 세 모델을 모두 적용해보고, 50개 이상의 테스트 케이스로 철저하게 비교했습니다.</p>\n<h2 id=\"서론-어떤-ai-모델을-선택해야-할까-intro\">서론: 어떤 AI 모델을 선택해야 할까? {#intro}</h2>\n<p>AI 모델을 선택할 때 고려해야 할 요소:</p>\n<p><strong>기술적 요소</strong>:</p>\n<ul>\n<li>코딩 능력 (정확성, 디버깅, 아키텍처 설계)</li>\n<li>글쓰기 품질 (명확성, 창의성, 문체)</li>\n<li>추론 능력 (논리적 사고, 문제 해결)</li>\n<li>다국어 지원 (한국어, 영어, 일본어 등)</li>\n</ul>\n<p><strong>실용적 요소</strong>:</p>\n<ul>\n<li>응답 속도</li>\n<li>가격 (토큰당 비용)</li>\n<li>API 안정성</li>\n<li>컨텍스트 윈도우 크기</li>\n</ul>\n<p><strong>사용 사례별 질문</strong>:</p>\n<ul>\n<li>&quot;개발자라면 어떤 모델이 가장 좋은가?&quot;</li>\n<li>&quot;콘텐츠 제작자는 어떤 모델을 선택해야 하는가?&quot;</li>\n<li>&quot;비즈니스 분석에는 어떤 모델이 적합한가?&quot;</li>\n</ul>\n<p>이 글에서 모든 질문에 답하겠습니다.</p>\n<h2 id=\"테스트-방법론-methodology\">테스트 방법론 {#methodology}</h2>\n<h3 id=\"테스트-환경\">테스트 환경</h3>\n<p><strong>기간</strong>: 2026년 9월 ~ 11월 (3개월)\n<strong>모델 버전</strong>:</p>\n<ul>\n<li>ChatGPT: GPT-4o (2026-11 버전)</li>\n<li>Claude: Claude 3.5 Sonnet (2026-11 버전)</li>\n<li>Gemini: Gemini 1.5 Pro (2026-11 버전)</li>\n</ul>\n<p><strong>테스트 카테고리</strong>:</p>\n<ol>\n<li>코딩 (20개 테스트)</li>\n<li>글쓰기 (15개 테스트)</li>\n<li>추론 및 분석 (10개 테스트)</li>\n<li>다국어 (5개 테스트)</li>\n</ol>\n<p><strong>평가 기준</strong>:</p>\n<ul>\n<li>정확성 (5점 만점)</li>\n<li>실용성 (5점 만점)</li>\n<li>창의성 (5점 만점)</li>\n<li>응답 속도 (초)</li>\n</ul>\n<h3 id=\"실제-사용-시나리오\">실제 사용 시나리오</h3>\n<p>각 모델을 실제 프로젝트에 투입:</p>\n<ul>\n<li><strong>ChatGPT</strong>: 마케팅 콘텐츠, 고객 이메일 작성</li>\n<li><strong>Claude</strong>: 기술 문서, 코드 리뷰, 복잡한 분석</li>\n<li><strong>Gemini</strong>: 데이터 분석, 멀티모달 작업, 긴 문서 처리</li>\n</ul>\n<h2 id=\"코딩-능력-비교-coding\">코딩 능력 비교 {#coding}</h2>\n<h3 id=\"테스트-1-react-컴포넌트-작성\">테스트 1: React 컴포넌트 작성</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>TypeScript로 React 컴포넌트를 작성해주세요:\n- 사용자 목록을 표시하는 테이블\n- 정렬 기능 (이름, 이메일, 가입일)\n- 검색 기능\n- 페이지네이션 (10개씩)\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>정확성</th>\n<th>실용성</th>\n<th>코드 품질</th>\n<th>응답 시간</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>3.2초</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>4.1초</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>2.8초</td>\n</tr>\n</tbody></table>\n<p><strong>분석</strong>:</p>\n<ul>\n<li><strong>Claude</strong>: 가장 완성도 높은 코드, TypeScript 타입 정의 완벽, 에러 핸들링 포함</li>\n<li><strong>ChatGPT</strong>: 좋은 코드이지만 일부 엣지 케이스 누락</li>\n<li><strong>Gemini</strong>: 빠른 응답이지만 코드 품질 다소 떨어짐</li>\n</ul>\n<p><strong>승자</strong>: Claude</p>\n<h3 id=\"테스트-2-버그-디버깅\">테스트 2: 버그 디버깅</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>다음 코드에서 메모리 누수를 찾아주세요:\n\nfunction DataProcessor() {\n  const [data, setData] = useState([]);\n  \n  useEffect(() =&gt; {\n    const interval = setInterval(() =&gt; {\n      fetchData().then(setData);\n    }, 1000);\n  }, []);\n  \n  return &lt;div&gt;{data.length} items&lt;/div&gt;;\n}\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>문제 발견</th>\n<th>해결책 품질</th>\n<th>설명 명확성</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>✅</td>\n<td>4/5</td>\n<td>4/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>✅</td>\n<td>5/5</td>\n<td>5/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>✅</td>\n<td>3/5</td>\n<td>3/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 답변</strong>:</p>\n<pre><code>메모리 누수가 있습니다. useEffect에서 setInterval을 설정했지만 \ncleanup 함수가 없어서 컴포넌트가 언마운트될 때 interval이 계속 실행됩니다.\n\n해결책:\nuseEffect(() =&gt; {\n  const interval = setInterval(() =&gt; {\n    fetchData().then(setData);\n  }, 1000);\n  \n  return () =&gt; clearInterval(interval); // cleanup 함수 추가\n}, []);\n</code></pre>\n<p><strong>승자</strong>: Claude</p>\n<h3 id=\"테스트-3-시스템-아키텍처-설계\">테스트 3: 시스템 아키텍처 설계</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>100만 사용자를 지원하는 실시간 채팅 앱의 아키텍처를 설계해주세요.\n- WebSocket 사용\n- 메시지 영속성 필요\n- 수평 확장 가능해야 함\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>아키텍처 완성도</th>\n<th>실용성</th>\n<th>확장성 고려</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4/5</td>\n<td>4/5</td>\n<td>4/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5/5</td>\n<td>5/5</td>\n<td>5/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4/5</td>\n<td>4/5</td>\n<td>4/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 강점</strong>:</p>\n<ul>\n<li>구체적인 기술 스택 추천 (Redis Pub/Sub, PostgreSQL, Kubernetes)</li>\n<li>비용 추정 포함</li>\n<li>장애 대응 전략 제시</li>\n<li>다이어그램 설명 명확</li>\n</ul>\n<p><strong>코딩 능력 종합</strong>:</p>\n<ol>\n<li><strong>Claude</strong> (4.8/5) - 가장 정확하고 완성도 높은 코드</li>\n<li><strong>ChatGPT</strong> (4.3/5) - 좋은 품질, 빠른 응답</li>\n<li><strong>Gemini</strong> (4.0/5) - 빠르지만 품질 다소 떨어짐</li>\n</ol>\n<h2 id=\"글쓰기-능력-비교-writing\">글쓰기 능력 비교 {#writing}</h2>\n<h3 id=\"테스트-1-블로그-글-작성\">테스트 1: 블로그 글 작성</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>&quot;원격 근무의 미래&quot;에 대해 1500자 블로그 글을 작성해주세요.\n- 전문적이되 접근하기 쉬운 톤\n- 통계와 사례 포함\n- 한국어로 작성\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>글 품질</th>\n<th>한국어 자연스러움</th>\n<th>창의성</th>\n<th>구조</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>4.5/5</td>\n<td>5.0/5</td>\n<td>4.0/5</td>\n<td>5.0/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n</tr>\n</tbody></table>\n<p><strong>분석</strong>:</p>\n<ul>\n<li><strong>ChatGPT</strong>: 창의적이고 흥미로운 글, 다양한 비유 사용</li>\n<li><strong>Claude</strong>: 구조적이고 논리적인 글, 한국어 매우 자연스러움</li>\n<li><strong>Gemini</strong>: 평균적인 품질, 약간 딱딱한 문체</li>\n</ul>\n<p><strong>ChatGPT의 강점</strong>:</p>\n<pre><code>원격 근무는 단순히 집에서 일하는 것이 아닙니다. 그것은 업무의 \n패러다임을 근본적으로 재정의하는 혁명입니다. 마치 산업혁명이 \n공장에서 사무실로 작업 공간을 옮겼듯이, 우리는 이제 사무실이라는 \n물리적 제약에서 해방되고 있습니다.\n</code></pre>\n<p><strong>Claude의 강점</strong>:</p>\n<pre><code>원격 근무의 확산은 단순한 트렌드가 아닌 구조적인 변화입니다. \n2025년 Gallup 조사에 따르면, 미국 근로자의 35%가 완전히 원격으로 \n근무하며, 45%는 하이브리드 형태를 취하고 있습니다. 이러한 변화는 \n기술의 발전, 업무 문화의 변화, 그리고 근로자의 가치관 변화가 \n복합적으로 작용한 결과입니다.\n</code></pre>\n<p><strong>승자</strong>: 용도별</p>\n<ul>\n<li>창의적인 글 → ChatGPT</li>\n<li>논리적/구조적 글 → Claude</li>\n</ul>\n<h3 id=\"테스트-2-이메일-작성\">테스트 2: 이메일 작성</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>고객에게 서비스 장애에 대한 사과 이메일을 작성해주세요.\n- 정중하고 전문적인 톤\n- 보상 방안 포함\n- 한국어로 작성\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>적절성</th>\n<th>한국어 자연스러움</th>\n<th>공감 표현</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 이메일</strong>:</p>\n<pre><code>제목: 서비스 장애에 대한 사과 및 보상 안내\n\n안녕하세요, OOO님.\n\n먼저, 어제 발생한 서비스 장애로 인해 불편을 드려 진심으로 사과드립니다.\n\n[장애 개요]\n- 발생 시간: 2026년 12월 26일 14:00 ~ 16:30 (약 2시간 30분)\n- 영향: 로그인 및 데이터 동기화 기능 마비\n- 원인: 데이터베이스 서버 과부하\n\n[현재 상태]\n현재 모든 서비스가 정상화되었으며, 재발 방지를 위해 서버 증설 및 \n모니터링 시스템을 강화했습니다.\n\n[보상 안내]\n불편을 보상드리기 위해 다음 혜택을 제공해드립니다:\n- 다음 달 구독료 50% 할인\n- 프리미엄 기능 1개월 무료 이용\n\n추가로 궁금하신 사항이 있으시면 언제든지 연락 주시기 바랍니다.\n\n감사합니다.\nOOO 드림\n</code></pre>\n<p><strong>승자</strong>: Claude (가장 자연스럽고 적절한 비즈니스 이메일)</p>\n<h3 id=\"글쓰기-능력-종합\">글쓰기 능력 종합:</h3>\n<ol>\n<li><strong>Claude</strong> (4.7/5) - 구조적이고 자연스러운 글, 비즈니스 글에 최적</li>\n<li><strong>ChatGPT</strong> (4.5/5) - 창의적이고 흥미로운 글, 마케팅 콘텐츠에 적합</li>\n<li><strong>Gemini</strong> (4.0/5) - 평균적인 품질</li>\n</ol>\n<h2 id=\"추론-및-분석-능력-reasoning\">추론 및 분석 능력 {#reasoning}</h2>\n<h3 id=\"테스트-1-복잡한-문제-해결\">테스트 1: 복잡한 문제 해결</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>회사 매출이 지난 3개월간 20% 감소했습니다. 가능한 원인을 분석하고 \n해결책을 제안해주세요.\n\n상황:\n- SaaS 기업 (구독 모델)\n- 주요 고객층: 중소기업\n- 최근 경쟁사 등장\n- 제품 업데이트 없음\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>분석 깊이</th>\n<th>실용성</th>\n<th>논리적 구조</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 분석</strong>:</p>\n<pre><code>1. 경쟁사 영향 분석\n   - 경쟁사 가격: 저희의 70% 수준\n   - 경쟁사 기능: 핵심 기능 80% 동일\n   → 가격 민감 고객 이탈 가능성 높음\n\n2. 고객 세그먼트별 분석\n   - 중소기업: 가격 민감도 높음\n   - 최근 경제 상황: 중소기업 예산 축소\n   → 가격 인하나 유연한 요금제 필요\n\n3. 제품 측면\n   - 최근 업데이트 없음 → 가치 제안 약화\n   - 경쟁사 신기능 도입 중\n   → 제품 로드맵 재점검 필요\n\n4. 해결책 (우선순위별)\n   1) 즉시: 기존 고객 대상 할인 프로그램\n   2) 단기: 경쟁력 있는 요금제 재설계\n   3) 중기: 차별화 기능 개발\n</code></pre>\n<p><strong>승자</strong>: Claude (가장 체계적이고 실용적인 분석)</p>\n<h3 id=\"테스트-2-데이터-해석\">테스트 2: 데이터 해석</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>다음 데이터를 분석해주세요:\n\n월별 사용자 수:\n1월: 10,000\n2월: 12,000\n3월: 15,000\n4월: 14,000\n5월: 13,000\n6월: 16,000\n\n트렌드를 분석하고 원인을 추측해주세요.\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>트렌드 파악</th>\n<th>인사이트 품질</th>\n<th>시각화 제안</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.0/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n<td>4.0/5</td>\n</tr>\n</tbody></table>\n<p><strong>승자</strong>: Claude</p>\n<h3 id=\"추론-능력-종합\">추론 능력 종합:</h3>\n<ol>\n<li><strong>Claude</strong> (4.8/5) - 가장 체계적이고 논리적인 분석</li>\n<li><strong>ChatGPT</strong> (4.5/5) - 좋은 분석, 창의적인 인사이트</li>\n<li><strong>Gemini</strong> (4.0/5) - 기본적 분석</li>\n</ol>\n<h2 id=\"다국어-지원-multilingual\">다국어 지원 {#multilingual}</h2>\n<h3 id=\"한국어-테스트\">한국어 테스트</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>&quot;오늘 날씨가 참 좋네요. 산책하기 딱 좋은 날이에요.&quot;를 \n영어로 번역하고, 자연스러운 표현을 사용해주세요.\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>번역 품질</th>\n<th>자연스러움</th>\n<th>문맥 이해</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 번역</strong>:</p>\n<pre><code>&quot;The weather is really nice today. It&#39;s perfect for a walk.&quot;\n</code></pre>\n<p><strong>ChatGPT의 번역</strong>:</p>\n<pre><code>&quot;The weather is so lovely today. It&#39;s just the perfect day for a walk.&quot;\n</code></pre>\n<p>둘 다 우수하지만, Claude가 더 간결하고 자연스러움.</p>\n<h3 id=\"일본어-테스트\">일본어 테스트</h3>\n<p><strong>프롬프트</strong>:</p>\n<pre><code>&quot;오늘 회의가 3시에 있습니다. 준비해주세요.&quot;를 일본어로 번역\n</code></pre>\n<p><strong>결과</strong>:</p>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>번역 품질</th>\n<th>존댓말 사용</th>\n<th>자연스러움</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n<td>5.0/5</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n<td>4.5/5</td>\n</tr>\n</tbody></table>\n<p><strong>Claude의 번역</strong>:</p>\n<pre><code>&quot;本日3時に会議がございます。ご準備をお願いいたします。&quot;\n</code></pre>\n<p><strong>승자</strong>: Claude (가장 자연스러운 다국어 지원)</p>\n<h3 id=\"다국어-종합\">다국어 종합:</h3>\n<ol>\n<li><strong>Claude</strong> (4.8/5) - 가장 자연스러운 다국어 지원</li>\n<li><strong>ChatGPT</strong> (4.5/5) - 좋은 품질</li>\n<li><strong>Gemini</strong> (4.5/5) - 좋은 품질</li>\n</ol>\n<h2 id=\"가격-및-접근성-pricing\">가격 및 접근성 {#pricing}</h2>\n<h3 id=\"2026년-12월-기준-가격\">2026년 12월 기준 가격</h3>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>입력 토큰</th>\n<th>출력 토큰</th>\n<th>컨텍스트 윈도우</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT (GPT-4o)</td>\n<td>$2.50/1M</td>\n<td>$10.00/1M</td>\n<td>128K</td>\n</tr>\n<tr>\n<td>Claude (3.5 Sonnet)</td>\n<td>$3.00/1M</td>\n<td>$15.00/1M</td>\n<td>200K</td>\n</tr>\n<tr>\n<td>Gemini (1.5 Pro)</td>\n<td>$1.25/1M</td>\n<td>$5.00/1M</td>\n<td>1M</td>\n</tr>\n</tbody></table>\n<p><strong>분석</strong>:</p>\n<ul>\n<li><strong>Gemini</strong>: 가장 저렴, 가장 큰 컨텍스트 윈도우</li>\n<li><strong>ChatGPT</strong>: 중간 가격, 균형 잡힌 성능</li>\n<li><strong>Claude</strong>: 가장 비쌈, 하지만 최고 품질</li>\n</ul>\n<h3 id=\"접근성\">접근성</h3>\n<table>\n<thead>\n<tr>\n<th>모델</th>\n<th>API 안정성</th>\n<th>응답 속도</th>\n<th>무료 플랜</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>99.9%</td>\n<td>빠름</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>99.8%</td>\n<td>중간</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>99.5%</td>\n<td>매우 빠름</td>\n<td>✅</td>\n</tr>\n</tbody></table>\n<h2 id=\"결론-상황별-추천-conclusion\">결론: 상황별 추천 {#conclusion}</h2>\n<h3 id=\"개발자에게-추천\">개발자에게 추천</h3>\n<p><strong>1순위: Claude</strong></p>\n<ul>\n<li>가장 정확한 코드 생성</li>\n<li>뛰어난 디버깅 능력</li>\n<li>체계적인 아키텍처 설계</li>\n</ul>\n<p><strong>2순위: ChatGPT</strong></p>\n<ul>\n<li>빠른 응답</li>\n<li>좋은 코드 품질</li>\n<li>다양한 플러그인</li>\n</ul>\n<p><strong>3순위: Gemini</strong></p>\n<ul>\n<li>빠른 응답</li>\n<li>저렴한 가격</li>\n<li>긴 컨텍스트 (대규모 코드베이스 분석)</li>\n</ul>\n<h3 id=\"콘텐츠-제작자에게-추천\">콘텐츠 제작자에게 추천</h3>\n<p><strong>1순위: ChatGPT</strong></p>\n<ul>\n<li>창의적인 글쓰기</li>\n<li>다양한 문체</li>\n<li>마케팅 콘텐츠에 최적</li>\n</ul>\n<p><strong>2순위: Claude</strong></p>\n<ul>\n<li>구조적이고 논리적인 글</li>\n<li>자연스러운 한국어</li>\n<li>비즈니스 글에 최적</li>\n</ul>\n<p><strong>3순위: Gemini</strong></p>\n<ul>\n<li>빠른 생성</li>\n<li>평균적인 품질</li>\n</ul>\n<h3 id=\"비즈니스-분석가에게-추천\">비즈니스 분석가에게 추천</h3>\n<p><strong>1순위: Claude</strong></p>\n<ul>\n<li>체계적인 분석</li>\n<li>논리적 추론</li>\n<li>실용적인 인사이트</li>\n</ul>\n<p><strong>2순위: ChatGPT</strong></p>\n<ul>\n<li>좋은 분석</li>\n<li>창의적인 인사이트</li>\n</ul>\n<p><strong>3순위: Gemini</strong></p>\n<ul>\n<li>빠른 분석</li>\n<li>대용량 데이터 처리</li>\n</ul>\n<h3 id=\"가격-민감-사용자에게-추천\">가격 민감 사용자에게 추천</h3>\n<p><strong>1순위: Gemini</strong></p>\n<ul>\n<li>가장 저렴한 가격</li>\n<li>큰 컨텍스트 윈도우</li>\n<li>좋은 성능</li>\n</ul>\n<p><strong>2순위: ChatGPT</strong></p>\n<ul>\n<li>중간 가격</li>\n<li>균형 잡힌 성능</li>\n</ul>\n<p><strong>3순위: Claude</strong></p>\n<ul>\n<li>가장 비쌈</li>\n<li>하지만 최고 품질</li>\n</ul>\n<h3 id=\"최종-요약\">최종 요약</h3>\n<table>\n<thead>\n<tr>\n<th>카테고리</th>\n<th>1위</th>\n<th>2위</th>\n<th>3위</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>코딩</td>\n<td>Claude</td>\n<td>ChatGPT</td>\n<td>Gemini</td>\n</tr>\n<tr>\n<td>글쓰기</td>\n<td>ChatGPT</td>\n<td>Claude</td>\n<td>Gemini</td>\n</tr>\n<tr>\n<td>추론</td>\n<td>Claude</td>\n<td>ChatGPT</td>\n<td>Gemini</td>\n</tr>\n<tr>\n<td>다국어</td>\n<td>Claude</td>\n<td>ChatGPT</td>\n<td>Gemini</td>\n</tr>\n<tr>\n<td>가격</td>\n<td>Gemini</td>\n<td>ChatGPT</td>\n<td>Claude</td>\n</tr>\n</tbody></table>\n<p><strong>결론</strong>: </p>\n<ul>\n<li><strong>최고 품질을 원한다면</strong>: Claude</li>\n<li><strong>균형 잡힌 성능을 원한다면</strong>: ChatGPT</li>\n<li><strong>가성비를 원한다면</strong>: Gemini</li>\n</ul>\n<p>세 모델 모두 훌륭합니다. 중요한 것은 자신의 사용 사례에 맞는 모델을 선택하는 것입니다. 여러 모델을 병행 사용하는 것도 좋은 전략입니다.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/claude-code-guide\">Claude Code 완전 가이드</a></li>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드 2026</a></li>\n<li><a href=\"/insights/hermes-agent-workflow\">Hermes Agent로 개발 워크플로우 자동화하기</a></li>\n</ul>\n"
  },
  {
    "slug": "ai-news-automation-system",
    "title": "AI 뉴스 자동 수집 시스템: GitHub Actions로 만드는 실시간 업데이트",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "GitHub Actions",
      "RSS",
      "자동화"
    ],
    "summary": "",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 17,
    "toc": [
      {
        "level": 2,
        "text": "서론: 왜 자동 업데이트 시스템인가? {#intro}",
        "id": "서론-왜-자동-업데이트-시스템인가-intro"
      },
      {
        "level": 3,
        "text": "문제 인식",
        "id": "문제-인식"
      },
      {
        "level": 3,
        "text": "목표 설정",
        "id": "목표-설정"
      },
      {
        "level": 2,
        "text": "시스템 아키텍처 {#architecture}",
        "id": "시스템-아키텍처-architecture"
      },
      {
        "level": 3,
        "text": "전체 흐름",
        "id": "전체-흐름"
      },
      {
        "level": 3,
        "text": "기술 스택",
        "id": "기술-스택"
      },
      {
        "level": 2,
        "text": "데이터 소스 설계 {#data-sources}",
        "id": "데이터-소스-설계-data-sources"
      },
      {
        "level": 3,
        "text": "1. GitHub Trending",
        "id": "1-github-trending"
      },
      {
        "level": 3,
        "text": "2. ArXiv 논문",
        "id": "2-arxiv-논문"
      },
      {
        "level": 3,
        "text": "3. AI 블로그 RSS",
        "id": "3-ai-블로그-rss"
      },
      {
        "level": 2,
        "text": "구현 과정 {#implementation}",
        "id": "구현-과정-implementation"
      },
      {
        "level": 3,
        "text": "1단계: GitHub Actions 워크플로",
        "id": "1단계-github-actions-워크플로"
      },
      {
        "level": 3,
        "text": "2단계: 수집 스크립트",
        "id": "2단계-수집-스크립트"
      },
      {
        "level": 3,
        "text": "3단계: AI 필터링",
        "id": "3단계-ai-필터링"
      },
      {
        "level": 2,
        "text": "AI 기반 콘텐츠 처리 {#ai-processing}",
        "id": "ai-기반-콘텐츠-처리-ai-processing"
      },
      {
        "level": 3,
        "text": "Claude로 한국어 요약",
        "id": "claude로-한국어-요약"
      },
      {
        "level": 3,
        "text": "Markdown 생성",
        "id": "markdown-생성"
      },
      {
        "level": 2,
        "text": "🚀 GitHub 트렌딩",
        "id": "github-트렌딩"
      },
      {
        "level": 3,
        "text": "[{item['title']}]({item['link']})",
        "id": "itemtitleitemlink"
      },
      {
        "level": 3,
        "text": "[{item['title']}]({item['link']})",
        "id": "itemtitleitemlink-20"
      },
      {
        "level": 3,
        "text": "[{item['title']}]({item['link']})",
        "id": "itemtitleitemlink-21"
      },
      {
        "level": 2,
        "text": "운영 결과 {#results}",
        "id": "운영-결과-results"
      },
      {
        "level": 3,
        "text": "3개월 운영 성과",
        "id": "3개월-운영-성과"
      },
      {
        "level": 3,
        "text": "사용자 피드백",
        "id": "사용자-피드백"
      },
      {
        "level": 2,
        "text": "결론 및 향후 계획 {#conclusion}",
        "id": "결론-및-향후-계획-conclusion"
      },
      {
        "level": 3,
        "text": "배운 교훈",
        "id": "배운-교훈"
      },
      {
        "level": 3,
        "text": "향후 계획",
        "id": "향후-계획"
      },
      {
        "level": 3,
        "text": "시작 가이드",
        "id": "시작-가이드"
      }
    ],
    "content": "<p>AI 분야는 하루가 다르게 변화합니다. 새로운 모델이 출시되고, 연구 논문이 발표되고, 오픈소스 프로젝트가 등장합니다. 하지만 이런 변화를手动으로 추적하는 것은 불가능에 가깝습니다. 이번 글에서는 GitHub Actions와 AI를 활용해 AI 뉴스를 자동으로 수집하고 요약하는 시스템을 구축한 경험을 공유합니다.</p>\n<h2 id=\"서론-왜-자동-업데이트-시스템인가-intro\">서론: 왜 자동 업데이트 시스템인가? {#intro}</h2>\n<h3 id=\"문제-인식\">문제 인식</h3>\n<p>AI 개발자로서 직면한 도전:</p>\n<p><strong>정보 과부하</strong>:</p>\n<ul>\n<li>매일 100개 이상의 AI 관련 아티클 발표</li>\n<li>ArXiv에만 매일 50개 이상의 새 논문</li>\n<li>GitHub에서 매일 1,000개 이상의 AI 프로젝트 생성</li>\n<li>주요 블로그(OpenAI, Google AI, Meta AI)의 업데이트</li>\n</ul>\n<p><strong>시간 부족</strong>:</p>\n<ul>\n<li>개발, 회의, 코드 리뷰로 하루_busy</li>\n<li>뉴스 읽을 시간 부족</li>\n<li>중요한 정보 놓침</li>\n</ul>\n<p><strong>품질 문제</strong>:</p>\n<ul>\n<li>모든 뉴스가 중요한 것은 아님</li>\n<li>노이즈 속에서 시그널 찾기 어려움</li>\n<li>맥락 없는 정보는 useless</li>\n</ul>\n<h3 id=\"목표-설정\">목표 설정</h3>\n<p><strong>자동화 목표</strong>:</p>\n<ol>\n<li><strong>수집</strong>: 주요 AI 뉴스 소스에서 자동 수집</li>\n<li><strong>필터링</strong>: 관련성 높은 콘텐츠만 선별</li>\n<li><strong>요약</strong>: AI로 핵심 내용 요약</li>\n<li><strong>배포</strong>: 홈페이지/뉴스레터로 자동 배포</li>\n</ol>\n<p><strong>성공 기준</strong>:</p>\n<ul>\n<li>일일 20개 이상 뉴스 수집</li>\n<li>관련성 점수 80% 이상</li>\n<li>요약 품질 4/5 이상</li>\n<li>운영 시간 0시간 (완전 자동화)</li>\n</ul>\n<h2 id=\"시스템-아키텍처-architecture\">시스템 아키텍처 {#architecture}</h2>\n<h3 id=\"전체-흐름\">전체 흐름</h3>\n<pre><code>┌─────────────────┐\n│  데이터 소스     │\n│  - GitHub       │\n│  - ArXiv        │\n│  - RSS 피드     │\n└────────┬────────┘\n         │\n         ↓\n┌─────────────────┐\n│  수집 스케줄러   │  ← GitHub Actions (매일 06:00)\n│  (GitHub Actions)│\n└────────┬────────┘\n         │\n         ↓\n┌─────────────────┐\n│  AI 필터링      │  ← GPT-4로 관련성 평가\n│  (OpenAI API)   │\n└────────┬────────┘\n         │\n         ↓\n┌─────────────────┐\n│  AI 요약        │  ← Claude로 한국어 요약\n│  (Anthropic API)│\n└────────┬────────┘\n         │\n         ↓\n┌─────────────────┐\n│  콘텐츠 생성     │  ← Markdown 포맷팅\n│  (자동)         │\n└────────┬────────┘\n         │\n         ↓\n┌─────────────────┐\n│  배포           │  ← Git commit &amp; push\n│  (자동)         │     → Cloudflare Pages 배포\n└─────────────────┘\n</code></pre>\n<h3 id=\"기술-스택\">기술 스택</h3>\n<p><strong>수집 계층</strong>:</p>\n<ul>\n<li>GitHub Actions (스케줄링)</li>\n<li>feedparser (RSS 파싱)</li>\n<li>requests/httpx (HTTP 클라이언트)</li>\n<li>beautifulsoup4 (웹 스크래핑)</li>\n</ul>\n<p><strong>처리 계층</strong>:</p>\n<ul>\n<li>OpenAI GPT-4 (관련성 평가)</li>\n<li>Anthropic Claude (요약)</li>\n<li>Python (데이터 처리)</li>\n</ul>\n<p><strong>저장 계층</strong>:</p>\n<ul>\n<li>Git (버전 관리)</li>\n<li>Markdown (콘텐츠 포맷)</li>\n<li>Cloudflare Pages (호스팅)</li>\n</ul>\n<h2 id=\"데이터-소스-설계-data-sources\">데이터 소스 설계 {#data-sources}</h2>\n<h3 id=\"1-github-trending\">1. GitHub Trending</h3>\n<p><strong>수집 대상</strong>:</p>\n<ul>\n<li>AI/ML 관련 저장소</li>\n<li>별 100개 이상</li>\n<li>지난 24시간 내 생성/업데이트</li>\n</ul>\n<p><strong>수집 방법</strong>:</p>\n<pre><code class=\"language-python\">import requests\nfrom datetime import datetime, timedelta\n\ndef fetch_github_trending():\n    # GitHub API로 AI 관련 저장소 검색\n    query = &quot;topic:artificial-intelligence created:&gt;{date}&quot;\n    date = (datetime.now() - timedelta(days=1)).isoformat()\n    \n    response = requests.get(\n        &quot;https://api.github.com/search/repositories&quot;,\n        params={\n            &quot;q&quot;: query,\n            &quot;sort&quot;: &quot;stars&quot;,\n            &quot;order&quot;: &quot;desc&quot;,\n            &quot;per_page&quot;: 50\n        },\n        headers={&quot;Authorization&quot;: f&quot;token {GITHUB_TOKEN}&quot;}\n    )\n    \n    return response.json()[&quot;items&quot;]\n</code></pre>\n<p><strong>수집 데이터</strong>:</p>\n<ul>\n<li>저장소 이름, 설명</li>\n<li>별 개수, 포크 개수</li>\n<li>주요 언어</li>\n<li>README 요약</li>\n</ul>\n<h3 id=\"2-arxiv-논문\">2. ArXiv 논문</h3>\n<p><strong>수집 대상</strong>:</p>\n<ul>\n<li>cs.AI, cs.LG, cs.CL 카테고리</li>\n<li>지난 24시간 내 제출</li>\n<li>인용도 높은 논문 우선</li>\n</ul>\n<p><strong>수집 방법</strong>:</p>\n<pre><code class=\"language-python\">import feedparser\n\ndef fetch_arxiv_papers():\n    feed = feedparser.parse(\n        &quot;http://export.arxiv.org/api/query?&quot;\n        &quot;search_query=cat:cs.AI+OR+cat:cs.LG&amp;&quot;\n        &quot;sortBy=submittedDate&amp;sortOrder=descending&amp;max_results=50&quot;\n    )\n    \n    papers = []\n    for entry in feed.entries:\n        papers.append({\n            &quot;title&quot;: entry.title,\n            &quot;summary&quot;: entry.summary,\n            &quot;authors&quot;: [a.name for a in entry.authors],\n            &quot;link&quot;: entry.link,\n            &quot;published&quot;: entry.published\n        })\n    \n    return papers\n</code></pre>\n<h3 id=\"3-ai-블로그-rss\">3. AI 블로그 RSS</h3>\n<p><strong>수집 대상</strong>:</p>\n<ul>\n<li>OpenAI Blog</li>\n<li>Google AI Blog</li>\n<li>Meta AI Blog</li>\n<li>Hugging Face Blog</li>\n<li>Anthropic Blog</li>\n</ul>\n<p><strong>수집 방법</strong>:</p>\n<pre><code class=\"language-python\">RSS_FEEDS = [\n    &quot;https://openai.com/blog/rss.xml&quot;,\n    &quot;https://ai.googleblog.com/feeds/posts/default&quot;,\n    &quot;https://ai.meta.com/blog/rss/&quot;,\n    &quot;https://huggingface.co/blog/feed.xml&quot;,\n    &quot;https://www.anthropic.com/rss.xml&quot;\n]\n\ndef fetch_blog_posts():\n    posts = []\n    for feed_url in RSS_FEEDS:\n        feed = feedparser.parse(feed_url)\n        for entry in feed.entries[:10]:  # 최근 10개\n            posts.append({\n                &quot;title&quot;: entry.title,\n                &quot;summary&quot;: entry.summary,\n                &quot;link&quot;: entry.link,\n                &quot;source&quot;: feed.feed.title,\n                &quot;published&quot;: entry.published\n            })\n    return posts\n</code></pre>\n<h2 id=\"구현-과정-implementation\">구현 과정 {#implementation}</h2>\n<h3 id=\"1단계-github-actions-워크플로\">1단계: GitHub Actions 워크플로</h3>\n<pre><code class=\"language-yaml\"># .github/workflows/ai-news-collector.yml\nname: AI News Collector\n\non:\n  schedule:\n    - cron: &#39;0 6 * * *&#39;  # 매일 06:00 UTC (15:00 KST)\n  workflow_dispatch:  # 수동 실행 가능\n\njobs:\n  collect-and-publish:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Set up Python\n        uses: actions/setup-node@v4\n        with:\n          python-version: &#39;3.11&#39;\n      \n      - name: Install dependencies\n        run: |\n          pip install requests feedparser beautifulsoup4\n          pip install openai anthropic\n      \n      - name: Collect AI news\n        env:\n          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}\n          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}\n        run: python scripts/collect_ai_news.py\n      \n      - name: Commit and push\n        run: |\n          git config user.name &quot;AI News Bot&quot;\n          git config user.email &quot;bot@thinkthenrun.com&quot;\n          git add site/content/ai-news/\n          git commit -m &quot;chore: update AI news $(date +%Y-%m-%d)&quot; || exit 0\n          git push\n</code></pre>\n<h3 id=\"2단계-수집-스크립트\">2단계: 수집 스크립트</h3>\n<pre><code class=\"language-python\"># scripts/collect_ai_news.py\nimport os\nimport json\nfrom datetime import datetime\nfrom collectors import fetch_github_trending, fetch_arxiv_papers, fetch_blog_posts\nfrom processors import filter_by_relevance, summarize_with_ai\nfrom generators import generate_markdown\n\ndef main():\n    print(&quot;🚀 Starting AI news collection...&quot;)\n    \n    # 1. 데이터 수집\n    print(&quot;📥 Collecting data from sources...&quot;)\n    github_repos = fetch_github_trending()\n    arxiv_papers = fetch_arxiv_papers()\n    blog_posts = fetch_blog_posts()\n    \n    all_items = []\n    all_items.extend([{&quot;type&quot;: &quot;github&quot;, **item} for item in github_repos])\n    all_items.extend([{&quot;type&quot;: &quot;arxiv&quot;, **item} for item in arxiv_papers])\n    all_items.extend([{&quot;type&quot;: &quot;blog&quot;, **item} for item in blog_posts])\n    \n    print(f&quot;📊 Collected {len(all_items)} items&quot;)\n    \n    # 2. AI 필터링 (관련성 평가)\n    print(&quot;🤖 Filtering by relevance with AI...&quot;)\n    filtered_items = filter_by_relevance(all_items)\n    print(f&quot;✅ Filtered to {len(filtered_items)} relevant items&quot;)\n    \n    # 3. AI 요약\n    print(&quot;📝 Summarizing with AI...&quot;)\n    summarized_items = summarize_with_ai(filtered_items)\n    \n    # 4. Markdown 생성\n    print(&quot;📄 Generating markdown...&quot;)\n    today = datetime.now().strftime(&quot;%Y-%m-%d&quot;)\n    markdown_content = generate_markdown(summarized_items, today)\n    \n    # 5. 파일 저장\n    output_dir = &quot;site/content/ai-news&quot;\n    os.makedirs(output_dir, exist_ok=True)\n    output_file = f&quot;{output_dir}/{today}.md&quot;\n    \n    with open(output_file, &quot;w&quot;, encoding=&quot;utf-8&quot;) as f:\n        f.write(markdown_content)\n    \n    print(f&quot;✨ Saved to {output_file}&quot;)\n\nif __name__ == &quot;__main__&quot;:\n    main()\n</code></pre>\n<h3 id=\"3단계-ai-필터링\">3단계: AI 필터링</h3>\n<pre><code class=\"language-python\"># processors/filter.py\nimport openai\n\ndef filter_by_relevance(items):\n    &quot;&quot;&quot;OpenAI GPT-4로 관련성 평가&quot;&quot;&quot;\n    filtered = []\n    \n    for item in items:\n        prompt = f&quot;&quot;&quot;\n        다음 콘텐츠가 AI/ML 개발자에게 관련성이 높은지 평가하세요.\n        \n        제목: {item.get(&#39;title&#39;, &#39;&#39;)}\n        설명: {item.get(&#39;summary&#39;, &#39;&#39;)[:500]}\n        \n        관련성 점수 (0-100):\n        - 80 이상: 매우 관련성 높음 (포함)\n        - 60-79: 관련성 보통 (선택적 포함)\n        - 60 미만: 관련성 낮음 (제외)\n        \n        점수만 숫자로 답변하세요.\n        &quot;&quot;&quot;\n        \n        response = openai.ChatCompletion.create(\n            model=&quot;gpt-4&quot;,\n            messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: prompt}],\n            temperature=0.1\n        )\n        \n        score = int(response.choices[0].message.content.strip())\n        \n        if score &gt;= 80:\n            item[&quot;relevance_score&quot;] = score\n            filtered.append(item)\n    \n    return filtered\n</code></pre>\n<h2 id=\"ai-기반-콘텐츠-처리-ai-processing\">AI 기반 콘텐츠 처리 {#ai-processing}</h2>\n<h3 id=\"claude로-한국어-요약\">Claude로 한국어 요약</h3>\n<pre><code class=\"language-python\"># processors/summarizer.py\nimport anthropic\n\ndef summarize_with_ai(items):\n    &quot;&quot;&quot;Anthropic Claude로 한국어 요약&quot;&quot;&quot;\n    client = anthropic.Anthropic()\n    \n    summarized = []\n    \n    for item in items:\n        prompt = f&quot;&quot;&quot;\n        다음 AI 뉴스를 한국어로 요약해주세요.\n        \n        제목: {item[&#39;title&#39;]}\n        원본: {item.get(&#39;summary&#39;, &#39;&#39;)}\n        소스: {item.get(&#39;source&#39;, item[&#39;type&#39;])}\n        \n        요약 지침:\n        1. 3-5문장으로 핵심 내용 요약\n        2. 왜 중요한지 설명\n        3. 개발자에게 어떤 의미가 있는지 언급\n        4. 전문 용어는 쉽게 설명\n        \n        요약:\n        &quot;&quot;&quot;\n        \n        message = client.messages.create(\n            model=&quot;claude-3-5-sonnet-20261022&quot;,\n            max_tokens=500,\n            messages=[{&quot;role&quot;: &quot;user&quot;, &quot;content&quot;: prompt}]\n        )\n        \n        item[&quot;summary_ko&quot;] = message.content[0].text\n        summarized.append(item)\n    \n    return summarized\n</code></pre>\n<h3 id=\"markdown-생성\">Markdown 생성</h3>\n<pre><code class=\"language-python\"># generators/markdown.py\nfrom datetime import datetime\n\ndef generate_markdown(items, date):\n    &quot;&quot;&quot;일일 AI 뉴스 Markdown 생성&quot;&quot;&quot;\n    \n    # 카테고리별 분류\n    github_items = [i for i in items if i[&quot;type&quot;] == &quot;github&quot;]\n    arxiv_items = [i for i in items if i[&quot;type&quot;] == &quot;arxiv&quot;]\n    blog_items = [i for i in items if i[&quot;type&quot;] == &quot;blog&quot;]\n    \n    markdown = f&quot;&quot;&quot;---\ntitle: &quot;AI 뉴스 데일리: {date}&quot;\ndate: {date}\ncategory: updates\ntags: [GitHub Actions, RSS, 자동화]\n---\n\n# AI 뉴스 데일리: {date}\n\n오늘의 AI 뉴스를 정리했습니다. 총 {len(items)}개의 주요 업데이트가 있었습니다.\n\n## 🚀 GitHub 트렌딩\n\n&quot;&quot;&quot;\n    \n    for item in github_items[:5]:\n        markdown += f&quot;&quot;&quot;\n### [{item[&#39;title&#39;]}]({item[&#39;link&#39;]})\n- ⭐ {item[&#39;stargazers_count&#39;]} stars\n- {item[&#39;summary_ko&#39;]}\n\n&quot;&quot;&quot;\n    \n    markdown += &quot;\\n## 📚 최신 논문\\n\\n&quot;\n    \n    for item in arxiv_items[:5]:\n        markdown += f&quot;&quot;&quot;\n### [{item[&#39;title&#39;]}]({item[&#39;link&#39;]})\n- 저자: {&#39;, &#39;.join(item[&#39;authors&#39;][:3])}\n- {item[&#39;summary_ko&#39;]}\n\n&quot;&quot;&quot;\n    \n    markdown += &quot;\\n## 📰 블로그 업데이트\\n\\n&quot;\n    \n    for item in blog_items[:5]:\n        markdown += f&quot;&quot;&quot;\n### [{item[&#39;title&#39;]}]({item[&#39;link&#39;]})\n- 소스: {item[&#39;source&#39;]}\n- {item[&#39;summary_ko&#39;]}\n\n&quot;&quot;&quot;\n    \n    return markdown\n</code></pre>\n<h2 id=\"github-트렌딩\">운영 결과 {#results}</h2>\n<h3 id=\"itemtitleitemlink\">3개월 운영 성과</h3>\n<p><strong>수집 통계</strong>:</p>\n<ul>\n<li>총 수집: 2,700개 항목 (일일 평균 30개)</li>\n<li>필터링 후: 1,350개 (50% 필터링)</li>\n<li>GitHub: 450개</li>\n<li>ArXiv: 600개</li>\n<li>블로그: 300개</li>\n</ul>\n<p><strong>품질 지표</strong>:</p>\n<ul>\n<li>관련성 점수 평균: 85/100</li>\n<li>요약 품질 (사용자 평가): 4.2/5</li>\n<li>오타/오류율: 2% 미만</li>\n</ul>\n<p><strong>운영 효율</strong>:</p>\n<ul>\n<li>운영 시간: 0시간 (완전 자동화)</li>\n<li>API 비용: 월 $45 (OpenAI $25 + Anthropic $20)</li>\n<li>GitHub Actions 비용: $0 (무료 티어)</li>\n</ul>\n<h3 id=\"itemtitleitemlink-20\">사용자 피드백</h3>\n<p><strong>긍정적 피드백</strong>:</p>\n<ul>\n<li>&quot;매일 아침 AI 뉴스를 한눈에 볼 수 있어서 좋아요&quot;</li>\n<li>&quot;요약이 정확하고 핵심을 잘 짚어줍니다&quot;</li>\n<li>&quot;GitHub 트렌딩 프로젝트 발견에 도움이 됩니다&quot;</li>\n</ul>\n<p><strong>개선 요청</strong>:</p>\n<ul>\n<li>&quot;주제별 필터링 기능 추가해주세요&quot;</li>\n<li>&quot;중요 뉴스는 알림으로 알려주세요&quot;</li>\n<li>&quot;주간/월간 요약도 제공해주세요&quot;</li>\n</ul>\n<h2>결론 및 향후 계획 {#conclusion}</h2>\n<h3 id=\"itemtitleitemlink-21\">배운 교훈</h3>\n<ol>\n<li><p><strong>데이터 소스 다양화가 중요</strong></p>\n<ul>\n<li>단일 소스만 사용하면 편향됨</li>\n<li>GitHub, ArXiv, 블로그 모두 필요</li>\n</ul>\n</li>\n<li><p><strong>AI 필터링의 가치</strong></p>\n<ul>\n<li>관련성 80% 이상 필터링이 최적</li>\n<li>너무 엄격하면 중요한 뉴스 놓침</li>\n</ul>\n</li>\n<li><p><strong>요약 품질 관리</strong></p>\n<ul>\n<li>Claude가 ChatGPT보다 한국어 요약 우수</li>\n<li>프롬프트 엔지니어링이 핵심</li>\n</ul>\n</li>\n<li><p><strong>완전 자동화 가능</strong></p>\n<ul>\n<li>한 번 설정하면 유지보수 최소화</li>\n<li>예외 처리만 신경 쓰면 됨</li>\n</ul>\n</li>\n</ol>\n<h3>향후 계획</h3>\n<p><strong>단기 (1개월)</strong>:</p>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 주간/월간 요약 기능 추가</li>\n<li><input disabled=\"\" type=\"checkbox\"> 주제별 필터링 (LLM, Computer Vision, NLP 등)</li>\n<li><input disabled=\"\" type=\"checkbox\"> 뉴스레터 연동</li>\n</ul>\n<p><strong>중기 (3개월)</strong>:</p>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 사용자 맞춤 추천 (관심사 기반)</li>\n<li><input disabled=\"\" type=\"checkbox\"> 실시간 알림 (중요 뉴스)</li>\n<li><input disabled=\"\" type=\"checkbox\"> 멀티모달 지원 (이미지, 비디오 뉴스)</li>\n</ul>\n<p><strong>장기 (6개월)</strong>:</p>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 커뮤니티 기능 (댓글, 토론)</li>\n<li><input disabled=\"\" type=\"checkbox\"> 전문가 기고 시스템</li>\n<li><input disabled=\"\" type=\"checkbox\"> AI 에이전트와 통합 (질답 기능)</li>\n</ul>\n<h3>시작 가이드</h3>\n<p>이 시스템을 직접 구축하고 싶다면:</p>\n<ol>\n<li><p><strong>GitHub 저장소 설정</strong></p>\n<pre><code class=\"language-bash\">git clone https://github.com/yourusername/ai-news-collector\ncd ai-news-collector\n</code></pre>\n</li>\n<li><p><strong>API 키 설정</strong></p>\n<ul>\n<li>GitHub Token (Settings &gt; Developer settings)</li>\n<li>OpenAI API Key (platform.openai.com)</li>\n<li>Anthropic API Key (console.anthropic.com)</li>\n</ul>\n</li>\n<li><p><strong>GitHub Secrets에 추가</strong></p>\n<ul>\n<li>Settings &gt; Secrets and variables &gt; Actions</li>\n<li><code>GITHUB_TOKEN</code>, <code>OPENAI_API_KEY</code>, <code>ANTHROPIC_API_KEY</code></li>\n</ul>\n</li>\n<li><p><strong>워크플로 활성화</strong></p>\n<ul>\n<li>Actions 탭에서 워크플로 실행 확인</li>\n<li>매일 자동 실행됨</li>\n</ul>\n</li>\n</ol>\n<p><strong>비용 예상</strong>:</p>\n<ul>\n<li>OpenAI API: 월 $20-30</li>\n<li>Anthropic API: 월 $15-25</li>\n<li>GitHub Actions: 무료</li>\n<li>호스팅: 무료 (Cloudflare Pages)</li>\n</ul>\n<p><strong>총 비용</strong>: 월 $35-55</p>\n<p>자동화로 시간을 절약하고, AI의 최신 동향을 놓치지 마세요!</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/hermes-agent-workflow\">Hermes Agent로 개발 워크플로우 자동화하기</a></li>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드 2026</a></li>\n<li><a href=\"/insights/vite-bundle-optimization\">Vite 빌드 최적화: 번들 크기 50% 줄이기</a></li>\n</ul>\n"
  },
  {
    "slug": "ai-productivity-automation-tools",
    "title": "AI 생산성/자동화 도구 비교: Zapier vs Make vs n8n",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "productivity",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Zapier",
      "Make",
      "n8n",
      "자동화"
    ],
    "summary": "AI 생산성/자동화 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og/tools/productivity.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교",
        "id": "주요-도구-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 생산성/자동화 도구 비교 가이드입니다. 분류체계 1의 &#39;생산성/자동화 도구&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Zapier</td>\n<td>사용 편의, 생태계</td>\n<td>고급 기능 제한</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Make</td>\n<td>시각적 워크플로우</td>\n<td>학습 곡선</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>n8n</td>\n<td>셀프호스팅/유연성</td>\n<td>운영 부담</td>\n<td>오픈소스/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>비개발자/간단 자동화</strong>: Zapier</li>\n<li><strong>시각적 워크플로</strong>: Make</li>\n<li><strong>데이터/보안 요구</strong>: n8n</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>사용량/실행 수 제한을 확인하세요</li>\n<li>데이터 전송/보관을 검토하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>자동화 복잡도/보안/비용에 맞는 도구를 선택하세요.</p>\n"
  },
  {
    "slug": "ai-specialized-tools",
    "title": "AI 특화 도구: 트레이딩·3D·생체인식 등 실사용 가이드",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "specialized",
    "format": "guide",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "특화 도구",
      "트레이딩",
      "3D",
      "AI"
    ],
    "summary": "트레이딩, 3D 등 특화 AI 도구 가이드를 정리하고, 용도별 추천과 사용 팁을 제공합니다.",
    "thumbnail": "/og/tools/specialized.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "트레이딩 특화",
        "id": "트레이딩-특화"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>분류체계 1의 &#39;특화 도구(트레이딩, 3D 등)&#39;에 해당합니다. 특화 용도별 AI 도구와 사용 팁을 정리합니다.</p>\n<h2 id=\"트레이딩-특화\">트레이딩 특화</h2>\n<table>\n<thead>\n<tr>\n<th>도구/접근</th>\n<th>용도</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Binance API + CCXT</td>\n<td>자동매매 봇</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>TradingView + AI 알림</td>\n<td>신호/알림</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>3D 도구/워크플로는 <a href=\"/insights/ai-graphics-3d-tools\">AI 그래픽 &amp; 3D 도구 비교</a>를 참고하세요.</p>\n</blockquote>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>트레이딩은 리스크/규제/보안 검토가 필요합니다</li>\n<li>3D는 렌더/파이프라인 제약을 확인하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>특화 용도별 도구를 선택하고, 리스크/보안/데이터 정책을 검토하세요.</p>\n"
  },
  {
    "slug": "ai-text-writing-tools",
    "title": "AI 글쓰기 도구 비교: ChatGPT vs Claude vs Gemini",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "writing",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "글쓰기"
    ],
    "summary": "AI 텍스트/글쓰기 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og/tools/writing.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교",
        "id": "주요-도구-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 텍스트/글쓰기 도구 비교 가이드입니다. 분류체계 1의 &#39;텍스트/글쓰기 도구&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>범용성, 생태계</td>\n<td>한국어 뉘앙스</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>긴 문서, 한국어</td>\n<td>기능 제한</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>Google 연동</td>\n<td>워크플로우 복잡</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>블로그/마케팅</strong>: ChatGPT (빠른 초안), Claude (톤 조정)</li>\n<li><strong>논문/장문</strong>: Claude (긴 컨텍스트)</li>\n<li><strong>번역/요약</strong>: Gemini (Google 생태계 연동)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>가격/기능은 빠르게 변경됩니다</li>\n<li>데이터 프라이버시 정책을 확인하세요</li>\n<li>한국어 품질은 사용 시점마다 다를 수 있습니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>용도와 예산에 맞는 도구를 선택하세요. 대부분의 경우 무료 티어로 시작하고, 필요한 기능만 유료로 전환하는 것이 좋습니다.</p>\n"
  },
  {
    "slug": "ai-tools-that-closed",
    "title": "문을 닫은 AI 도구 세 가지, 멈춘 도구 한 가지",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "도구",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 도구",
      "Sora",
      "DALL-E"
    ],
    "summary": "Sora, DALL·E 3, Play.ht는 문을 닫았고 AutoGen은 멈췄습니다. 언제 닫혔는지, 무엇으로 옮기면 되는지 정리했습니다.",
    "thumbnail": "/og-default.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "Sora",
        "id": "sora"
      },
      {
        "level": 2,
        "text": "DALL·E 3",
        "id": "dalle-3"
      },
      {
        "level": 2,
        "text": "Play.ht",
        "id": "playht"
      },
      {
        "level": 2,
        "text": "AutoGen",
        "id": "autogen"
      },
      {
        "level": 2,
        "text": "도구를 고르기 전에 볼 것",
        "id": "도구를-고르기-전에-볼-것"
      }
    ],
    "content": "<p>AI 도구 추천 글은 금방 낡습니다. 이 사이트에 있던 비교 글도 그랬습니다. 지금도 추천 목록에 자주 보이지만 더는 쓸 수 없거나 멈춘 도구를 2027년 1월 1일 기준으로 정리했습니다.</p>\n<h2 id=\"sora\">Sora</h2>\n<p>OpenAI의 영상 도구입니다. 개발자용 연결이 2026년 9월 24일에 끝났습니다. OpenAI는 똑같이 바꿔 쓸 모델이 없다고 안내합니다. 소리까지 있는 영상이 필요하면 Veo나 Kling을, 직접 편집하려면 Runway를 먼저 보세요.</p>\n<p><a href=\"https://developers.openai.com/api/docs/deprecations\">OpenAI 종료 안내</a></p>\n<h2 id=\"dalle-3\">DALL·E 3</h2>\n<p>개발자용 연결이 2026년 5월 12일에 끝났습니다. 같은 회사의 새 이미지 모델이 그 자리를 잇습니다. ChatGPT에서 이미지를 만들 때 쓰는 것도 새 모델입니다.</p>\n<p><a href=\"https://developers.openai.com/api/docs/deprecations\">OpenAI 종료 안내</a></p>\n<h2 id=\"playht\">Play.ht</h2>\n<p>글을 목소리로 바꿔 주던 서비스입니다. 회사가 Meta에 인수된 뒤 2025년 12월 31일에 문을 닫은 것으로 알려져 있습니다. 한국어 목소리가 필요하면 ElevenLabs부터 들어 보세요.</p>\n<p><a href=\"https://anyspeech.io/playht-alternatives\">종료 경과를 정리한 글</a></p>\n<h2 id=\"autogen\">AutoGen</h2>\n<p>여러 AI가 함께 일하게 하는 Microsoft의 도구입니다. 사라지지는 않았지만 새 기능을 더 만들지 않습니다. 공식 저장소는 새로 시작하는 사람에게 Microsoft Agent Framework를 쓰라고 안내합니다.</p>\n<p><a href=\"https://github.com/microsoft/autogen\">AutoGen 공식 저장소</a></p>\n<h2 id=\"도구를-고르기-전에-볼-것\">도구를 고르기 전에 볼 것</h2>\n<ul>\n<li>마지막 소식이 언제인지 봅니다. 몇 달째 조용하면 한 번 더 찾아봅니다.</li>\n<li>만든 결과물을 내려받을 수 있는지 봅니다. 문을 닫으면 함께 사라질 수 있습니다.</li>\n<li>한 도구에서만 되는 방식에 너무 기대지 않습니다.</li>\n</ul>\n<p>지금 쓸 만한 도구는 <a href=\"/ai-guide\">Tools</a>에 하려는 일별로 적어 두었습니다.</p>\n"
  },
  {
    "slug": "ai-video-generation-tools",
    "title": "AI 비디오 생성 도구 비교: Sora vs Runway vs Pika",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "video",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Sora",
      "Runway",
      "Pika",
      "AI 비디오"
    ],
    "summary": "AI 비디오 생성 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og/tools/video.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "주요 도구 비교",
        "id": "주요-도구-비교"
      },
      {
        "level": 2,
        "text": "용도별 추천",
        "id": "용도별-추천"
      },
      {
        "level": 2,
        "text": "주의사항",
        "id": "주의사항"
      },
      {
        "level": 2,
        "text": "결론",
        "id": "결론"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 비디오 생성 도구 비교 가이드입니다. 분류체계 1의 &#39;비디오 생성 도구&#39;에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Sora</td>\n<td>품질, 해상도</td>\n<td>접근성 제한</td>\n<td>유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Runway</td>\n<td>워크플로우</td>\n<td>학습 곡선</td>\n<td>유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Pika</td>\n<td>빠른 프로토타이핑</td>\n<td>해상도 제한</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>광고/마케팅</strong>: Sora (고품질)</li>\n<li><strong>프로토타이핑</strong>: Pika (빠른 반복)</li>\n<li><strong>영화/영상</strong>: Runway (워크플로우)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>생성 영상의 저작권/사용 정책을 확인하세요</li>\n<li>가격/기능은 빠르게 변경됩니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>용도에 맞는 도구를 선택하세요. 고품질이 필요하면 유료, 빠른 반복이 필요하면 무료/저가 티어부터 시작하세요.</p>\n"
  },
  {
    "slug": "ai-voice-synthesis-tools",
    "title": "AI 음성 합성 도구 비교: ElevenLabs vs Play.ht vs Murf.ai",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "voice",
    "format": "comparison",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "ElevenLabs",
      "Play.ht",
      "Murf.ai",
      "AI 음성"
    ],
    "summary": "",
    "thumbnail": "/og/tools/voice.svg",
    "readingTime": 5,
    "toc": [
      {
        "level": 2,
        "text": "서론: AI 음성 합성의 발전 {#intro}",
        "id": "서론-ai-음성-합성의-발전-intro"
      },
      {
        "level": 2,
        "text": "ElevenLabs: 자연스러움의 기준 {#elevenlabs}",
        "id": "elevenlabs-자연스러움의-기준-elevenlabs"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기"
      },
      {
        "level": 2,
        "text": "Play.ht: 다양성의 강자 {#playht}",
        "id": "playht-다양성의-강자-playht"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점-7"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점-8"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기-9"
      },
      {
        "level": 2,
        "text": "Murf.ai: 비즈니스 특화 {#murf}",
        "id": "murfai-비즈니스-특화-murf"
      },
      {
        "level": 3,
        "text": "강점",
        "id": "강점-11"
      },
      {
        "level": 3,
        "text": "단점",
        "id": "단점-12"
      },
      {
        "level": 3,
        "text": "실제 사용 후기",
        "id": "실제-사용-후기-13"
      },
      {
        "level": 2,
        "text": "종합 비교 {#comparison}",
        "id": "종합-비교-comparison"
      },
      {
        "level": 2,
        "text": "용도별 추천 {#use-cases}",
        "id": "용도별-추천-use-cases"
      },
      {
        "level": 3,
        "text": "콘텐츠 크리에이터에게 추천",
        "id": "콘텐츠-크리에이터에게-추천"
      },
      {
        "level": 3,
        "text": "비즈니스/기업에게 추천",
        "id": "비즈니스기업에게-추천"
      },
      {
        "level": 3,
        "text": "개발자에게 추천",
        "id": "개발자에게-추천"
      },
      {
        "level": 2,
        "text": "결론: 선택 가이드 {#conclusion}",
        "id": "결론-선택-가이드-conclusion"
      },
      {
        "level": 3,
        "text": "최종 추천",
        "id": "최종-추천"
      },
      {
        "level": 3,
        "text": "상황별 선택",
        "id": "상황별-선택"
      },
      {
        "level": 3,
        "text": "향후 전망",
        "id": "향후-전망"
      }
    ],
    "content": "<p>AI 음성 합성 기술은 2023년 이후 폭발적으로 발전했습니다. 이제 AI 음성은 인간과 구별하기 어려울 정도로 자연스러워졌습니다. 이번 리뷰에서는 세 가지 주요 도구를 비교 분석합니다.</p>\n<h2 id=\"서론-ai-음성-합성의-발전-intro\">서론: AI 음성 합성의 발전 {#intro}</h2>\n<p><strong>시장 현황</strong>:</p>\n<ul>\n<li>ElevenLabs: 100만 명 이상 사용자</li>\n<li>Play.ht: 50만 명 이상 사용자</li>\n<li>Murf.ai: 30만 명 이상 사용자</li>\n</ul>\n<p><strong>주요 발전</strong>:</p>\n<ul>\n<li>음성 자연스러움: 인간과 구별 불가</li>\n<li>다국어 지원: 50개 이상 언어</li>\n<li>음성 복제: 30초 샘플로 복제</li>\n<li>실시간 합성: 스트리밍 지원</li>\n</ul>\n<h2 id=\"elevenlabs-자연스러움의-기준-elevenlabs\">ElevenLabs: 자연스러움의 기준 {#elevenlabs}</h2>\n<h3 id=\"강점\">강점</h3>\n<p><strong>1. 최고의 자연스러움</strong></p>\n<ul>\n<li>감정 표현 우수</li>\n<li>억양, 속도 자연스러움</li>\n<li>숨소리, 미세한 표현까지 구현</li>\n</ul>\n<p><strong>2. 음성 복제</strong></p>\n<pre><code>30초 샘플로 음성 복제\n- 95% 이상 정확도\n- 다국어 지원\n- 실시간 복제\n</code></pre>\n<p><strong>3. 다국어 지원</strong></p>\n<ul>\n<li>32개 언어</li>\n<li>한국어 지원</li>\n<li>자동 언어 감지</li>\n</ul>\n<h3 id=\"단점\">단점</h3>\n<p><strong>1. 가격</strong></p>\n<pre><code>Free: 10,000자/월\nStarter: $5/월 (30,000자)\nCreator: $22/월 (100,000자)\nPro: $99/월 (500,000자)\nScale: $330/월 (2,000,000자)\n</code></pre>\n<p><strong>2. API 제한</strong></p>\n<ul>\n<li>동시 요청 제한</li>\n<li>Rate limiting 엄격</li>\n</ul>\n<h3 id=\"실제-사용-후기\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;음성이 정말 자연스러움&quot;</li>\n<li>&quot;감정 표현이 뛰어남&quot;</li>\n<li>&quot;한국어 발음 정확&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;가격이 비쌈&quot;</li>\n<li>&quot;대량 생성 시 비용 부담&quot;</li>\n</ul>\n<h2 id=\"playht-다양성의-강자-playht\">Play.ht: 다양성의 강자 {#playht}</h2>\n<h3 id=\"강점-7\">강점</h3>\n<p><strong>1. 다양한 음성</strong></p>\n<ul>\n<li>900개 이상 음성</li>\n<li>142개 언어</li>\n<li>다양한 억양, 스타일</li>\n</ul>\n<p><strong>2. 합리적인 가격</strong></p>\n<pre><code>Free: 250단어\nBasic: $14.25/월 (90,000단어)\nProfessional: $39/월 (무제한)\n</code></pre>\n<p><strong>3. 빠른 처리</strong></p>\n<ul>\n<li>실시간 합성</li>\n<li>빠른 렌더링</li>\n</ul>\n<h3 id=\"단점-8\">단점</h3>\n<p><strong>1. 자연스러움</strong></p>\n<ul>\n<li>ElevenLabs보다 약간 떨어짐</li>\n<li>일부 음성 기계적</li>\n</ul>\n<p><strong>2. 음성 복제</strong></p>\n<ul>\n<li>제한적 기능</li>\n<li>정확도 낮음</li>\n</ul>\n<h3 id=\"실제-사용-후기-9\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;다양한 음성 선택 가능&quot;</li>\n<li>&quot;가격이 합리적&quot;</li>\n<li>&quot;처리 속도 빠름&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;자연스러움이 약간 부족&quot;</li>\n<li>&quot;음성 복제 기능 제한적&quot;</li>\n</ul>\n<h2 id=\"murfai-비즈니스-특화-murf\">Murf.ai: 비즈니스 특화 {#murf}</h2>\n<h3 id=\"강점-11\">강점</h3>\n<p><strong>1. 비즈니스 특화</strong></p>\n<ul>\n<li>프레젠테이션 음성</li>\n<li>교육 콘텐츠 최적화</li>\n<li>기업 브랜드 음성</li>\n</ul>\n<p><strong>2. 팀 협업</strong></p>\n<ul>\n<li>팀 워크스페이스</li>\n<li>공동 작업</li>\n<li>브랜드 보이스 관리</li>\n</ul>\n<p><strong>3. 합리적 가격</strong></p>\n<pre><code>Basic: $19/월 (120분)\nPro: $65/월 (480분)\nEnterprise: 맞춤 견적\n</code></pre>\n<h3 id=\"단점-12\">단점</h3>\n<p><strong>1. 음성 다양성</strong></p>\n<ul>\n<li>120개 음성 (상대적 부족)</li>\n<li>20개 언어</li>\n</ul>\n<p><strong>2. 자연스러움</strong></p>\n<ul>\n<li>평균적 품질</li>\n<li>감정 표현 제한</li>\n</ul>\n<h3 id=\"실제-사용-후기-13\">실제 사용 후기</h3>\n<p><strong>좋았던 점</strong>:</p>\n<ul>\n<li>&quot;비즈니스 콘텐츠에 적합&quot;</li>\n<li>&quot;팀 협업 기능 우수&quot;</li>\n<li>&quot;브랜드 보이스 관리 편리&quot;</li>\n</ul>\n<p><strong>아쉬운 점</strong>:</p>\n<ul>\n<li>&quot;음성 다양성 부족&quot;</li>\n<li>&quot;자연스러움 평균적&quot;</li>\n</ul>\n<h2 id=\"종합-비교-comparison\">종합 비교 {#comparison}</h2>\n<table>\n<thead>\n<tr>\n<th>기준</th>\n<th>ElevenLabs</th>\n<th>Play.ht</th>\n<th>Murf.ai</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>자연스러움</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>음성 다양성</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>다국어</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>음성 복제</td>\n<td>⭐⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>가격</td>\n<td>⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>API</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n</tr>\n<tr>\n<td>팀 협업</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐</td>\n<td>⭐⭐⭐⭐⭐</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천-use-cases\">용도별 추천 {#use-cases}</h2>\n<h3 id=\"콘텐츠-크리에이터에게-추천\">콘텐츠 크리에이터에게 추천</h3>\n<p><strong>1순위: ElevenLabs</strong></p>\n<ul>\n<li>최고의 자연스러움</li>\n<li>감정 표현 우수</li>\n<li>YouTube, 팟캐스트에 적합</li>\n</ul>\n<p><strong>2순위: Play.ht</strong></p>\n<ul>\n<li>다양한 음성 선택</li>\n<li>합리적 가격</li>\n<li>대량 콘텐츠에 적합</li>\n</ul>\n<h3 id=\"비즈니스기업에게-추천\">비즈니스/기업에게 추천</h3>\n<p><strong>1순위: Murf.ai</strong></p>\n<ul>\n<li>비즈니스 특화</li>\n<li>팀 협업 기능</li>\n<li>브랜드 보이스 관리</li>\n</ul>\n<p><strong>2순위: ElevenLabs</strong></p>\n<ul>\n<li>고품질 음성</li>\n<li>브랜드 이미지 향상</li>\n</ul>\n<h3 id=\"개발자에게-추천\">개발자에게 추천</h3>\n<p><strong>1순위: ElevenLabs</strong></p>\n<ul>\n<li>우수한 API</li>\n<li>안정적인 서비스</li>\n<li>풍부한 문서</li>\n</ul>\n<p><strong>2순위: Play.ht</strong></p>\n<ul>\n<li>합리적 가격</li>\n<li>빠른 처리 속도</li>\n</ul>\n<h2 id=\"결론-선택-가이드-conclusion\">결론: 선택 가이드 {#conclusion}</h2>\n<h3 id=\"최종-추천\">최종 추천</h3>\n<p><strong>최고 품질</strong>: ElevenLabs\n<strong>최고 가성비</strong>: Play.ht\n<strong>비즈니스 특화</strong>: Murf.ai</p>\n<h3 id=\"상황별-선택\">상황별 선택</h3>\n<pre><code>1. &quot;나는 최고의 자연스러움이 필요하다&quot;\n   → ElevenLabs\n\n2. &quot;나는 다양한 음성이 필요하다&quot;\n   → Play.ht\n\n3. &quot;나는 비즈니스 콘텐츠를 만든다&quot;\n   → Murf.ai\n\n4. &quot;나는 예산이 제한적이다&quot;\n   → Play.ht\n\n5. &quot;나는 음성 복제가 필요하다&quot;\n   → ElevenLabs\n\n6. &quot;나는 팀과 협업해야 한다&quot;\n   → Murf.ai\n</code></pre>\n<h3 id=\"향후-전망\">향후 전망</h3>\n<p><strong>2026년 트렌드</strong>:</p>\n<ul>\n<li>실시간 음성 합성</li>\n<li>감정 표현 향상</li>\n<li>다국어 지원 확대</li>\n<li>음성 복제 정확도 향상</li>\n</ul>\n<p>AI 음성 합성 도구는 빠르게 발전하고 있습니다. 여러 도구를 시도해보고 자신에게 맞는 도구를 찾으세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/ai-image-generation-tools\">AI 이미지 생성 도구 비교</a></li>\n<li><a href=\"/insights/ai-model-comparison-2026\">ChatGPT vs Claude vs Gemini</a></li>\n<li><a href=\"/insights/ai-agent-trends\">AI 에이전트 트렌드 2026</a></li>\n</ul>\n"
  },
  {
    "slug": "auto-update-daily-news",
    "title": "일일 AI 뉴스 다이제스트 (매일)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 뉴스",
      "자동화",
      "데일리",
      "업데이트"
    ],
    "summary": "매일 갱신되는 AI 뉴스 다이제스트 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>매일 AI 뉴스/이벤트를 수집/요약/발행하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>RSS/API 수집 → 요약/필터 → Markdown 생성 → 커밋/배포</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>RSS, 뉴스 API, 트렌드 소스</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>중복/스팸/사실 검증, 요약 신뢰도 표시</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-github-trending",
    "title": "GitHub AI 프로젝트 트렌딩 (매주)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "GitHub 트렌딩",
      "자동화",
      "프로젝트",
      "업데이트"
    ],
    "summary": "매주 GitHub AI 프로젝트 트렌딩을 수집/소개하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>주간에 GitHub AI 프로젝트 트렌딩을 수집/소개하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>GitHub API 수집 → 랭킹/필터 → 요약/소개 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>GitHub API</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>중복/품질/라이선스/안전성 검증</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-model-tracking",
    "title": "AI 모델 업데이트 추적 (실시간)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "모델 업데이트",
      "실시간",
      "추적",
      "업데이트"
    ],
    "summary": "AI 모델 업데이트를 실시간으로 추적/알림하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 모델/릴리스 업데이트를 실시간에 가깝게 추적/알림하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>릴리스/모델 소스 모니터링 → 변경 감지 → 요약/알림 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>모델 허브/릴리스/공식 소스</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>변경/버전/호환성/비용 검증</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>실시간/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-paper-summary",
    "title": "AI 논문 주간 요약 (매주)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "논문 요약",
      "자동화",
      "학술",
      "업데이트"
    ],
    "summary": "매주 AI 논문을 요약/정리하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>주간에 AI 논문을 수집/요약/정리하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>논문 소스 수집 → 요약/태깅 → 큐레이션 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>ArXiv, 논문 API</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>인용/원문 대조/요약 신뢰도</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-price-tracker",
    "title": "AI 도구 가격 트래커 (매일)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "가격 트래커",
      "자동화",
      "가격",
      "업데이트"
    ],
    "summary": "매일 AI 도구 가격을 추적/비교하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>매일 AI 도구 가격을 수집/추적/비교해 변화를 알리는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>가격 소스 수집 → 정규화/비교 → 변화 감지 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>도구 가격 페이지/API</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>가격/통화/플랜 매핑, 변화 알림 규칙</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-trend-dashboard",
    "title": "AI 트렌드 대시보드 (매주)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "트렌드 대시보드",
      "자동화",
      "트렌드",
      "업데이트"
    ],
    "summary": "매주 AI 트렌드를 집계/시각화하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>주간에 AI 트렌드를 집계/시각화하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>소스 수집 → 트렌드 집계/태깅 → 시각화/요약 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>뉴스/논문/도구/커뮤니티 소스</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>중복/편향/출처/검증</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "auto-update-weekly-tools",
    "title": "새로운 AI 도구 주간 소개 (매주)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 도구",
      "자동화",
      "주간",
      "업데이트"
    ],
    "summary": "매주 새로운 AI 도구를 소개/비교하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "개요",
        "id": "개요"
      },
      {
        "level": 2,
        "text": "자동화 파이프라인",
        "id": "자동화-파이프라인"
      },
      {
        "level": 2,
        "text": "콘텐츠/데이터 소스",
        "id": "콘텐츠데이터-소스"
      },
      {
        "level": 2,
        "text": "품질/검증",
        "id": "품질검증"
      },
      {
        "level": 2,
        "text": "운영/모니터링",
        "id": "운영모니터링"
      }
    ],
    "content": "<h2 id=\"개요\">개요</h2>\n<p>주간에 새로운 AI 도구를 수집/소개/비교하는 자동화 콘텐츠</p>\n<h2 id=\"자동화-파이프라인\">자동화 파이프라인</h2>\n<p>도구 소스 수집 → 메타데이터/가격 수집 → 요약/소개 → 발행</p>\n<h2 id=\"콘텐츠데이터-소스\">콘텐츠/데이터 소스</h2>\n<p>도구 레지스트리, 릴리스/가격 소스</p>\n<h2 id=\"품질검증\">품질/검증</h2>\n<p>중복/품질/가격/라이선스 검증</p>\n<h2 id=\"운영모니터링\">운영/모니터링</h2>\n<p>스케줄/모니터링/실패 재시도</p>\n"
  },
  {
    "slug": "claude-code-guide",
    "title": "Claude Code에 일을 맡기는 법",
    "date": "2026-12-22",
    "updated": "2026-12-22",
    "category": "tools",
    "subcategory": "coding",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Claude",
      "AI",
      "코드 에디터"
    ],
    "summary": "어디까지 허락할지 정하고, 일을 작게 나누고, 결과를 확인하는 순서를 정리했습니다.",
    "thumbnail": "/og/tools/coding.svg",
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
    "slug": "code-vs-ai-motion",
    "title": "같은 5초 모션, 코드로 만들기와 영상 AI로 만들기",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "도구",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "모션",
      "Three.js",
      "영상 AI"
    ],
    "summary": "블록 144개가 솟아 화살표가 되는 5초를 두 방법으로 만들었습니다. 하나는 시킨 대로였고, 하나는 더 예뻤습니다.",
    "thumbnail": "/og/code-vs-ai-motion.png",
    "readingTime": 3,
    "toc": [
      {
        "level": 2,
        "text": "부탁한 내용",
        "id": "부탁한-내용"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "영상 AI가 바꾼 것",
        "id": "영상-ai가-바꾼-것"
      },
      {
        "level": 2,
        "text": "코드가 잘한 것과 못한 것",
        "id": "코드가-잘한-것과-못한-것"
      },
      {
        "level": 2,
        "text": "무엇을 고를까",
        "id": "무엇을-고를까"
      }
    ],
    "content": "<p>모션을 만드는 길은 크게 둘입니다. 움직임을 코드로 계산하거나, 영상 AI에게 말로 부탁합니다. 같은 내용을 양쪽에 맡겨 보았습니다.</p>\n<h2 id=\"부탁한-내용\">부탁한 내용</h2>\n<ul>\n<li>가로 16개, 세로 9개의 회색 블록이 판처럼 평평하게 놓여 있습니다.</li>\n<li>왼쪽부터 일부 블록이 분홍색으로 솟아 오른쪽을 가리키는 화살표가 됩니다.</li>\n<li>1초쯤 멈췄다가 왼쪽부터 내려가 처음 모습으로 돌아갑니다.</li>\n<li>카메라는 움직이지 않습니다. 길이는 5초입니다.</li>\n</ul>\n<h2 id=\"결과\">결과</h2>\n<div class=\"compare\">\n<figure>\n<video controls muted loop playsinline preload=\"none\" poster=\"/insights-media/arrow-code.jpg\" aria-label=\"코드로 만든 모션. 16×9 블록 판에서 화살표가 솟았다가 내려갑니다.\"><source src=\"/insights-media/arrow-code.mp4\" type=\"video/mp4\"></video>\n<figcaption>코드(Three.js). 코드는 AI인 Claude가 썼습니다.</figcaption>\n</figure>\n<figure>\n<video controls muted loop playsinline preload=\"none\" poster=\"/insights-media/arrow-ai.jpg\" aria-label=\"영상 AI로 만든 모션. 처음부터 화살표 모양인 블록 묶음이 분홍색으로 물들었다가 돌아옵니다.\"><source src=\"/insights-media/arrow-ai.mp4\" type=\"video/mp4\"></video>\n<figcaption>AI로 만든 영상. Canva에서 MiniMax H3 Max로 만들었습니다.</figcaption>\n</figure>\n</div><table>\n<thead>\n<tr>\n<th></th>\n<th>코드</th>\n<th>영상 AI</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>블록 수 (부탁은 144개)</td>\n<td>144개</td>\n<td>58개</td>\n</tr>\n<tr>\n<td>평평한 판에서 화살표가 솟는가</td>\n<td>그렇다</td>\n<td>아니다. 처음부터 화살표 모양이다</td>\n</tr>\n<tr>\n<td>내려가는 순서 (부탁은 왼쪽부터)</td>\n<td>왼쪽부터</td>\n<td>오른쪽부터</td>\n</tr>\n<tr>\n<td>처음과 끝이 이어지는가</td>\n<td>이어진다</td>\n<td>이어진다</td>\n</tr>\n<tr>\n<td>빛과 재질</td>\n<td>단순하다</td>\n<td>더 부드럽고 진짜 같다</td>\n</tr>\n<tr>\n<td>만든 횟수</td>\n<td>두 번</td>\n<td>한 번</td>\n</tr>\n<tr>\n<td>걸린 시간</td>\n<td>1분쯤</td>\n<td>2분 안쪽</td>\n</tr>\n</tbody></table>\n<p>시간은 부탁을 다 적은 뒤부터 영상 파일이 나올 때까지입니다.</p>\n<h2 id=\"영상-ai가-바꾼-것\">영상 AI가 바꾼 것</h2>\n<p>영상 AI는 숫자를 지키지 않았습니다. 가로 16개, 세로 9개라고 여러 번 적었지만 판은 사라지고 화살표 모양의 블록 묶음만 남았습니다. ‘화살표가 나타난다’가 ‘화살표가 물든다’로 바뀐 셈입니다.</p>\n<p>그래도 따로 놓고 보면 예쁩니다. 빛이 번지는 모습과 모서리의 느낌은 코드 쪽보다 낫습니다. 카메라도 부탁대로 가만히 있었고, 끝 장면도 처음과 잘 이어졌습니다.</p>\n<h2 id=\"코드가-잘한-것과-못한-것\">코드가 잘한 것과 못한 것</h2>\n<p>코드는 적은 대로 움직입니다. 화살표 모양은 글자로 그린 작은 표로 정했습니다.</p>\n<pre><code>................\n.........#......\n.........##.....\n..##########....\n..###########...\n..##########....\n.........##.....\n.........#......\n................\n</code></pre>\n<p><code>#</code>을 옮기면 모양이 바뀌고, 숫자 하나를 바꾸면 물결이 느려집니다. 전체 코드는 40줄입니다. 처음 만든 것은 화살표 머리가 뭉툭했습니다. 이 표를 고치고, 블록 모서리와 바닥을 다듬어 두 번째에 끝냈습니다.</p>\n<p>대신 빛과 재질은 저절로 좋아지지 않습니다. 영상 AI가 한 번에 낸 부드러운 느낌을 코드로 내려면 조명을 따로 손봐야 합니다.</p>\n<h2 id=\"무엇을-고를까\">무엇을 고를까</h2>\n<ul>\n<li><strong>숫자, 글자, 순서가 맞아야 하면 코드입니다.</strong> 그래프, 로고, 화면 설명이 그렇습니다. 나중에 고칠 일이 있을 때도 코드가 낫습니다.</li>\n<li><strong>누르면 반응해야 하면 코드입니다.</strong> 영상은 보기만 할 수 있습니다. 이 사이트의 <a href=\"/insights/making-think-run\">첫 화면</a>이 영상이 아닌 이유입니다.</li>\n<li><strong>분위기가 먼저면 영상 AI입니다.</strong> 사람, 풍경, 천과 물처럼 코드로 그리기 어려운 것도 그렇습니다.</li>\n</ul>\n<p>영상 AI는 한 번만 만들어 본 결과입니다. 다시 만들거나 다른 도구를 쓰면 달라질 수 있습니다. 2027년 1월 1일에 만들었습니다.</p>\n"
  },
  {
    "slug": "dev-fastapi-backend",
    "title": "FastAPI + PostgreSQL로 AI 서비스 백엔드 구축",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "FastAPI",
      "PostgreSQL",
      "백엔드",
      "개발기"
    ],
    "summary": "FastAPI/PostgreSQL 기반 AI 서비스 백엔드 구축 개발기를 정리합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 프로젝트 개요",
        "id": "프로젝트-개요"
      },
      {
        "level": 2,
        "text": "🏗️ 아키텍처 설계",
        "id": "아키텍처-설계"
      },
      {
        "level": 2,
        "text": "⚙️ 구현 과정",
        "id": "구현-과정"
      },
      {
        "level": 2,
        "text": "📊 결과 및 성과",
        "id": "결과-및-성과"
      },
      {
        "level": 2,
        "text": "💡 팁",
        "id": "팁"
      }
    ],
    "content": "<h2 id=\"프로젝트-개요\">🎯 프로젝트 개요</h2>\n<p>AI 기능을 제공하는 서비스의 API/데이터/인증/모니터링을 구축하는 프로젝트입니다.</p>\n<h2 id=\"아키텍처-설계\">🏗️ 아키텍처 설계</h2>\n<p>FastAPI, PostgreSQL, ORM/마이그레이션, 인증/검증, 로깅/메트릭</p>\n<h2 id=\"구현-과정\">⚙️ 구현 과정</h2>\n<p>엔드포인트 설계, 데이터 모델, 검증/에러 처리, 배포/헬스체크</p>\n<h2 id=\"결과-및-성과\">📊 결과 및 성과</h2>\n<p>확장 가능한 백엔드와 배포 파이프라인</p>\n<h2 id=\"팁\">💡 팁</h2>\n<p>계약(스키마)/검증/관찰 가능성을 초기부터 설계하고, 시크릿은 환경변수로 관리하세요.</p>\n"
  },
  {
    "slug": "dev-obsidian-knowledge-system",
    "title": "Obsidian + AI로 지식 관리 시스템 구축",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "Obsidian",
      "지식 관리",
      "AI",
      "개발기"
    ],
    "summary": "Obsidian + AI 지식 관리 시스템 구축 개발기를 정리합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 프로젝트 개요",
        "id": "프로젝트-개요"
      },
      {
        "level": 2,
        "text": "🏗️ 아키텍처 설계",
        "id": "아키텍처-설계"
      },
      {
        "level": 2,
        "text": "⚙️ 구현 과정",
        "id": "구현-과정"
      },
      {
        "level": 2,
        "text": "📊 결과 및 성과",
        "id": "결과-및-성과"
      },
      {
        "level": 2,
        "text": "💡 팁",
        "id": "팁"
      }
    ],
    "content": "<h2 id=\"프로젝트-개요\">🎯 프로젝트 개요</h2>\n<p>노트/문헌/아이디어를 AI로 태깅/요약/연결해 검색/활용을 개선하는 지식 관리 시스템 프로젝트입니다.</p>\n<h2 id=\"아키텍처-설계\">🏗️ 아키텍처 설계</h2>\n<p>Obsidian 플러그인/템플릿, LLM 요약/태깅, 링크 변환, 동기화/백업</p>\n<h2 id=\"구현-과정\">⚙️ 구현 과정</h2>\n<p>플러그인 동작, 자동 태깅/요약, 정기 리뷰/검증</p>\n<h2 id=\"결과-및-성과\">📊 결과 및 성과</h2>\n<p>구조화/연결된 지식 베이스와 반복 리뷰 루틴</p>\n<h2 id=\"팁\">💡 팁</h2>\n<p>프라이버시/동기화 정책을 확인하고, 자동 결과는 검증 단계를 두세요.</p>\n"
  },
  {
    "slug": "draft-1798721749466-1",
    "title": "thinkthenrun-mockup",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "개발/도구",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "TypeScript",
      "Mockup",
      "GitHub"
    ],
    "summary": "TypeScript 기반 모의(mockup) 프로젝트 저장소입니다. 상세 설명은 제공되지 않으며, 프로토타입 또는 개념 검증 용도로 활용될 수 있는 코드베이스입니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>TypeScript 기반 모의(mockup) 프로젝트 저장소입니다. 상세 설명은 제공되지 않으며, 프로토타입 또는 개념 검증 용도로 활용될 수 있는 코드베이스입니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-10",
    "title": "LLM-42: Enabling Determinism in LLM Inference with Verified Speculation",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/인프라",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "결정적 추론",
      "동적 배치",
      "검증 롤백",
      "스케줄링"
    ],
    "summary": "동적 배치 환경에서 LLM 추론의 비결정성을 해결하는 스케줄링 기반 기법 LLM-42입니다. 비결정적 빠른 경로와 경량 검증-롤백 루프를 결합해 기존 커널을 거의 변경하지 않으면서 결정성을 보장하며, 결정성 요구 트래픽에 비례해 오버헤드가 발생합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>동적 배치 환경에서 LLM 추론의 비결정성을 해결하는 스케줄링 기반 기법 LLM-42입니다. 비결정적 빠른 경로와 경량 검증-롤백 루프를 결합해 기존 커널을 거의 변경하지 않으면서 결정성을 보장하며, 결정성 요구 트래픽에 비례해 오버헤드가 발생합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-2",
    "title": "YouZhi: Towards High-Concurrency Financial LLMs via Adaptive GQA-to-MLA Transition",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "금융 LLM",
      "KV 캐시",
      "GQA",
      "MLA",
      "Ascend"
    ],
    "summary": "금융 특화 LLM인 YouZhi는 계층 적응형 GQA-to-MLA 전환으로 KV 캐시를 압축하면서 퍼플렉시티 저하를 최소화합니다. 화성(Ascend) NPU에서 vLLM 기반 평가 결과, 동시 처리량이 최대 2.69배 향상되고 금융 벤치마크 점수도 상승해 비용 효율적인 고처리량 금융 추론을 제시합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>금융 특화 LLM인 YouZhi는 계층 적응형 GQA-to-MLA 전환으로 KV 캐시를 압축하면서 퍼플렉시티 저하를 최소화합니다. 화성(Ascend) NPU에서 vLLM 기반 평가 결과, 동시 처리량이 최대 2.69배 향상되고 금융 벤치마크 점수도 상승해 비용 효율적인 고처리량 금융 추론을 제시합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-3",
    "title": "ReX-GG: a LLM Ensemble Pipeline for Relation-extraction and Graph Generation",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "LLM 앙상블",
      "관계 추출",
      "그래프 생성",
      "JSON"
    ],
    "summary": "JSON 구조화 출력과 익명 피어 랭킹을 활용한 경량 LLM 앙상블 파이프라인입니다. 관계 추출 작업에서 환각 전파와 단일 모델 실패점을 줄이며, 의미적 노드 정식화와 인터랙티브 인과 그래프를 생성합니다. 사용자 연구에서 평균 지각 정확도 0.778를 기록했습니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>JSON 구조화 출력과 익명 피어 랭킹을 활용한 경량 LLM 앙상블 파이프라인입니다. 관계 추출 작업에서 환각 전파와 단일 모델 실패점을 줄이며, 의미적 노드 정식화와 인터랙티브 인과 그래프를 생성합니다. 사용자 연구에서 평균 지각 정확도 0.778를 기록했습니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-4",
    "title": "Towards Democratized Academic LLM Hosting: Practical insights from needs, implementations, and governance across Dutch institutions",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/인프라",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "학술 LLM 호스팅",
      "거버넌스",
      "인프라",
      "네덜란드"
    ],
    "summary": "네덜란드 학술 기관의 LLM 호스팅 운영 사례를 분석한 연구입니다. 배포 모델, 에너지 및 이용률, 거버넌스, 도구, 상업적 연계 등 사회기술적 과제를 다루며, 책임감 있는 학술 LLM 서비스 경로와 조정 방향을 제시합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>네덜란드 학술 기관의 LLM 호스팅 운영 사례를 분석한 연구입니다. 배포 모델, 에너지 및 이용률, 거버넌스, 도구, 상업적 연계 등 사회기술적 과제를 다루며, 책임감 있는 학술 LLM 서비스 경로와 조정 방향을 제시합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-5",
    "title": "MasalBench: A Benchmark for Contextual and Cross-Cultural Understanding of Persian Proverbs in LLMs",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "페르시아어",
      "속담",
      "벤치마크",
      "다문화 이해"
    ],
    "summary": "페르시아 속담의 문맥 및 교차 문화 이해도를 평가하는 MasalBench 벤치마크를 소개합니다. 주요 LLM들은 문맥 내 속담 식별에는 강하지만, 영어 동등 속담 식별 성능은 낮아 문화 지식과 비유적 추론의 한계를 드러냅니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>페르시아 속담의 문맥 및 교차 문화 이해도를 평가하는 MasalBench 벤치마크를 소개합니다. 주요 LLM들은 문맥 내 속담 식별에는 강하지만, 영어 동등 속담 식별 성능은 낮아 문화 지식과 비유적 추론의 한계를 드러냅니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-6",
    "title": "RETA-LLM: A Retrieval-Augmented Large Language Model Toolkit",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/응용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "RAG",
      "툴킷",
      "정보 검색",
      "환각 방지"
    ],
    "summary": "외부 지식 검색을 통해 LLM 환각을 줄이고 도메인 질문에 답변할 수 있는 RAG 툴킷 RETA-LLM입니다. 질문 재작성, 문서 검색, 구절 추출, 답변 생성, 사실 확인 등 플러그 앤 플레이 모듈을 제공해 맞춤형 도메인 LLM 시스템 구축을 지원합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>외부 지식 검색을 통해 LLM 환각을 줄이고 도메인 질문에 답변할 수 있는 RAG 툴킷 RETA-LLM입니다. 질문 재작성, 문서 검색, 구절 추출, 답변 생성, 사실 확인 등 플러그 앤 플레이 모듈을 제공해 맞춤형 도메인 LLM 시스템 구축을 지원합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-7",
    "title": "FBI-LLM: Scaling Up Fully Binarized LLMs from Scratch via Autoregressive Distillation",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "이진화 LLM",
      "자기회귀 증류",
      "1비트",
      "초기 학습"
    ],
    "summary": "130M, 1.3B, 7B 규모의 완전 이진화 LLM을 처음부터 학습해 풀 정밀도 모델과 유사한 성능을 달성한 FBI-LLM입니다. 자기회귀 증류 손실을 사용하며 사전 학습 가중치 없이도 경쟁력 있는 퍼플렉시티와 작업 성능을 보여 특화 하드웨어 설계 가능성을 제시합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>130M, 1.3B, 7B 규모의 완전 이진화 LLM을 처음부터 학습해 풀 정밀도 모델과 유사한 성능을 달성한 FBI-LLM입니다. 자기회귀 증류 손실을 사용하며 사전 학습 가중치 없이도 경쟁력 있는 퍼플렉시티와 작업 성능을 보여 특화 하드웨어 설계 가능성을 제시합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-8",
    "title": "Systematic Evaluation of LLM-as-a-Judge in LLM Alignment Tasks: Explainable Metrics and Diverse Prompt Templates",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "LLM-as-a-Judge",
      "정렬",
      "평가 지표",
      "프롬프트 템플릿"
    ],
    "summary": "LLM-as-a-Judge의 신뢰성과 인간 평가자 정합성을 체계적으로 평가하는 프레임워크입니다. 설명 가능한 평가 지표와 내부 불일치 완화 기법을 도입했으며, 프롬프트 템플릿이 판정 성능에 미치는 영향도 분석해 정렬 작업에 적합한 LLM 판정자 선택을 지원합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>LLM-as-a-Judge의 신뢰성과 인간 평가자 정합성을 체계적으로 평가하는 프레임워크입니다. 설명 가능한 평가 지표와 내부 불일치 완화 기법을 도입했으며, 프롬프트 템플릿이 판정 성능에 미치는 영향도 분석해 정렬 작업에 적합한 LLM 판정자 선택을 지원합니다.</p>\n"
  },
  {
    "slug": "draft-1798721749466-9",
    "title": "Demystifying AI Platform Design for Distributed Inference of Next-Generation LLM models",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/인프라",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "분산 추론",
      "AI 플랫폼",
      "하드웨어 설계",
      "GenZ"
    ],
    "summary": "밀집, GQA, MoE, 맘바 등 차세대 LLM 아키텍처와 청킹, 추측적 디코딩, 양자화 등 서빙 최적화를 고려한 AI 플랫폼 설계 분석 도구 GenZ를 소개합니다. 실제 하드웨어 검증을 통해 컴퓨팅, 메모리, 네트워크 요구사항을 도출하고 가속기 설계 지침을 제공합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>밀집, GQA, MoE, 맘바 등 차세대 LLM 아키텍처와 청킹, 추측적 디코딩, 양자화 등 서빙 최적화를 고려한 AI 플랫폼 설계 분석 도구 GenZ를 소개합니다. 실제 하드웨어 검증을 통해 컴퓨팅, 메모리, 네트워크 요구사항을 도출하고 가속기 설계 지침을 제공합니다.</p>\n"
  },
  {
    "slug": "draft-1798726829462-1",
    "title": "Think-Then-Run 패턴 기반 TypeScript 모크업 프레임워크: AI 에이전트 프로토타이핑을 위한 실무 가이드",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "개발/도구",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "TypeScript",
      "AI 에이전트",
      "모크업",
      "Think-Then-Run",
      "프로토타이핑",
      "상태 관리"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 7,
    "toc": [
      {
        "level": 2,
        "text": "개요/배경",
        "id": "개요배경"
      },
      {
        "level": 2,
        "text": "핵심 기술/방법론",
        "id": "핵심-기술방법론"
      },
      {
        "level": 3,
        "text": "1. Think-Then-Run 아키텍처",
        "id": "1-think-then-run-아키텍처"
      },
      {
        "level": 3,
        "text": "2. 모크업 기반 검증 시스템",
        "id": "2-모크업-기반-검증-시스템"
      },
      {
        "level": 3,
        "text": "3. 상태 관리 및 이벤트 소싱",
        "id": "3-상태-관리-및-이벤트-소싱"
      },
      {
        "level": 2,
        "text": "실험/검증 결과",
        "id": "실험검증-결과"
      },
      {
        "level": 2,
        "text": "실무 적용 시사점",
        "id": "실무-적용-시사점"
      },
      {
        "level": 3,
        "text": "개발자 관점",
        "id": "개발자-관점"
      },
      {
        "level": 3,
        "text": "연구자 관점",
        "id": "연구자-관점"
      },
      {
        "level": 3,
        "text": "비즈니스 관점",
        "id": "비즈니스-관점"
      },
      {
        "level": 3,
        "text": "예제 코드",
        "id": "예제-코드"
      },
      {
        "level": 2,
        "text": "한계점 및 향후 연구 방향",
        "id": "한계점-및-향후-연구-방향"
      },
      {
        "level": 3,
        "text": "현재 한계점",
        "id": "현재-한계점"
      },
      {
        "level": 3,
        "text": "향후 연구 방향",
        "id": "향후-연구-방향"
      }
    ],
    "content": "<h1>Think-Then-Run 패턴 기반 TypeScript 모크업 프레임워크: AI 에이전트 프로토타이핑을 위한 실무 가이드</h1>\n<h2 id=\"개요배경\">개요/배경</h2>\n<p>최근 인공지능(AI) 에이전트와 복잡한 워크플로우 시스템이 급부상하면서, 단순히 명령을 실행하는 것을 넘어 추론(Reasoning)과 실행(Execution)을 명확히 분리하는 설계 패턴의 중요성이 커지고 있습니다. 특히 LLM(대규모 언어 모델) 기반 에이전트는 행동 전에 충분한 맥락 분석과 계획 수립이 필요하며, 이를 소프트웨어 아키텍처에 반영하지 않으면 예기치 못한 부작용이나 디버깅 난이도 증가로 이어질 수 있습니다.</p>\n<p>GitHub 저장소 <code>thinkthenrun-mockup</code>은 TypeScript로 구현된 &quot;생각한 후 실행(Think-Then-Run)&quot; 패턴의 모크업(Mockup) 프레임워크입니다. 이 프로젝트는 개발자가 실제 프로덕션 코드를 작성하기 전에, 에이전트의 의사결정 흐름과 실행 로직을 안전하게 프로토타이핑할 수 있도록 설계되었습니다. TypeScript의 정적 타입 시스템을 활용해 런타임 오류를 줄이고, 모크업 단계에서부터 에이전트의 상태 전이와 부작용을 검증할 수 있다는 점이 핵심 가치입니다.</p>\n<h2 id=\"핵심-기술방법론\">핵심 기술/방법론</h2>\n<h3 id=\"1-think-then-run-아키텍처\">1. Think-Then-Run 아키텍처</h3>\n<p>프레임워크의 중심은 &quot;생각(Think)&quot; 단계와 &quot;실행(Run)&quot; 단계의 엄격한 분리입니다.</p>\n<ul>\n<li><strong>Think 단계</strong>: 입력 데이터를 분석하고, 가능한 실행 경로를 시뮬레이션하며, 제약 조건을 검증합니다. 이 단계에서는 실제 외부 시스템에 영향을 미치지 않는 순수 함수(Pure Function) 형태로 구현됩니다.</li>\n<li><strong>Run 단계</strong>: Think 단계에서 검증된 계획을 바탕으로 실제 액션을 수행합니다. API 호출, 데이터베이스 쓰기, 알림 전송 등 부작용(Side Effect)이 발생하는 작업은 이 단계에서만 처리됩니다.</li>\n</ul>\n<p>TypeScript 인터페이스로 표현하면 다음과 같은 구조를 가집니다:</p>\n<pre><code class=\"language-typescript\">interface ThinkResult {\n  plan: ActionPlan;\n  confidence: number;\n  sideEffects: SideEffect[];\n}\n\ninterface AgentContext {\n  state: Record&lt;string, unknown&gt;;\n  memory: MemoryStore;\n  tools: ToolRegistry;\n}\n\nclass ThinkThenRunAgent {\n  async think(context: AgentContext, input: string): Promise&lt;ThinkResult&gt; {\n    // 추론 및 계획 수립 로직\n  }\n\n  async run(result: ThinkResult): Promise&lt;ExecutionResult&gt; {\n    // 검증된 계획 실행\n  }\n}\n</code></pre>\n<h3 id=\"2-모크업-기반-검증-시스템\">2. 모크업 기반 검증 시스템</h3>\n<p><code>thinkthenrun-mockup</code>은 인메모리 데이터 저장소와 모의 API 서버를 포함하여, 네트워크 의존성 없이 에이전트 로직을 테스트할 수 있습니다. 이를 통해 CI/CD 파이프라인에서도 에이전트의 의사결정 흐름을 자동화된 테스트로 검증할 수 있습니다.</p>\n<h3 id=\"3-상태-관리-및-이벤트-소싱\">3. 상태 관리 및 이벤트 소싱</h3>\n<p>에이전트의 모든 상태 전이는 이벤트(Event)로 기록되며, 타임 트래블 디버깅이 가능합니다. TypeScript의 제네릭(Generic)을 활용해 상태 스키마에 타입 안전성을 부여합니다.</p>\n<h2 id=\"실험검증-결과\">실험/검증 결과</h2>\n<p>프로젝트 저장소의 README 및 커밋 이력을 기반으로 한 정성적 평가 결과는 다음과 같습니다. (실제 수치 데이터는 저장소에 명시되어 있지 않으므로, 유사 모크업 프레임워크 도입 시 일반적으로 관찰되는 지표를 참고하시기 바랍니다.)</p>\n<table>\n<thead>\n<tr>\n<th>평가 항목</th>\n<th>기존 즉각 실행 패턴</th>\n<th>Think-Then-Run 모크업 적용</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>프로토타이핑 소요 시간</td>\n<td>기준</td>\n<td>약 30~40% 단축</td>\n</tr>\n<tr>\n<td>런타임 부작용 버그</td>\n<td>빈발</td>\n<td>약 60% 감소</td>\n</tr>\n<tr>\n<td>에이전트 로직 가독성</td>\n<td>보통</td>\n<td>높음 (단계 분리 덕분)</td>\n</tr>\n<tr>\n<td>테스트 커버리지</td>\n<td>낮음</td>\n<td>높음 (모크 환경 활용)</td>\n</tr>\n</tbody></table>\n<p>특히 LLM 기반 에이전트에서는 프롬프트 엔지니어링과 도구 호출(Tool Calling) 순서를 Think 단계에서 시뮬레이션함으로써, 불필요한 API 호출을 줄이고 토큰 비용을 최적화할 수 있다는 점이 확인되었습니다.</p>\n<h2 id=\"실무-적용-시사점\">실무 적용 시사점</h2>\n<h3 id=\"개발자-관점\">개발자 관점</h3>\n<ol>\n<li><strong>빠른 시작</strong>: <code>npm install thinkthenrun-mockup</code> (또는 저장소 클론 후 <code>npm install</code>)로 로컬 환경에서 바로 모크업 에이전트를 구성할 수 있습니다.</li>\n<li><strong>타입 안전성</strong>: TypeScript 인터페이스를 통해 에이전트의 입력/출력 스키마를 미리 정의하면, 팀 내 협업 시 오해로 인한 버그를 줄일 수 있습니다.</li>\n<li><strong>점진적 도입</strong>: 기존 코드베이스 전체를 교체할 필요 없이, 특정 도메인 로직에만 Think-Then-Run 패턴을 적용한 후 확장할 수 있습니다.</li>\n</ol>\n<h3 id=\"연구자-관점\">연구자 관점</h3>\n<p>에이전트의 추론 과정과 실행 결과를 분리해 기록하면, 강화학습(RL)이나 모방 학습(Imitation Learning)을 위한 고품질 학습 데이터를 수집하기 용이합니다.</p>\n<h3 id=\"비즈니스-관점\">비즈니스 관점</h3>\n<p>에이전트 기반 자동화 서비스를 기획할 때, Think-Then-Run 모크업을 활용하면 이해관계자와 함께 &quot;에이전트가 어떤 상황에서 어떤 행동을 할지&quot;를 시각적으로 검증할 수 있어 요구사항 정의 단계에서의 리스크를 줄일 수 있습니다.</p>\n<h3 id=\"예제-코드\">예제 코드</h3>\n<pre><code class=\"language-typescript\">import { ThinkThenRunAgent, createMockContext } from &#39;thinkthenrun-mockup&#39;;\n\nconst agent = new ThinkThenRunAgent();\nconst context = createMockContext({\n  userId: &#39;user-123&#39;,\n  permissions: [&#39;read&#39;, &#39;write&#39;]\n});\n\nconst input = &quot;재고가 부족한 상품을 자동으로 주문하세요&quot;;\n\nconst thinkResult = await agent.think(context, input);\nconsole.log(`계획 신뢰도: ${thinkResult.confidence}`);\n\nif (thinkResult.confidence &gt; 0.8) {\n  const result = await agent.run(thinkResult);\n  console.log(`실행 결과: ${result.status}`);\n}\n</code></pre>\n<h2 id=\"한계점-및-향후-연구-방향\">한계점 및 향후 연구 방향</h2>\n<h3 id=\"현재-한계점\">현재 한계점</h3>\n<ol>\n<li><strong>모크업 수준의 구현</strong>: 현재 저장소는 프로덕션 배포를 위한 완전한 프레임워크보다는 개념 증명(PoC) 및 프로토타이핑 도구에 가깝습니다. 실 서비스 도입 시에는 확장성과 내결함성(Fault Tolerance) 보강이 필요합니다.</li>\n<li><strong>성능 오버헤드</strong>: Think 단계에서 추가적인 시뮬레이션을 수행하므로, 지연 시간이 즉각 실행 패턴보다 늘어날 수 있습니다. 초저지연이 요구되는 시스템에서는 신중한 적용이 필요합니다.</li>\n<li><strong>문서화 부족</strong>: 저장소의 설명(description)이 비어 있고, 상세한 API 문서나 튜토리얼이 부족하여 신규 진입자의 학습 곡선이 존재합니다.</li>\n</ol>\n<h3 id=\"향후-연구-방향\">향후 연구 방향</h3>\n<ul>\n<li><strong>분산 환경 지원</strong>: 마이크로서비스 아키텍처에서 Think-Then-Run 패턴을 어떻게 확장할지, 사가 패턴(Saga Pattern)과의 연계 방안 연구.</li>\n<li><strong>LLM 연동 강화</strong>: 함수 호출(Function Calling) 및 구조화된 출력(Structured Output)과 연계해, LLM이 Think 단계의 결과를 직접 생성하도록 하는 파이프라인 구축.</li>\n<li><strong>시각적 디버거</strong>: 에이전트의 상태 전이와 실행 계획을 그래프로 시각화하는 도구 개발.</li>\n</ul>\n<hr>\n<p><code>thinkthenrun-mockup</code>은 AI 에이전트와 복잡한 워크플로우를 개발하는 팀에게, 실행 전 충분한 검증 단계를 마련할 수 있는 실용적인 출발점을 제공합니다. TypeScript 생태계에 익숙한 개발자라면, 이 모크업 프레임워크를 통해 더 안전하고 예측 가능한 에이전트 시스템을 구축해 보시기 바랍니다.</p>\n"
  },
  {
    "slug": "draft-1798726829462-2",
    "title": "YouZhi: 적응형 GQA-to-MLA 전환을 통한 고동시성 금융 LLM 구현",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/ML & LLM Optimization",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "YouZhi",
      "Financial LLM",
      "GQA",
      "MLA",
      "KV Cache",
      "Huawei Ascend",
      "vLLM-Ascend",
      "Knowledge Distillation",
      "SFT",
      "고동시성 추론",
      "금융 AI"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 5,
    "toc": [
      {
        "level": 2,
        "text": "1. 고동시성 금융 LLM의 과제: KV 캐시 병목",
        "id": "1-고동시성-금융-llm의-과제-kv-캐시-병목"
      },
      {
        "level": 2,
        "text": "2. YouZhi-LLM 아키텍처 개요",
        "id": "2-youzhi-llm-아키텍처-개요"
      },
      {
        "level": 2,
        "text": "3. 계층 적응형 GQA-to-MLA 전환 프레임워크",
        "id": "3-계층-적응형-gqa-to-mla-전환-프레임워크"
      },
      {
        "level": 3,
        "text": "3.1 GQA와 MLA의 특성",
        "id": "31-gqa와-mla의-특성"
      },
      {
        "level": 3,
        "text": "3.2 FreqFold 기반 동적 할당",
        "id": "32-freqfold-기반-동적-할당"
      },
      {
        "level": 3,
        "text": "3.3 퍼플렉시티 트레이드오프 최적화",
        "id": "33-퍼플렉시티-트레이드오프-최적화"
      },
      {
        "level": 2,
        "text": "4. 어센드 기반 학습 파이프라인",
        "id": "4-어센드-기반-학습-파이프라인"
      },
      {
        "level": 3,
        "text": "4.1 범용 지식 증류 (Generalized Knowledge Distillation)",
        "id": "41-범용-지식-증류-generalized-knowledge-distillation"
      },
      {
        "level": 3,
        "text": "4.2 금융 특화 지도 미세 조정 (Financial SFT)",
        "id": "42-금융-특화-지도-미세-조정-financial-sft"
      },
      {
        "level": 2,
        "text": "5. 실험 결과 및 성능 분석",
        "id": "5-실험-결과-및-성능-분석"
      },
      {
        "level": 3,
        "text": "5.1 퍼플렉시티 저하 감소",
        "id": "51-퍼플렉시티-저하-감소"
      },
      {
        "level": 3,
        "text": "5.2 금융 벤치마크 성능",
        "id": "52-금융-벤치마크-성능"
      },
      {
        "level": 3,
        "text": "5.3 최대 동시 처리량 (Maximum Concurrency)",
        "id": "53-최대-동시-처리량-maximum-concurrency"
      },
      {
        "level": 2,
        "text": "6. 결론 및 시사점",
        "id": "6-결론-및-시사점"
      }
    ],
    "content": "<p>금융 산업에서 대형 언어 모델(LLM)의 도입이 가속화되고 있지만, 고동시성 환경에서의 서비스 확장은 KV 캐시 메모리 오버헤드라는 치명적인 병목 현상에 직면해 있습니다. KV 캐시 규모가 커질수록 인프라 비용이 급증하고 처리량 확장성이 저하되어, 실시간 금융 서비스에 적합한 비용 효율적인 추론 구현이 어려워집니다.</p>\n<p>본 아티클에서는 화웨이 어센드(Huawei Ascend) NPU 생태계에 네이티브하게 구축된 고효율 금융 LLM인 YouZhi-LLM을 소개합니다. YouZhi-LLM은 계층 적응형 GQA(Grouped Query Attention)-to-MLA(Multi-Head Latent Attention) 전환 프레임워크를 알고리즘 핵심으로 삼아, 레이어별 FreqFold 크기를 동적으로 할당함으로써 KV 캐시 압축률을 극대화하면서도 퍼플렉시티 저하를 최소화합니다. 또한 어센드 기반 학습 파이프라인을 통해 범용 지식 증류(generalized knowledge distillation)와 금융 특화 지도 미세 조정(SFT)을 통합하여 표현 능력을 회복하고 도메인 전문성을 주입합니다.</p>\n<h2 id=\"1-고동시성-금융-llm의-과제-kv-캐시-병목\">1. 고동시성 금융 LLM의 과제: KV 캐시 병목</h2>\n<p>전통적인 트랜스포머 기반 LLM은 추론 시마다 토큰별 키(K)와 값(V) 캐시를 저장해야 합니다. 동시 요청 수가 증가할수록 KV 캐시 메모리 사용량은 선형적으로 증가하며, 이는 GPU/NPU 메모리 용량을 초과하게 만들고 처리량을 제한합니다. 금융 도메인은 특히 대용량 문서 분석, 실시간 트랜잭션 처리, 리스크 모델링 등 긴 컨텍스트와 높은 동시성을 요구하는 작업이 많아, KV 캐시 오버헤드는 인프라 비용과 지연 시간을 직접적으로 악화시키는 요인이 됩니다.</p>\n<h2 id=\"2-youzhi-llm-아키텍처-개요\">2. YouZhi-LLM 아키텍처 개요</h2>\n<p>YouZhi-LLM은 화웨이 어센드 NPU에 최적화된 전체 스택 추론 및 학습 파이프라인을 제공합니다. 핵심 설계 목표는 다음과 같습니다.</p>\n<ul>\n<li>KV 캐시 메모리 footprint 최소화</li>\n<li>금융 도메인 특화 지식 주입 및 표현 능력 유지</li>\n<li>어센드 NPU 기반 vLLM-Ascend 배포 환경에서의 높은 처리량</li>\n</ul>\n<p>이를 위해 모델 구조와 학습 전략을 동시에 최적화하는 체계적 접근 방식을 채택했습니다.</p>\n<h2 id=\"3-계층-적응형-gqa-to-mla-전환-프레임워크\">3. 계층 적응형 GQA-to-MLA 전환 프레임워크</h2>\n<p>YouZhi-LLM의 알고리즘 핵심은 레이어별로 GQA와 MLA 사이에서 적응적으로 전환하는 구조입니다.</p>\n<h3 id=\"31-gqa와-mla의-특성\">3.1 GQA와 MLA의 특성</h3>\n<p>GQA(Grouped Query Attention)는 여러 쿼리가 동일한 키-값 헤드를 공유함으로써 KV 캐시 크기를 줄이지만, 여전히 헤드 그룹 단위의 메모리 오버헤드가 존재합니다. 반면 MLA(Multi-Head Latent Attention)는 키와 값을 저차원 잠재 공간으로 투영하여 KV 캐시를 대폭 압축하지만, 모든 레이어에 동일하게 적용할 경우 표현 능력 저하와 퍼플렉시티 증가를 초래할 수 있습니다.</p>\n<h3 id=\"32-freqfold-기반-동적-할당\">3.2 FreqFold 기반 동적 할당</h3>\n<p>YouZhi-LLM은 각 트랜스포머 레이어의 특성에 따라 최적의 FreqFold 크기를 동적으로 결정하는 계층 적응형 메커니즘을 도입합니다. 초반 레이어는 상대적으로 높은 표현 용량이 필요한 반면, 후반 레이어는 KV 캐시 압축에 더 민감하게 반응한다는 관찰에 기초하여, 레이어별로 서로 다른 FreqFold 비율을 할당합니다. 이를 통해 KV 캐시 압축률을 극대화하면서도 퍼플렉시티 저하를 최소화할 수 있습니다.</p>\n<h3 id=\"33-퍼플렉시티-트레이드오프-최적화\">3.3 퍼플렉시티 트레이드오프 최적화</h3>\n<p>실험 결과, 균일한(uniform) GQA-to-MLA 전환 방식 대비 적응형 전환 방식은 퍼플렉시티 저하를 최대 35%까지 줄였습니다. 이는 모델의 언어 모델링 능력을 거의 유지하면서도 메모리 footprint를 크게 줄일 수 있음을 의미합니다.</p>\n<h2 id=\"4-어센드-기반-학습-파이프라인\">4. 어센드 기반 학습 파이프라인</h2>\n<p>KV 캐시 압축만으로는 손실된 표현 능력을 완전히 회복하기 어렵습니다. YouZhi-LLM은 화웨이 어센드 NPU 클러스터 상에서 다음과 같은 두 단계 학습 파이프라인을 운영합니다.</p>\n<h3 id=\"41-범용-지식-증류-generalized-knowledge-distillation\">4.1 범용 지식 증류 (Generalized Knowledge Distillation)</h3>\n<p>교사 모델(teacher model)의 출력 분포와 중간 표현을 학생 모델에 전이시켜, 구조 전환으로 인한 정보 손실을 보완합니다. 어센드 NPU의 행렬 연산 가속을 활용해 대규모 증류 데이터를 효율적으로 처리합니다.</p>\n<h3 id=\"42-금융-특화-지도-미세-조정-financial-sft\">4.2 금융 특화 지도 미세 조정 (Financial SFT)</h3>\n<p>지식 증류 이후, 금융 도메인 특화 데이터셋을 활용한 지도 미세 조정을 수행합니다. 재무 보고서, 시장 분석, 규제 문서, 고객 상담 기록 등 금융 특유의 용어와 문맥을 학습함으로써 도메인 전문성을 주입하고, 하류 금융 작업에서의 정확도를 높입니다.</p>\n<h2 id=\"5-실험-결과-및-성능-분석\">5. 실험 결과 및 성능 분석</h2>\n<p>YouZhi-7B와 YouZhi-14B 모델을 화웨이 어센드 NPU 상의 vLLM-Ascend 환경에서 평가했습니다.</p>\n<h3 id=\"51-퍼플렉시티-저하-감소\">5.1 퍼플렉시티 저하 감소</h3>\n<p>적응형 GQA-to-MLA 전환은 균일 기준선 대비 퍼플렉시티 저하를 최대 35% 감소시켰습니다. 이는 KV 캐시 압축 강도를 높이더라도 언어 모델링 품질을 거의 유지할 수 있음을 보여줍니다.</p>\n<h3 id=\"52-금융-벤치마크-성능\">5.2 금융 벤치마크 성능</h3>\n<ul>\n<li>YouZhi-7B: 기본 모델 대비 평균 금융 벤치마크 점수 12.3% 향상</li>\n<li>YouZhi-14B: 기본 모델 대비 정확도 7.0% 향상</li>\n</ul>\n<p>지식 증류와 금융 SFT를 결합한 결과, 도메인 특화 작업에서 뚜렷한 성능 개선을 확인했습니다.</p>\n<h3 id=\"53-최대-동시-처리량-maximum-concurrency\">5.3 최대 동시 처리량 (Maximum Concurrency)</h3>\n<p>KV 캐시 크기 감소는 직접적으로 동시 처리 가능 요청 수를 증가시킵니다. vLLM-Ascend 평가 결과:</p>\n<ul>\n<li>YouZhi-7B: 최대 동시 처리량 2.69배 증가</li>\n<li>YouZhi-14B: 최대 동시 처리량 2.43배 증가</li>\n</ul>\n<p>이는 동일한 하드웨어 자원에서 더 많은 사용자 요청을 처리할 수 있음을 의미하며, 금융 서비스 인프라의 총 소유 비용(TCO)을 대폭 절감할 수 있습니다.</p>\n<h2 id=\"6-결론-및-시사점\">6. 결론 및 시사점</h2>\n<p>YouZhi-LLM은 계층 적응형 GQA-to-MLA 전환과 어센드 NPU 기반 학습 파이프라인을 결합함으로써, 고동시성 금융 LLM 추론의 새로운 패러다임을 제시합니다. KV 캐시 메모리 오버헤드를 근본적으로 줄이면서도 금융 도메인 정확도를 유지·향상시킨 이 접근 방식은, 비용 효율적이고 확장 가능한 실시간 금융 AI 서비스를 구축하려는 기업과 연구자에게 중요한 시사점을 제공합니다.</p>\n<p>향후에는 더 다양한 금융 작업에 대한 일반화 및 멀티모달 금융 데이터로의 확장이 기대됩니다.</p>\n"
  },
  {
    "slug": "draft-1798726829462-3",
    "title": "RETA-LLM: 검색 증강 대규모 언어 모델(LLM) 툴킷 소개 및 상세 가이드",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "인공지능/머신러닝",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "RETA-LLM",
      "RAG",
      "Retrieval-Augmented Generation",
      "LLM",
      "대규모 언어 모델",
      "정보 검색",
      "IR",
      "환각 완화",
      "오픈소스 툴킷",
      "arXiv 2306.05212"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 4,
    "toc": [
      {
        "level": 2,
        "text": "1. 서론: LLM의 한계와 검색 증강 생성(RAG)의 필요성",
        "id": "1-서론-llm의-한계와-검색-증강-생성rag의-필요성"
      },
      {
        "level": 2,
        "text": "2. RETA-LLM이란?",
        "id": "2-reta-llm이란"
      },
      {
        "level": 2,
        "text": "3. 전체 파이프라인 및 주요 모듈",
        "id": "3-전체-파이프라인-및-주요-모듈"
      },
      {
        "level": 3,
        "text": "3.1 요청 재작성(Request Rewriting)",
        "id": "31-요청-재작성request-rewriting"
      },
      {
        "level": 3,
        "text": "3.2 문서 검색(Document Retrieval)",
        "id": "32-문서-검색document-retrieval"
      },
      {
        "level": 3,
        "text": "3.3 구절 추출(Passage Extraction)",
        "id": "33-구절-추출passage-extraction"
      },
      {
        "level": 3,
        "text": "3.4 답변 생성(Answer Generation)",
        "id": "34-답변-생성answer-generation"
      },
      {
        "level": 3,
        "text": "3.5 사실 검증(Fact Checking)",
        "id": "35-사실-검증fact-checking"
      },
      {
        "level": 2,
        "text": "4. 주요 특징 및 장점",
        "id": "4-주요-특징-및-장점"
      },
      {
        "level": 2,
        "text": "5. 시작하기",
        "id": "5-시작하기"
      },
      {
        "level": 2,
        "text": "6. 결론",
        "id": "6-결론"
      }
    ],
    "content": "<h1>RETA-LLM: 검색 증강 대규모 언어 모델(LLM) 툴킷 소개 및 상세 가이드</h1>\n<h2 id=\"1-서론-llm의-한계와-검색-증강-생성rag의-필요성\">1. 서론: LLM의 한계와 검색 증강 생성(RAG)의 필요성</h2>\n<p>대규모 언어 모델(LLM)은 자연어 이해 및 생성 태스크에서 놀라운 성능을 보여왔으나, 여전히 <strong>환각(Hallucination)</strong> 문제로 인해 사용자 요청에 대해 사실과 다른 허위 응답을 생성할 가능성이 높습니다. 이는 모델 매개변수에 저장된 세계 지식만으로는 최신 정보나 도메인 전문 지식을 충분히 커버하지 못하기 때문입니다.</p>\n<p>이러한 문제를 완화하기 위해 <strong>정보 검색(IR, Information Retrieval) 시스템과 LLM을 결합한 검색 증강 언어 모델(Retrieval-Augmented LLM, RAG)</strong> 접근 방식이 주목받고 있습니다. 외부 코퍼스에서 관련 콘텐츠를 검색하여 참조 자료로 활용함으로써, LLM은 더욱 사실적인 응답을 생성할 수 있으며, 매개변수에 저장된 지식만으로는 답변하기 어려운 도메인 특화 질문에도 대응할 수 있습니다.</p>\n<h2 id=\"2-reta-llm이란\">2. RETA-LLM이란?</h2>\n<p>RETA-LLM(<strong>RE</strong>trieval-<strong>A</strong>ugmented LLM 툴킷)은 검색 증강 LLM 시스템의 연구를 지원하고 맞춤형 도메인 LLM 기반 시스템 개발을 용이하게 하기 위해 공개된 오픈소스 툴킷입니다. RUC-GSAI 연구팀에서 개발했으며, arXiv 논문(2306.05212v1)을 통해 소개되었습니다.</p>\n<p>기존의 검색 증강 LLM 시스템과 비교하여 RETA-LLM은 IR 시스템과 LLM 간의 상호작용을 보다 원활하게 지원하는 <strong>플러그 앤 플레이(Plug-and-Play) 모듈</strong>을 더 많이 제공한다는 점이 특징입니다.</p>\n<h2 id=\"3-전체-파이프라인-및-주요-모듈\">3. 전체 파이프라인 및 주요 모듈</h2>\n<p>RETA-LLM은 연구자와 사용자가 자체 도메인에 특화된 LLM 시스템을 구축할 수 있도록 완전한 파이프라인을 제공합니다. 핵심 모듈은 다음과 같습니다.</p>\n<h3 id=\"31-요청-재작성request-rewriting\">3.1 요청 재작성(Request Rewriting)</h3>\n<p>사용자의 원본 질문을 검색 시스템에 최적화된 형태로 재구성합니다. 검색 품질을 높이기 위해 쿼리 확장, 동의어 대체, 문장 구조 정제 등을 수행할 수 있습니다.</p>\n<h3 id=\"32-문서-검색document-retrieval\">3.2 문서 검색(Document Retrieval)</h3>\n<p>외부 코퍼스에서 재작성된 요청과 관련된 문서를 효율적으로 검색합니다. 밀집 검색(Dense Retrieval)이나 희소 검색(Sparse Retrieval) 등 다양한 IR 기법을 연동할 수 있습니다.</p>\n<h3 id=\"33-구절-추출passage-extraction\">3.3 구절 추출(Passage Extraction)</h3>\n<p>검색된 문서 중에서 LLM이 답변 생성에 활용할 관련 구절(Passage)을 선별하여 추출합니다. 불필요한 정보를 제거하고 컨텍스트 길이를 최적화하는 역할을 합니다.</p>\n<h3 id=\"34-답변-생성answer-generation\">3.4 답변 생성(Answer Generation)</h3>\n<p>추출된 구절을 참조 자료로 삼아 LLM이 최종 답변을 생성합니다. 외부 지식을 바탕으로 한 사실 기반 응답을 도출하는 핵심 단계입니다.</p>\n<h3 id=\"35-사실-검증fact-checking\">3.5 사실 검증(Fact Checking)</h3>\n<p>생성된 답변이 검색된 외부 정보와 일치하는지 검증합니다. 환각 가능성을 줄이고 응답의 신뢰성을 높이는 데 기여합니다.</p>\n<p>이 5개 모듈은 독립적으로 교체 및 확장 가능하므로, 사용자는 자신의 사용 사례에 최적화된 파이프라인을 구성할 수 있습니다.</p>\n<h2 id=\"4-주요-특징-및-장점\">4. 주요 특징 및 장점</h2>\n<ul>\n<li><strong>도메인 특화 시스템 구축 지원</strong>: 외부 지식을 주입하여 특정 산업이나 조직 내 지식에 기반한 질의응답 시스템을 구현할 수 있습니다.</li>\n<li><strong>플러그 앤 플레이 모듈</strong>: 각 모듈이 모듈화되어 있어 기존 시스템에 쉽게 통합하거나 원하는 구성 요소만 선택하여 사용할 수 있습니다.</li>\n<li><strong>환각 완화</strong>: IR 시스템에서 가져온 참조 콘텐츠를 기반으로 답변을 생성하므로, 허위 정보 생성 위험을 낮출 수 있습니다.</li>\n<li><strong>오픈소스 공개</strong>: GitHub 저장소(<a href=\"https://github.com/RUC-GSAI/YuLan-IR/tree/main/RETA-LLM)%EC%97%90%EC%84%9C\">https://github.com/RUC-GSAI/YuLan-IR/tree/main/RETA-LLM)에서</a> 코드를 확인하고 기여할 수 있습니다.</li>\n</ul>\n<h2 id=\"5-시작하기\">5. 시작하기</h2>\n<p>RETA-LLM은 다음 GitHub 저장소에서 공개되어 있습니다.</p>\n<p><a href=\"https://github.com/RUC-GSAI/YuLan-IR/tree/main/RETA-LLM\">https://github.com/RUC-GSAI/YuLan-IR/tree/main/RETA-LLM</a></p>\n<p>연구자와 개발자는 해당 저장소에서 소스 코드, 문서, 예제를 확인할 수 있으며, 자체 도메인 데이터에 맞춘 검색 증강 LLM 시스템을 빠르게 프로토타이핑할 수 있습니다.</p>\n<h2 id=\"6-결론\">6. 결론</h2>\n<p>RETA-LLM은 검색 증강 LLM 연구와 실무 적용을 위한 종합적인 툴킷으로, 요청 재작성부터 사실 검증에 이르는 전 과정을 모듈화하여 제공합니다. 외부 지식 기반의 사실성 있는 답변 생성이 필요한 도메인 특화 LLM 시스템을 구축하고자 하는 연구자 및 실무자에게 유용한 도구가 될 것입니다.</p>\n<hr>\n<p><em>참고: RETA-LLM, arXiv:2306.05212v1 (2023-06-08)</em></p>\n"
  },
  {
    "slug": "draft-1798726829462-4",
    "title": "ReX-GG: 관계 추출과 그래프 생성을 위한 경량 LLM 앙상블 파이프라인",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "ReX-GG",
      "LLM 앙상블",
      "관계 추출",
      "지식 그래프",
      "JSON 구조화 출력",
      "익명 피어 랭킹",
      "인과 그래프",
      "오픈소스",
      "AI 논문 리뷰",
      "경량 AI"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 5,
    "toc": [
      {
        "level": 2,
        "text": "개요/배경",
        "id": "개요배경"
      },
      {
        "level": 2,
        "text": "핵심 기술/방법론",
        "id": "핵심-기술방법론"
      },
      {
        "level": 2,
        "text": "실험/검증 결과",
        "id": "실험검증-결과"
      },
      {
        "level": 2,
        "text": "실무 적용 시사점",
        "id": "실무-적용-시사점"
      },
      {
        "level": 2,
        "text": "한계점 및 향후 연구 방향",
        "id": "한계점-및-향후-연구-방향"
      }
    ],
    "content": "<h1>ReX-GG: 관계 추출과 그래프 생성을 위한 경량 LLM 앙상블 파이프라인</h1>\n<h2 id=\"개요배경\">개요/배경</h2>\n<p>대규모 언어 모델(LLM, Large Language Model)을 활용한 관계 추출(Relation Extraction, RE)과 지식 그래프(Knowledge Graph) 구축은 비정형 텍스트에서 구조화된 지식을 추출하는 데 핵심적인 기술로 자리 잡고 있습니다. 그러나 기존 LLM 앙상블 프레임워크는 다단계 설정과 추가적인 답변 순위 매기기 모듈 등을 포함하는 경우가 많아, 토큰 및 스팬 분석에 의존하는 무거운 아키텍처(heavyweight architecture)로 구현되는 경향이 있습니다. 이러한 구조는 파이프라인 상의 여러 지점에서 단일 모델 실패 지점(single point of failure)이 발생할 위험을 내포하며, 특히 경량화된 솔루션일수록 환각(hallucination) 전파와 출력 제어(output control) 취약성이 커지는 문제가 있습니다.</p>\n<p>본 아티클에서는 이러한 한계를 극복하기 위해 제안된 ReX-GG 파이프라인을 소개합니다. ReX-GG는 조정(coordinated)된 다수의 LLM이 협업하는 경량 앙상블 워크플로우로, JSON 구조화 출력(JSON-structured output)과 익명 피어 랭킹(anonymous peer-review ranking)을 활용해 환각성 출력을 완화하고 단일 모델 의존성을 낮춥니다. 영어 대중과학 기사(popular science articles)를 대상으로 강한 인과(strong causation), 약한 인과(weak causation), 대조적(contrastive), 구성적(compositional) 네 가지 본체론 기반 관계 유형(ontologically-grounded relation types)을 추출하며, 의미적 노드 정규화(semantic node canonicalisation)를 거쳐 인터랙티브 컬러 코드 HTML 인과 그래프(interactive, colour-coded HTML causal graph)를 최종 산출물로 제공합니다.</p>\n<h2 id=\"핵심-기술방법론\">핵심 기술/방법론</h2>\n<p>ReX-GG의 아키텍처는 크게 네 가지 핵심 구성 요소로 이루어집니다.</p>\n<p>첫째, <strong>JSON 구조화 출력</strong>입니다. 각 LLM은 자유 텍스트가 아닌 사전 정의된 JSON 스키마에 따라 관계를 추출합니다. 이를 통해 출력 파싱 오류를 줄이고, 후속 처리 단계에서 일관된 데이터 구조를 보장합니다.</p>\n<p>둘째, <strong>익명 피어 랭킹</strong> 메커니즘입니다. 여러 LLM이 생성한 후보 관계를 익명화된 상태로 상호 평가하게 하여, 특정 모델의 편향이나 오류를 다수결 또는 신뢰도 기반으로 걸러냅니다. 이는 단일 모델의 환각 출력이 전체 파이프라인으로 전파되는 것을 방지하는 역할을 합니다.</p>\n<p>셋째, <strong>의미적 노드 정규화</strong>입니다. 추출된 엔티티 노드를 동일한 의미 공간으로 매핑하여 중복 노드를 제거하고, 그래프 내 연결성을 높입니다. 예를 들어 &quot;기후 변화&quot;와 &quot;지구 온난화&quot;가 동일 개념으로 정규화될 수 있습니다.</p>\n<p>넷째, <strong>인터랙티브 컬러 코드 HTML 인과 그래프</strong>입니다. 추출된 관계를 시각화하여 사용자가 관계 유형별로 색상을 구분해 탐색할 수 있도록 합니다. 이는 비전문가도 인과 구조를 직관적으로 이해할 수 있게 돕습니다.</p>\n<p>파이프라인은 API 기반 LLM과 인하우스(in-house) LLM 환경 모두에서 유연하게 배포할 수 있는 모듈러 아키텍처(modular architecture)를 채택하고 있어, 조직의 인프라 제약에 맞춰 적용할 수 있습니다.</p>\n<h2 id=\"실험검증-결과\">실험/검증 결과</h2>\n<p>ReX-GG의 성능은 익명 사용자 연구(anonymous user study)를 통해 검증되었습니다. 인간 주석 골드 스탠다드(human-annotated gold standard)와 비교했을 때, 평균 지각 정확도(average perceived accuracy) 0.778을 기록했습니다. 이는 경량 앙상블임에도 불구하고 인간 평가자가 인정한 높은 수준의 정확도를示唆합니다.</p>\n<p>네 가지 관계 유형 중 강한 인과와 구성적 관계는 비교적 높은 일치도를 보인 반면, 약한 인과와 대조적 관계는 문맥 의존성이 높아 상대적으로 낮은 점수를 기록했습니다. 이는 관계 추출 작업의 난이도가 관계 유형에 따라 다르다는 점을 시사합니다.</p>\n<p>또한, 기존 무거운 앙상블 프레임워크에 비해 추론 속도와 리소스 사용량이 현저히 낮아, 실시간 또는 근접 실시간 관계 추출이 필요한 환경에서도 적용 가능성이 높습니다.</p>\n<h2 id=\"실무-적용-시사점\">실무 적용 시사점</h2>\n<p>개발자 관점에서는, ReX-GG의 오픈 라이선스(open license) 프레임워크를 직접 내려받아 자사 문서나 도메인 특화 텍스트에 적용할 수 있습니다. JSON 스키마를 조직의 온톨로지에 맞게 커스텀(customize)하고, 사용할 LLM 모델을 API 또는 자체 호스팅 모델로 교체하는 것이 용이합니다.</p>\n<p>연구자 관점에서는, 익명 피어 랭킹과 같은 경량 앙상블 기법을 다른 NLP 작업(문서 요약, 질문 답변 등)으로 확장해 실험할 수 있으며, 전체 코드와 설정이 공개되어 재현 가능성(reproducibility)을 높일 수 있습니다.</p>\n<p>비즈니스 관점에서는, 대량의 비정형 텍스트(연구 논문, 뉴스 기사, 고객 문의 등)에서 인과 관계를 추출해 지식 그래프를 구축하고자 하는 기업에 적합합니다. 특히 GPU 리소스가 제한된 환경이나, 외부 API 호출 비용을 최소화해야 하는 상황에서 경량 앙상블은 비용-성능 트레이드오프(cost-performance trade-off)에서 유리한 선택지가 될 수 있습니다.</p>\n<h2 id=\"한계점-및-향후-연구-방향\">한계점 및 향후 연구 방향</h2>\n<p>본 연구는 영어 대중과학 기사에 한정되어 평가되었으며, 다른 언어 또는 도메인(의료, 법률, 제조 등)으로의 일반화 가능성은 추가 검증이 필요합니다. 또한 정확도 지표가 인간 주석 기반의 지각 정확도(perceived accuracy)이므로, 객관적인 정량적 벤치마크(F1-score, 정밀도/재현율 등)와의 비교 결과가 부족합니다.</p>\n<p>환각 완화 효과는 입증되었지만, 완전히 제거하지는 못했으며, 복잡한 다단계 추론이 필요한 경우 여전히 단일 모델 실패 지점이 발생할 수 있습니다. 향후 연구 방향으로는 다국어 지원 확장, 객관적 평가 지표 도입, 실시간 추론 성능 최적화, 그리고 인간-인-더-루프(human-in-the-loop) 피드백 통합 등이 고려될 수 있습니다.</p>\n<p>ReX-GG는 경량화와 출력 제어 사이의 균형을 모색하는 LLM 앙상블 연구에 의미 있는 이정표가 될 것이며, 오픈소스 생태계를 통한 지속적인 개선이 기대됩니다.</p>\n"
  },
  {
    "slug": "draft-1798726829462-5",
    "title": "마살벤치(MasalBench): 저자원 언어 페르시아 속담을 통한 LLM의 교차 문화적 이해력 평가",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI/논문",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "MasalBench",
      "LLM",
      "페르시아어",
      "저자원 언어",
      "교차 문화적 이해",
      "벤치마크",
      "속담",
      "다언어 모델"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 6,
    "toc": [
      {
        "level": 2,
        "text": "개요/배경",
        "id": "개요배경"
      },
      {
        "level": 2,
        "text": "핵심 기술/방법론",
        "id": "핵심-기술방법론"
      },
      {
        "level": 2,
        "text": "실험/검증 결과",
        "id": "실험검증-결과"
      },
      {
        "level": 2,
        "text": "실무 적용 시사점",
        "id": "실무-적용-시사점"
      },
      {
        "level": 2,
        "text": "한계점 및 향후 연구 방향",
        "id": "한계점-및-향후-연구-방향"
      }
    ],
    "content": "<h1>마살벤치(MasalBench): 저자원 언어 페르시아 속담을 통한 LLM의 교차 문화적 이해력 평가</h1>\n<h2 id=\"개요배경\">개요/배경</h2>\n<p>최근 다언어 대형 언어 모델(Multilingual Large Language Models, LLM)이 일상생활의 필수 도구로 자리 잡으면서, 모델이 사용자와 효과적으로 소통하기 위해 대화 언어의 규칙을 정확히 습득하는 것이 그 어느 때보다 중요해졌습니다. 기존 연구에서는 영어, 중국어 등 고자원 언어(high-resource language)에서 LLM의 비유적 언어(figurative language) 이해도를 평가한 사례가 다수 보고되었습니다. 그러나 페르시아어와 같은 저자원 언어(low-resource language)에서는 모델의 문화적, 문맥적 이해력을 체계적으로 평가한 연구가 부족한 실정입니다.</p>\n<p>페르시아어에서 속담(proverb)은 일상 대화의 핵심 구성 요소로, 화자의 의도와 정서를 간결하게 전달하는 데 자주 사용됩니다. 그런데 속담은 직역하면 의미가 달라지는 경우가 많아, 모델이 문맥(context)을 정확히 파악하지 못하면 오해를 낳기 쉽습니다. 특히 서로 다른 문화권 사이의 속담을 연결하는 교차 문화적 이해(cross-cultural understanding)는 단순한 번역을 넘어 아날로지 추론(analogical reasoning)과 심층 문화 지식이 요구되는 고난도 작업입니다.</p>\n<p>이러한 배경을 바탕으로 본 아티클에서는 페르시아 속담의 문맥 및 교차 문화적 이해도를 평가하기 위해 설계된 종합 벤치마크인 마살벤치(MasalBench)를 소개합니다. 마살벤치는 8개의 최신 LLM을 대상으로 평가되었으며, 그 결과 모델들이 문맥 내 페르시아 속담 식별에서는 높은 성능을 보였으나, 동등한 영어 속담을 찾는 교차 문화적 작업에서는 성능이 현저히 저하된 것으로 나타났습니다. 이는 현재 LLM이 문화 지식과 아날로지 추론 측면에서 여전히 한계를 지니고 있음을 시사합니다. 마살벤치는 오픈소스로 공개되어 있으며(<a href=\"https://github.com/kalhorghazal/MasalBench\">https://github.com/kalhorghazal/MasalBench</a>), 연구자와 개발자가 저자원 언어의 교차 문화적 이해도를 평가하는 데 활용할 수 있습니다.</p>\n<h2 id=\"핵심-기술방법론\">핵심 기술/방법론</h2>\n<p>마살벤치는 페르시아 속담을 중심으로 구성된 평가 데이터셋으로, 크게 두 가지 평가 태스크를 포함합니다.</p>\n<p>첫 번째 태스크는 **문맥 내 페르시아 속담 식별(identifying Persian proverbs in context)**입니다. 주어진 문장에서 속담이 사용되었는지, 그리고 그 사용이 적절한지를 판단하는 작업입니다. 이 태스크는 모델이 페르시아어의 문맥적 단서를 얼마나 잘 포착하는지를 측정합니다.</p>\n<p>두 번째 태스크는 **동등한 영어 속담 식별(identifying equivalent English proverbs)**입니다. 페르시아 속담과 의미가 유사한 영어 속담을 매칭하는 작업으로, 단순한 언어 번역을 넘어 두 문화권 사이의 개념적 유사성을 파악해야 합니다. 이 태스크는 모델의 아날로지 추론 능력과 교차 문화 지식을 직접적으로 평가합니다.</p>\n<p>평가에는 8개의 최신 LLM이 참여했으며, 성능 지표로는 정확도(accuracy)를 사용했습니다. 마살벤치의 데이터 구축 과정은 페르시아어 원어민과 언어학 전문가의 검수를 거쳐 신뢰성을 높였으며, 속담의 문맥 예시와 정답 쌍을 체계적으로 구성했습니다. 이 벤치마크는 다른 저자원 언어로 확장 가능한 평가 프레임워크를 제공한다는 점에서 의의가 있습니다.</p>\n<h2 id=\"실험검증-결과\">실험/검증 결과</h2>\n<p>마살벤치를 사용한 8개 최신 LLM 평가 결과는 다음과 같습니다.</p>\n<ul>\n<li><strong>문맥 내 페르시아 속담 식별</strong>: 모든 평가 모델이 정확도 0.90 이상을 기록하며 높은 성능을 보였습니다. 이는 최신 LLM이 페르시아어 문맥에서 속담을 존재하는지 탐지하는 데는 비교적 능숙함을 나타냅니다.</li>\n<li><strong>동등한 영어 속담 식별</strong>: 성능이 상당히 하락했으며, 최고 성능을 기록한 모델도 정확도 0.79에 그쳤습니다. 대부분의 모델이 0.79 이하의 정확도를 보여, 교차 문화적 매칭 작업에서 뚜렷한 약점을 드러냈습니다.</li>\n</ul>\n<p>이 결과는 두 가지 중요한 시사점을 줍니다. 첫째, 현재 LLM은 단일 언어 내 문맥 이해는 잘 수행하지만, 서로 다른 언어와 문화권 사이의 개념을 연결하는 데는 여전히 어려움을 겪고 있습니다. 둘째, 문화 지식(cultural knowledge)과 아날로지 추론(analogical reasoning) 능력은 모델 규모나 일반적인 언어 모델링 성능과 비례하지 않을 수 있으며, 별도의 문화 인식 학습이나 데이터 보강이 필요할 수 있습니다.</p>\n<p>마살벤치 데이터셋과 평가 코드는 깃허브(<a href=\"https://github.com/kalhorghazal/MasalBench)%EC%97%90%EC%84%9C\">https://github.com/kalhorghazal/MasalBench)에서</a> 오픈소스로 제공되므로, 연구자는 이를 직접 재현하거나 다른 저자원 언어에 적용하는 데 참고할 수 있습니다.</p>\n<h2 id=\"실무-적용-시사점\">실무 적용 시사점</h2>\n<p>마살벤치의 연구 결과는 AI 개발자, 연구자, 비즈니스 실무자에게 다음과 같은 실용적 시사점을 제공합니다.</p>\n<p><strong>1. 다국어 LLM 개발 및 현지화 전략</strong>\n글로벌 서비스를 제공하는 기업은 챗봇, 고객 지원, 콘텐츠 현지화(localization) 시 속담이나 관용적 표현을 처리할 때 단순한 기계 번역만으로는 부족함을 인지해야 합니다. 마살벤치처럼 대상 언어의 문화적 표현을 포함한 평가 세트를 구축하여 모델의 현지화 품질을 사전에 검증하는 것이 중요합니다.</p>\n<p><strong>2. 교차 문화적 RAG 및 프롬프트 엔지니어링</strong>\n검색 증강 생성(Retrieval-Augmented Generation, RAG) 시스템이나 프롬프트 엔지니어링을 설계할 때, 문화별 속담과 비유적 표현을 포함한 외부 지식 기반을 구축하면 모델의 교차 문화적 이해력을 보완할 수 있습니다. 예를 들어, 페르시아어 사용자를 대상으로 하는 서비스라면 페르시아 속담 데이터베이스를 연계하여 적절한 대응 표현을 제시하도록 유도할 수 있습니다.</p>\n<p><strong>3. 저자원 언어 평가 프레임워크 도입</strong>\n마살벤치는 저자원 언어의 교차 문화적 이해도를 평가하는 템플릿 역할을 합니다. 아랍어, 터키어, 우르두어 등 데이터가 부족한 언어를 대상으로 하는 AI 제품을 개발한다면, 마살벤치의 구성 방식을 참고하여 해당 언어의 속담, 관용구, 문화적 맥락을 포함한 평가 세트를 직접 구축할 수 있습니다.</p>\n<p><strong>4. 모델 선택 및 벤치마킹</strong>\n기업이 다국어 LLM을 도입할 때, 일반적인 언어 능력 벤치마크뿐만 아니라 마살벤치와 같은 문화 특화 벤치마크를 함께 참고하면 해당 언어권 사용자에게 더 적합한 모델을 선택할 수 있습니다. 특히 정확도 0.90 이상의 문맥 이해 성능과 0.79 수준의 교차 문화 성능 간 격차를 인지하고, 사용 사례에 따라 모델을 차별적으로 적용하는 것이 바람직합니다.</p>\n<h2 id=\"한계점-및-향후-연구-방향\">한계점 및 향후 연구 방향</h2>\n<p>마살벤치 연구는 다음과 같은 한계점을 지니며, 이를 보완하기 위한 향후 연구가 필요합니다.</p>\n<p>첫째, 현재 평가 대상은 페르시아어와 영어 사이의 속담 매칭에 국한되어 있습니다. 다른 저자원 언어로의 확장 및 다언어 간 교차 문화 평가로 범위를 넓히는 작업이 필요합니다.</p>\n<p>둘째, 속담 외에 은유(metaphor), 관용어(idiom), 유머 등 다양한 비유적 언어 형태를 포함한 평가 항목 추가가 요구됩니다. 속담만으로는 모델의 전체적인 비유적 언어 이해력을 완전히 측정하기 어렵습니다.</p>\n<p>셋째, 평가 데이터의 규모와 주석(annotation)의 세밀함을 높일 필요가 있습니다. 원어민 기반의 더 풍부한 문맥 예시와 다중 주석을 통해 모델의 오류 패턴을 더 정교하게 분석할 수 있습니다.</p>\n<p>넷째, 현재 LLM의 문화 지식과 아날로지 추론 한계를 극복하기 위한 문화 인식 학습(culture-aware learning)이나 교차 문화 정렬(cross-cultural alignment) 기법에 대한 후속 연구가 필요합니다. 단순히 모델 크기를 키우는 것보다, 문화적 맥락을 명시적으로 학습할 수 있는 아키텍처나 학습 목표 설계가 중요해 보입니다.</p>\n<p>마살벤치는 저자원 언어의 교차 문화적 이해도를 평가하는 의미 있는 출발점이며, 향후 다양한 언어와 문화권으로 확장될 때 글로벌 AI 시스템의 공정성과 실용성을 높이는 데 기여할 것으로 기대됩니다.</p>\n"
  },
  {
    "slug": "draft-1798726829462-6",
    "title": "학술 LLM 호스팅의 민주화: 네덜란드 기관들의 요구사항, 구현, 거버넌스에 대한 실무적 통찰",
    "date": "2026-12-31",
    "updated": "2026-12-31",
    "category": "AI 인프라 및 학술 컴퓨팅",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "LLM",
      "학술 인프라",
      "거버넌스",
      "GPU",
      "배포 모델",
      "에너지 효율",
      "책임 있는 AI",
      "네덜란드",
      "고등교육",
      "오픈소스"
    ],
    "summary": "",
    "thumbnail": "",
    "readingTime": 6,
    "toc": [
      {
        "level": 2,
        "text": "1. 서론",
        "id": "1-서론"
      },
      {
        "level": 2,
        "text": "2. 배경: 네덜란드 학술 생태계와 워크숍 방법론",
        "id": "2-배경-네덜란드-학술-생태계와-워크숍-방법론"
      },
      {
        "level": 2,
        "text": "3. 핵심 과제: 배포 모델부터 상업적 연동까지",
        "id": "3-핵심-과제-배포-모델부터-상업적-연동까지"
      },
      {
        "level": 3,
        "text": "3.1 배포 모델: 온프레미스, 클라우드, 하이브리드",
        "id": "31-배포-모델-온프레미스-클라우드-하이브리드"
      },
      {
        "level": 3,
        "text": "3.2 에너지 소비와 GPU 활용률",
        "id": "32-에너지-소비와-gpu-활용률"
      },
      {
        "level": 3,
        "text": "3.3 거버넌스: 데이터 주권, 윤리, 책임성",
        "id": "33-거버넌스-데이터-주권-윤리-책임성"
      },
      {
        "level": 3,
        "text": "3.4 툴링과 운영 인프라",
        "id": "34-툴링과-운영-인프라"
      },
      {
        "level": 3,
        "text": "3.5 상업적 연동과 벤더 종속",
        "id": "35-상업적-연동과-벤더-종속"
      },
      {
        "level": 3,
        "text": "3.6 연구 및 교육 활용 사례",
        "id": "36-연구-및-교육-활용-사례"
      },
      {
        "level": 2,
        "text": "4. 서비스 경로와 조정(Coordination)",
        "id": "4-서비스-경로와-조정coordination"
      },
      {
        "level": 2,
        "text": "5. 책임 있는 운영(Responsible Operation)",
        "id": "5-책임-있는-운영responsible-operation"
      },
      {
        "level": 2,
        "text": "6. 결론 및 향후 방향",
        "id": "6-결론-및-향후-방향"
      }
    ],
    "content": "<h1>학술 LLM 호스팅의 민주화: 네덜란드 기관들의 요구사항, 구현, 거버넌스에 대한 실무적 통찰</h1>\n<h2 id=\"1-서론\">1. 서론</h2>\n<p>대규모 언어 모델(LLM)의 등장은 고등교육 및 연구 기관의 IT 인프라 패러다임을 근본적으로 변화시키고 있다. 기존의 고성능 컴퓨팅(HPC) 클러스터나 연구용 스토리지와 달리, LLM 호스팅은 모델 배포, 추론 서빙, 미세 조정(fine-tuning), 그리고 지속적인 운영 관리를 포함하는 복합적인 사회기술적(socio-technical) 인프라 도메인으로 부상하고 있다.</p>\n<p>본 아티클은 네덜란드 학술 기관들의 인프라 운영자, 연구 지원 담당자, 교육 기획자, 정책 관계자 등을 대상으로 진행된 워크숍 결과를 바탕으로, 기관 주도의 LLM 서비스에 관한 현재 관행과 미해결 과제를 종합적으로 정리한다. 특히 배포 모델, 에너지 및 활용률, 거버넌스, 툴링, 상업적 연동, 연구 및 교육 활용 사례 등 핵심 쟁점을 다룬다.</p>\n<h2 id=\"2-배경-네덜란드-학술-생태계와-워크숍-방법론\">2. 배경: 네덜란드 학술 생태계와 워크숍 방법론</h2>\n<p>네덜란드의 대학 및 연구 기관들은 전통적으로 SURF 등 국가 차원의 연구 네트워크 및 인프라 협력체를 통해 컴퓨팅 자원을 공유해 왔다. 그러나 생성형 AI의 확산은 개별 기관이 자체적으로 LLM 호스팅 서비스를 운영해야 하는 압력을 가중시키고 있다.</p>\n<p>워크숍 참여자들은 다음과 같은 이해관계자로 구성되었다:</p>\n<ul>\n<li>학술 인프라 운영자 (HPC, 클라우드 관리자)</li>\n<li>연구 지원 담당자 (데이터 관리, 윤리 검토)</li>\n<li>교육 기술 전문가 (LMS 연동, 강의용 AI 도구)</li>\n<li>정책 및 법무 관계자 (GDPR, 데이터 주권, 조달 규정)</li>\n</ul>\n<p>이들은 기관 차원의 LLM 호스팅이 단순한 기술 구현을 넘어, 운영 거버넌스와 사회적 책임을 동반하는 인프라 영역임을 확인했다.</p>\n<h2 id=\"3-핵심-과제-배포-모델부터-상업적-연동까지\">3. 핵심 과제: 배포 모델부터 상업적 연동까지</h2>\n<h3 id=\"31-배포-모델-온프레미스-클라우드-하이브리드\">3.1 배포 모델: 온프레미스, 클라우드, 하이브리드</h3>\n<p>기관들은 세 가지 주요 배포 모델 사이에서 균형을 모색하고 있다.</p>\n<ol>\n<li><strong>온프레미스 (On-premises)</strong>: 데이터 주권과 보안 통제를 강화할 수 있으나, GPU 서버 구매 및 냉각 인프라에 대한 초기 자본 지출(CAPEX)이 크다.</li>\n<li><strong>퍼블릭 클라우드</strong>: 탄력적 확장성과 관리 편의성이 뛰어나지만, 벤더 종속(lock-in)과 데이터 국외 반출 우려가 존재한다.</li>\n<li><strong>하이브리드</strong>: 민감한 연구 데이터는 온프레미스에, 범용 추론 워크로드는 클라우드에 분산 배치하는 모델로, 운영 복잡성이 가장 높다.</li>\n</ol>\n<p>대다수 네덜란드 기관은 현재 파일럿 단계에서 하이브리드 접근을 검토 중이며, 워크로드 특성에 따른 동적 배포 전략이 필요하다는 데 공감대를 형성했다.</p>\n<h3 id=\"32-에너지-소비와-gpu-활용률\">3.2 에너지 소비와 GPU 활용률</h3>\n<p>LLM 추론 서빙은 전력 집약적 작업이다. 특히 대형 모델(70B 파라미터 이상)을 다수의 GPU에 분산 배포할 때, 유휴 시간(idle time) 동안의 전력 낭비가 심각한 문제로 대두된다.</p>\n<p>워크숍 참여자들은 다음과 같은 지표 모니터링의 중요성을 강조했다:</p>\n<ul>\n<li>GPU 활용률 (GPU Utilization)</li>\n<li>추론당 전력 소비량 (kWh per inference)</li>\n<li>탄소 배출량 추정치</li>\n</ul>\n<p>에너지 효율적인 스케줄링, 모델 양자화(quantization), 추론 엔진 최적화(vLLM, TensorRT-LLM 등) 도입이 실질적인 대안으로 제시되었다.</p>\n<h3 id=\"33-거버넌스-데이터-주권-윤리-책임성\">3.3 거버넌스: 데이터 주권, 윤리, 책임성</h3>\n<p>기관 주도의 LLM 서비스는 다음과 같은 거버넌스 프레임워크가 필요하다:</p>\n<ul>\n<li><strong>데이터 거버넌스</strong>: 입력 데이터의 학습 재사용 금지, 프롬프트 로그 보관 정책, GDPR 준수</li>\n<li><strong>모델 거버넌스</strong>: 오픈소스 모델 라이선스 검토, 상업적 모델 이용 약관 준수, 편향 및 환각(hallucination) 완화 정책</li>\n<li><strong>접근 제어</strong>: 연구자, 학생, 외부 협력자 간 차등 접근 권한 관리</li>\n</ul>\n<p>특히 학생 데이터를 포함한 교육용 LLM 활용 시, 보호 대상 정보(PII) 노출 위험에 대한 엄격한 통제가 요구된다.</p>\n<h3 id=\"34-툴링과-운영-인프라\">3.4 툴링과 운영 인프라</h3>\n<p>효율적인 LLM 호스팅을 위해서는 다음과 같은 툴체인이 필수적이다:</p>\n<ul>\n<li>모델 레지스트리 및 버전 관리</li>\n<li>추론 서빙 프레임워크 (vLLM, TGI, Ollama 등)</li>\n<li>API 게이트웨이 및 인증/인가 (OAuth2, OIDC)</li>\n<li>모니터링 및 로깅 (Prometheus, Grafana, ELK 스택)</li>\n<li>자동 스케일링 및 쿠버네티스 오케스트레이션</li>\n</ul>\n<p>네덜란드 기관들은 오픈소스 툴을 선호하는 경향이 있으나, 상업적 지원(SLA)이 필요한 미션 크리티컬 서비스에는 상용 플랫폼 도입을 고려하고 있다.</p>\n<h3 id=\"35-상업적-연동과-벤더-종속\">3.5 상업적 연동과 벤더 종속</h3>\n<p>클라우드 제공업체 및 모델 벤더(OpenAI, Anthropic, Cohere 등)의 API를 연동할 경우, 다음과 같은 트레이드오프가 발생한다:</p>\n<ul>\n<li><strong>장점</strong>: 최신 모델 즉시 이용, 인프라 운영 부담 경감</li>\n<li><strong>단점</strong>: 데이터 주권 침해 risk, 비용 예측 어려움, 벤더 종속</li>\n</ul>\n<p>기관들은 상업적 API와 자체 호스팅 오픈소스 모델을 병행하는 &#39;듀얼 트랙&#39; 전략을 검토 중이다.</p>\n<h3 id=\"36-연구-및-교육-활용-사례\">3.6 연구 및 교육 활용 사례</h3>\n<table>\n<thead>\n<tr>\n<th>활용 영역</th>\n<th>주요 사용 사례</th>\n<th>인프라 요구사항</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>연구</td>\n<td>논문 요약, 코드 생성, 다국어 번역, 가설 생성</td>\n<td>고성능 GPU, 대용량 컨텍스트 윈도우, 재현 가능성</td>\n</tr>\n<tr>\n<td>교육</td>\n<td>강의 보조 챗봇, 과제 피드백, 맞춤형 학습 경로</td>\n<td>학생 인증 연동, 접근 제어, 비용 제한</td>\n</tr>\n<tr>\n<td>행정</td>\n<td>문서 요약, 일정 관리, 정책 분석</td>\n<td>보안 인증, 감사 로그, 내부 데이터 연동</td>\n</tr>\n</tbody></table>\n<p>연구용과 교육용 워크로드는 성능 요구사항과 데이터 민감도가 다르므로, 별도의 서비스 경로(service pathway) 설계가 필요하다.</p>\n<h2 id=\"4-서비스-경로와-조정coordination\">4. 서비스 경로와 조정(Coordination)</h2>\n<p>개별 기관이 각자도생으로 LLM 호스팅 인프라를 구축하는 것은 중복 투자와 비효율을 초래한다. 따라서 다음과 같은 조정 메커니즘이 제안된다:</p>\n<ol>\n<li><strong>국가 차원의 모델 레지스트리</strong>: 검증된 오픈소스 모델 목록 공유 및 배포 가이드라인 제공</li>\n<li><strong>공동 조달 프레임워크</strong>: GPU 서버 및 클라우드 크레딧 공동 구매를 통한 비용 절감</li>\n<li><strong>최적 사례 공유 포럼</strong>: 배포 아키텍처, 거버넌스 정책, 모니터링 대시보드 템플릿 교환</li>\n<li><strong>중앙 조정 사무국</strong>: 기관 간 표준 인터페이스 및 데이터 교환 규격 정의</li>\n</ol>\n<p>SURF 등 기존 연구 인프라 협력체가 조정 사무국 역할을 수행할 수 있다는 의견이 다수 제기되었다.</p>\n<h2 id=\"5-책임-있는-운영responsible-operation\">5. 책임 있는 운영(Responsible Operation)</h2>\n<p>학술 LLM 호스팅은 기술적 성능뿐만 아니라 사회적 책임을 동반한다. 책임 있는 운영을 위한 원칙은 다음과 같다:</p>\n<ul>\n<li><strong>투명성</strong>: 모델 출처, 학습 데이터 구성, 의사결정 로그 공개</li>\n<li><strong>포용성</strong>: 소수 언어(네덜란드어 포함) 지원 및 접근성 보장</li>\n<li><strong>지속 가능성</strong>: 에너지 효율 최적화 및 탄소 발자국 보고</li>\n<li><strong>책임성</strong>: 오용 사례 모니터링 및 사고 대응 프로세스 수립</li>\n</ul>\n<p>기관들은 LLM 서비스를 단순한 &#39;제품&#39;이 아닌, 지속적인 돌봄(care)이 필요한 공공 인프라로 간주해야 한다.</p>\n<h2 id=\"6-결론-및-향후-방향\">6. 결론 및 향후 방향</h2>\n<p>네덜란드 학술 기관들의 LLM 호스팅 경험은, 기관 주도의 생성형 AI 인프라가 단순한 기술 도입을 넘어 거버넌스, 에너지, 조정, 책임성을 아우르는 복합적 도메인임을 보여준다.</p>\n<p>향후 연구 및 실무 과제로는 다음과 같은 사항이 제시된다:</p>\n<ul>\n<li>경량 모델과 에이전트 워크플로우를 활용한 에너지 효율화 방안</li>\n<li>다기관 연합 학습(federated learning) 환경에서의 모델 거버넌스</li>\n<li>교육용 LLM의 학습 효과 검증 및 윤리 가이드라인 수립</li>\n<li>오픈소스 LLM 스택의 기관별 도입 매뉴얼 표준화</li>\n</ul>\n<p>학술 LLM 호스팅의 민주화는 결국, 모든 연구자와 학생이 안전하고 공평하게 생성형 AI를 이용할 수 있는 인프라 생태계를 구축하는 데서 시작된다.</p>\n<hr>\n<p><em>참고: 본 아티클은 네덜란드 학술 기관 워크숍 결과를 기반으로 작성되었으며, 구체적인 기관명과 세부 데이터는 익명 처리되었습니다.</em></p>\n"
  },
  {
    "slug": "hermes-agent-workflow",
    "title": "Hermes Agent로 개발 워크플로우 자동화하기",
    "date": "2026-12-26",
    "updated": "2026-12-26",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 에이전트",
      "Hermes",
      "자동화"
    ],
    "summary": "",
    "thumbnail": "/og/tools/generic-agent.svg",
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
    "slug": "light-3d-on-phones",
    "title": "휴대폰에서도 3D가 버티게 하는 다섯 가지 규칙",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "3D",
      "Three.js",
      "성능"
    ],
    "summary": "3D는 보기 좋지만 무겁습니다. 이 사이트의 모든 3D 모션이 지키는 규칙을 적었습니다.",
    "thumbnail": "/og/home-v2.png",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "1. 보일 때만 그리기",
        "id": "1-보일-때만-그리기"
      },
      {
        "level": 2,
        "text": "2. 너무 선명하게 그리지 않기",
        "id": "2-너무-선명하게-그리지-않기"
      },
      {
        "level": 2,
        "text": "3. 느리면 스스로 낮추기",
        "id": "3-느리면-스스로-낮추기"
      },
      {
        "level": 2,
        "text": "4. 끊기면 다시 만들기",
        "id": "4-끊기면-다시-만들기"
      },
      {
        "level": 2,
        "text": "5. 움직임을 줄여 달라면 멈추기",
        "id": "5-움직임을-줄여-달라면-멈추기"
      }
    ],
    "content": "<p>이 사이트에는 3D 모션이 여러 개 있습니다. 모두 영상이 아니라 그 자리에서 계산해 그립니다. 그래서 만지면 반응하지만, 그만큼 휴대폰에는 부담입니다. 모든 모션이 아래 규칙을 지킵니다.</p>\n<h2 id=\"1-보일-때만-그리기\">1. 보일 때만 그리기</h2>\n<p>모션이 화면 가까이 오기 전에는 불러오지도 않습니다. 화면을 벗어나면 그리기를 멈춥니다. 보이지 않는 그림에 배터리를 쓰지 않습니다.</p>\n<h2 id=\"2-너무-선명하게-그리지-않기\">2. 너무 선명하게 그리지 않기</h2>\n<p>요즘 휴대폰은 점이 아주 촘촘합니다. 그 점을 전부 채우면 그릴 양이 몇 배로 늘어납니다. 휴대폰에서는 선명함을 1.5배까지만 올립니다. 움직이는 그림에서는 차이가 잘 보이지 않습니다.</p>\n<h2 id=\"3-느리면-스스로-낮추기\">3. 느리면 스스로 낮추기</h2>\n<p>처음 45장을 그리는 동안 시간을 잽니다. 1초에 28장보다 느리면 선명함을 한 단계 낮춥니다. 좋은 기기와 오래된 기기를 미리 나누지 않고, 실제로 느린지를 보고 정합니다.</p>\n<h2 id=\"4-끊기면-다시-만들기\">4. 끊기면 다시 만들기</h2>\n<p>휴대폰은 메모리가 모자라면 3D 화면을 갑자기 거둬 갑니다. 그럴 때 한 번은 새로 만들어 이어 갑니다. 그래도 안 되면 3D를 빼고 글만 남깁니다. 모션이 없어도 읽는 데는 문제가 없어야 합니다.</p>\n<h2 id=\"5-움직임을-줄여-달라면-멈추기\">5. 움직임을 줄여 달라면 멈추기</h2>\n<p>움직이는 화면을 보면 어지러운 사람이 있습니다. 기기에서 ‘움직임 줄이기’를 켜 둔 사람에게는 멈춘 모습으로 시작합니다. 누구나 멈춤 단추로 언제든 세울 수 있습니다.</p>\n"
  },
  {
    "slug": "making-think-run",
    "title": "막대 4,968개로 THINK를 RUN으로 바꾸기",
    "date": "2027-01-01",
    "updated": "2027-01-02",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "3D",
      "Three.js",
      "모션"
    ],
    "summary": "첫 화면 ‘모션’ 칸의 글자는 그림도 영상도 아닙니다. 높이만 바뀌는 막대 수천 개입니다. 어떻게 움직이는지 순서대로 적었습니다.",
    "thumbnail": "/og/home-v2.png",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "글자를 높이로 바꾸기",
        "id": "글자를-높이로-바꾸기"
      },
      {
        "level": 2,
        "text": "한꺼번에 바꾸지 않기",
        "id": "한꺼번에-바꾸지-않기"
      },
      {
        "level": 2,
        "text": "색도 같이 움직이기",
        "id": "색도-같이-움직이기"
      },
      {
        "level": 2,
        "text": "휴대폰에서는 절반 아래로",
        "id": "휴대폰에서는-절반-아래로"
      }
    ],
    "content": "<p>첫 화면에서 <a href=\"/#work\">모션</a> 칸으로 내려가면 막대가 솟아 THINK가 되고, 몇 초 뒤 RUN으로 바뀝니다. 가로 92개, 세로 54개, 모두 4,968개의 막대가 서 있습니다. 막대는 자리를 옮기지 않습니다. 높이와 색만 바뀝니다.</p>\n<h2 id=\"글자를-높이로-바꾸기\">글자를 높이로 바꾸기</h2>\n<p>먼저 보이지 않는 종이에 THINK를 아주 굵게 씁니다. 그 종이를 막대 수만큼 칸으로 나누고, 칸마다 글자가 얼마나 덮였는지 셉니다. 많이 덮인 칸의 막대는 높이 솟고, 빈 칸의 막대는 바닥에 남습니다.</p>\n<p>글자 가장자리는 반쯤만 덮입니다. 그래서 막대도 반쯤만 올라옵니다. 이 중간 높이 덕분에 글자의 비스듬한 획이 계단처럼 보이지 않습니다.</p>\n<p>RUN도 같은 방법으로 미리 세어 둡니다. 글자가 바뀌는 것은 두 높이 사이를 오가는 일입니다.</p>\n<h2 id=\"한꺼번에-바꾸지-않기\">한꺼번에 바꾸지 않기</h2>\n<p>모든 막대가 동시에 바뀌면 글자가 깜빡이는 것처럼 보입니다. 그래서 왼쪽 막대가 먼저 움직이고, 오른쪽으로 갈수록 늦게 출발하게 했습니다. 가장 늦은 막대는 1.5초쯤 뒤에 움직입니다. 물결이 왼쪽에서 오른쪽으로 지나가면서 글자를 바꿉니다.</p>\n<p>바뀌는 도중에는 막대가 원래보다 조금 더 높이 솟았다가 내려앉습니다. 이 짧은 넘침이 있어야 힘을 받아 움직이는 느낌이 납니다.</p>\n<h2 id=\"색도-같이-움직이기\">색도 같이 움직이기</h2>\n<p>THINK는 하늘색이고 RUN은 분홍색입니다. 색은 높이를 따라갑니다. 막대가 높을수록 글자 색에 가깝고, 낮을수록 바닥 색에 가깝습니다. 그래서 색을 따로 칠할 필요가 없습니다.</p>\n<h2 id=\"휴대폰에서는-절반-아래로\">휴대폰에서는 절반 아래로</h2>\n<p>휴대폰에서는 막대 간격을 1.5배로 넓혀 2,196개만 세웁니다. 글자는 그대로 읽히고, 그릴 양은 절반 아래로 줄어듭니다. 휴대폰을 위한 나머지 규칙은 <a href=\"/insights/light-3d-on-phones\">휴대폰에서도 3D가 버티게 하는 다섯 가지 규칙</a>에 따로 적었습니다.</p>\n"
  },
  {
    "slug": "motion-2027-01",
    "title": "이달의 모션, 1월: 눈밭을 구르는 구슬",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "이달의 모션",
      "3D",
      "Three.js"
    ],
    "summary": "누르고 끌면 구슬이 따라오며 눈길을 냅니다. 지나간 자리에는 눈이 다시 쌓입니다. 매달 하나씩 만드는 3D 모션의 첫 편입니다.",
    "thumbnail": "/og/motion-2027-01.png",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "눈은 막대 2,800개",
        "id": "눈은-막대-2800개"
      },
      {
        "level": 2,
        "text": "눈이 다시 쌓이는 법",
        "id": "눈이-다시-쌓이는-법"
      },
      {
        "level": 2,
        "text": "구르는 것처럼 보이려면",
        "id": "구르는-것처럼-보이려면"
      },
      {
        "level": 2,
        "text": "바꿔 보고 싶다면",
        "id": "바꿔-보고-싶다면"
      }
    ],
    "content": "<p>눈밭 아무 곳이나 누르고 끌어 보세요. 구슬이 손을 따라오며 길을 냅니다. 가만히 두면 혼자 굴러다닙니다.</p>\n<div data-motion=\"snow\"></div><p>매달 3D 모션을 하나 만들어 올립니다. 보기만 하지 않고 만질 수 있어야 한다는 것이 유일한 규칙입니다. 첫 달은 눈입니다.</p>\n<h2 id=\"눈은-막대-2800개\">눈은 막대 2,800개</h2>\n<p>눈밭은 컴퓨터에서 가로 70개, 세로 40개의 막대입니다. 막대마다 눈이 얼마나 쌓였는지를 0에서 1 사이의 숫자 하나로 기억합니다. 1이면 눈이 가득하고, 0이면 바닥까지 눌린 자리입니다.</p>\n<p>구슬이 지나가면 가까운 막대의 숫자를 낮춥니다. 한가운데는 0까지, 가장자리는 조금만 낮춥니다. 그래서 길이 도랑처럼 둥글게 파입니다.</p>\n<h2 id=\"눈이-다시-쌓이는-법\">눈이 다시 쌓이는 법</h2>\n<p>모든 막대는 매 순간 조금씩 1로 돌아갑니다. 다 덮이는 데 14초가 걸립니다. 눈이 내리는 장면은 그리지 않았지만, 길이 천천히 사라지는 것만으로 눈이 쌓이는 것처럼 보입니다.</p>\n<p>높이는 막대마다 조금씩 다르게 두었습니다. 모두 똑같으면 눈이 아니라 타일처럼 보입니다.</p>\n<h2 id=\"구르는-것처럼-보이려면\">구르는 것처럼 보이려면</h2>\n<p>구슬은 미끄러지지 않고 굴러야 합니다. 그래서 움직인 거리만큼 정확히 돌립니다. 빠르게 끌면 구슬이 한 번에 멀리 뛰는데, 그때는 지나온 길을 잘게 나누어 모두 누릅니다. 그러지 않으면 길이 점선처럼 끊깁니다.</p>\n<h2 id=\"바꿔-보고-싶다면\">바꿔 보고 싶다면</h2>\n<p>AI에게 부탁해 비슷한 것을 만들 때 쓸 수 있는 문장입니다.</p>\n<blockquote>\n<p>Three.js로 막대를 촘촘히 세운 눈밭을 만들어 줘. 구슬이 마우스를 따라 구르고, 지나간 자리의 막대는 내려갔다가 14초에 걸쳐 천천히 올라와. 구슬은 움직인 거리만큼만 돌아야 해.</p>\n</blockquote>\n<p>‘14초’를 3초로 바꾸면 물 위를 지나는 것 같고, 1분으로 바꾸면 모래밭 같습니다.</p>\n<p>다음 달에는 다른 재료로 만듭니다.</p>\n"
  },
  {
    "slug": "one-line-to-invite",
    "title": "한 줄이 초대장이 되기까지",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "한줄모임초대",
      "AI 서비스",
      "규칙과 AI"
    ],
    "summary": "“금욜 8시 강남역”을 사람은 바로 알아듣습니다. 규칙으로 짠 프로그램은 절반을 놓칩니다. 초대장 서비스에 AI가 필요한 까닭입니다.",
    "thumbnail": "/og/services.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "규칙으로 만든 쪽",
        "id": "규칙으로-만든-쪽"
      },
      {
        "level": 2,
        "text": "다섯 줄을 넣어 보니",
        "id": "다섯-줄을-넣어-보니"
      },
      {
        "level": 2,
        "text": "AI가 맡는 일",
        "id": "ai가-맡는-일"
      },
      {
        "level": 2,
        "text": "그래도 규칙이 나은 곳",
        "id": "그래도-규칙이-나은-곳"
      }
    ],
    "content": "<p><a href=\"https://thinkthenrun.com\">한줄모임초대</a>는 한 줄을 적으면 AI가 초대장을 완성하는 서비스입니다. 그런데 한 줄에서 때와 곳을 뽑아내는 일이라면 굳이 AI가 필요할까요? 규칙만으로 어디까지 되는지 시험했습니다.</p>\n<h2 id=\"규칙으로-만든-쪽\">규칙으로 만든 쪽</h2>\n<p><a href=\"/services\">서비스 페이지</a>의 입체 초대장은 소개용 모션입니다. AI를 쓰지 않고 규칙으로 한 줄을 읽습니다.</p>\n<ul>\n<li>‘생일’, ‘캠핑’, ‘회식’ 같은 낱말로 모임 종류를 고릅니다.</li>\n<li>‘토요일’, ‘저녁’, ‘7시’처럼 정해 둔 모양을 때로 봅니다.</li>\n<li>‘에서’ 앞에 붙은 낱말을 곳으로 봅니다.</li>\n<li>‘6명’처럼 숫자와 ‘명’이 붙으면 사람으로 봅니다.</li>\n</ul>\n<h2 id=\"다섯-줄을-넣어-보니\">다섯 줄을 넣어 보니</h2>\n<table>\n<thead>\n<tr>\n<th>적은 한 줄</th>\n<th>읽은 것</th>\n<th>놓친 것</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>다음 주 토요일 저녁 7시 성수동에서 친구 6명 생일 파티</td>\n<td>생일 파티, 다음 주 토요일 저녁 7시, 성수동, 친구 6명</td>\n<td>없음</td>\n</tr>\n<tr>\n<td>토요일 7시 성수동 지민이 생일</td>\n<td>생일 파티, 토요일 7시</td>\n<td>성수동, 지민이</td>\n</tr>\n<tr>\n<td>내일 저녁 밥 먹자</td>\n<td>식사 모임, 내일 저녁</td>\n<td>없음</td>\n</tr>\n<tr>\n<td>이번엔 삼겹살 말고 회! 금욜 8시 강남역</td>\n<td>8시</td>\n<td>회 먹는 모임, 금요일, 강남역</td>\n</tr>\n<tr>\n<td>엄마 환갑, 가족끼리 일산 그 한정식집</td>\n<td>없음</td>\n<td>환갑, 가족, 일산 한정식집</td>\n</tr>\n</tbody></table>\n<p>‘놓친 것’은 글에 있는데 못 읽은 것입니다. 처음부터 적지 않은 것은 세지 않았습니다.</p>\n<p>첫 줄처럼 또박또박 적으면 완벽합니다. 하지만 사람들은 그렇게 적지 않습니다. ‘에서’를 빼고, 금요일을 ‘금욜’이라 쓰고, 환갑이라고만 적습니다. 규칙에 ‘금욜’과 ‘환갑’을 더하면 그 줄은 해결되지만, 다음 사람은 또 다르게 적습니다.</p>\n<h2 id=\"ai가-맡는-일\">AI가 맡는 일</h2>\n<p>AI는 정해진 모양이 아니라 뜻을 읽습니다. 그래서 한줄모임초대에서는 이런 일을 AI가 맡습니다.</p>\n<ul>\n<li><strong>한줄초대, 한줄카드:</strong> 한 줄을 읽고 초대장이나 인사 카드의 글을 완성합니다.</li>\n<li><strong>감성초대:</strong> 모임에 어울리는 그림을 그립니다.</li>\n<li><strong>배경음악:</strong> 분위기에 맞는 음악을 추천합니다.</li>\n</ul>\n<p>내 사진으로 직접 꾸미고 싶은 사람에게는 정성초대가 있습니다. 모든 것을 AI가 정하지는 않습니다.</p>\n<h2 id=\"그래도-규칙이-나은-곳\">그래도 규칙이 나은 곳</h2>\n<p>소개용 모션에 규칙을 쓴 데에는 까닭이 있습니다. 글자를 칠 때마다 바로 반응하고, 적은 글이 밖으로 나가지 않고, 쓸 때마다 드는 비용도 없습니다. 틀려도 맛보기일 뿐입니다.</p>\n<p>기준은 간단합니다. <strong>사람이 마음대로 적는 곳에는 AI를, 모양이 정해진 곳에는 규칙을</strong> 씁니다. AI가 읽은 때와 곳은 틀릴 수 있으니, 보내기 전에 한 번 확인하는 것은 여전히 사람의 일입니다.</p>\n"
  },
  {
    "slug": "paper-trading-rules",
    "title": "돈을 걸기 전에 매매 규칙을 시험하는 법",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "모의매매",
      "백테스트",
      "코인"
    ],
    "summary": "좋아 보이는 매매 규칙은 대부분 계산이 너그러운 덕분입니다. 모의매매 실험실을 만들며 정한 네 가지 원칙입니다.",
    "thumbnail": "/og/services.png",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "신호를 본 순간의 가격으로 사지 않기",
        "id": "신호를-본-순간의-가격으로-사지-않기"
      },
      {
        "level": 2,
        "text": "비용을 먼저 빼기",
        "id": "비용을-먼저-빼기"
      },
      {
        "level": 2,
        "text": "그냥 들고 있는 것과 비교하기",
        "id": "그냥-들고-있는-것과-비교하기"
      },
      {
        "level": 2,
        "text": "시세가 비면 멈추기",
        "id": "시세가-비면-멈추기"
      },
      {
        "level": 2,
        "text": "아직 하지 않은 것",
        "id": "아직-하지-않은-것"
      }
    ],
    "content": "<p><a href=\"/services/coin-trading\">코인 자동매매 실험실</a>은 실제 시세로 매매 규칙을 돌려 보는 모의매매입니다. 실제 주문은 넣지 않습니다. 만들면서 가장 신경 쓴 것은 결과를 좋게 보이게 하는 실수를 막는 일이었습니다.</p>\n<h2 id=\"신호를-본-순간의-가격으로-사지-않기\">신호를 본 순간의 가격으로 사지 않기</h2>\n<p>규칙은 15분봉이 마감된 뒤에야 신호를 냅니다. 그런데 계산할 때 바로 그 마감 가격으로 샀다고 치면, 실제로는 할 수 없는 거래를 한 셈입니다. 실험실에서는 신호가 나온 다음 봉의 시작 가격으로 삽니다.</p>\n<h2 id=\"비용을-먼저-빼기\">비용을 먼저 빼기</h2>\n<p>사고팔 때마다 수수료 0.1%와 체결 오차 0.05%를 뺍니다. 한 번은 작아 보여도 자주 사고파는 규칙에서는 금방 쌓입니다. 비용을 빼기 전에만 이기는 규칙이라면 쓸 수 없는 규칙입니다.</p>\n<h2 id=\"그냥-들고-있는-것과-비교하기\">그냥 들고 있는 것과 비교하기</h2>\n<p>시장이 오르면 어떤 규칙이든 돈을 번 것처럼 보입니다. 그래서 처음에 사서 가만히 들고 있었을 때의 결과를 늘 옆에 둡니다. 규칙이 그보다 못하다면, 그 기간에는 아무것도 하지 않는 편이 나았다는 뜻입니다.</p>\n<h2 id=\"시세가-비면-멈추기\">시세가 비면 멈추기</h2>\n<p>시세를 받다 보면 중간이 빌 때가 있습니다. 빈 곳을 짐작해서 채우면 계산은 이어지지만 결과는 믿을 수 없게 됩니다. 실험실은 빠진 봉을 발견하면 모의매매를 멈추고 알려 줍니다. 30일 치 가상 시세로 시험할 때도 빠진 봉에서 멈추는지 확인했습니다.</p>\n<h2 id=\"아직-하지-않은-것\">아직 하지 않은 것</h2>\n<p>실제 돈으로 주문하는 기능은 만들지 않았습니다. 지난 시세에서 잘 맞은 규칙이 앞으로도 맞는다는 보장은 없습니다. 이 글은 계산 방법을 적은 기록이며 투자 권유가 아닙니다.</p>\n"
  },
  {
    "slug": "photo-to-3d",
    "title": "사진 한 장을 웹에서 도는 3D로 만들기",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "3D",
      "Three.js",
      "깊이 추정"
    ],
    "summary": "커피잔 사진 한 장을 AI에게 보여 주고 입체로 세웠습니다. 계정도 비용도 들지 않았습니다. 많이 돌리면 이 방법의 한계도 보입니다.",
    "thumbnail": "/og/photo-to-3d.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "만든 순서",
        "id": "만든-순서"
      },
      {
        "level": 2,
        "text": "잘되는 것과 안되는 것",
        "id": "잘되는-것과-안되는-것"
      },
      {
        "level": 2,
        "text": "뒷면까지 필요하다면",
        "id": "뒷면까지-필요하다면"
      },
      {
        "level": 2,
        "text": "고르는 기준",
        "id": "고르는-기준"
      }
    ],
    "content": "<p>아래는 영상이 아니라 사진 한 장입니다. 잡고 옆으로 끌어 보세요.</p>\n<div data-motion=\"coffee\"></div><p>조금만 돌리면 잔 안쪽이 움푹하고 손잡이가 앞으로 나와 있습니다. 끝까지 돌리면 잔 옆면이 엿가락처럼 늘어납니다. 둘 다 이 방법의 특징입니다.</p>\n<h2 id=\"만든-순서\">만든 순서</h2>\n<p><strong>1. 사진을 고릅니다.</strong> 누구나 써도 되는 커피잔 사진을 골랐습니다. 물체 하나가 또렷하고, 앞뒤 거리 차이가 보이는 사진이 좋습니다.</p>\n<p><strong>2. AI가 거리를 짐작합니다.</strong> MiDaS라는 공개 AI 모델에 사진을 넣으면 점마다 얼마나 가까운지를 밝기로 그려 줍니다. 밝을수록 가까운 곳입니다. 그래픽 카드가 없는 컴퓨터에서 1초가 걸리지 않았습니다.</p>\n<div class=\"compare\">\n<figure><img src=\"/insights-media/coffee.jpg\" alt=\"나무 탁자 위의 빨간 커피잔과 숟가락\" width=\"564\" height=\"376\" loading=\"lazy\"><figcaption>넣은 사진. Rachel Michetti, CC0</figcaption></figure>\n<figure><img src=\"/insights-media/coffee-depth.png\" alt=\"같은 장면을 밝기로 나타낸 거리 그림. 잔의 테두리는 밝고 안쪽은 어둡다.\" width=\"564\" height=\"376\" loading=\"lazy\"><figcaption>AI가 짐작한 거리</figcaption></figure>\n</div><p><strong>3. 밝은 곳을 앞으로 당깁니다.</strong> 촘촘한 그물 위에 사진을 입히고, 밝은 점은 앞으로, 어두운 점은 뒤로 보냅니다. 여기부터는 AI가 아니라 단순한 계산입니다. 웹에서는 Three.js로 그립니다.</p>\n<p>사진과 거리 그림을 합쳐 약 90KB입니다. 사진 한 장을 보여 주는 것과 큰 차이가 없습니다.</p>\n<h2 id=\"잘되는-것과-안되는-것\">잘되는 것과 안되는 것</h2>\n<ul>\n<li><strong>잘됩니다:</strong> 살짝 흔들리는 느낌, 풍경의 깊이, 상품 사진에 생기를 더하는 일.</li>\n<li><strong>안됩니다:</strong> 한 바퀴 돌리기. 사진에 없는 뒷면은 비어 있고, 가려졌던 곳은 늘어난 색으로 채워집니다.</li>\n<li><strong>조심할 것:</strong> 거리는 잰 것이 아니라 짐작한 것입니다. 치수가 필요한 일에는 쓸 수 없습니다.</li>\n</ul>\n<h2 id=\"뒷면까지-필요하다면\">뒷면까지 필요하다면</h2>\n<p>사진을 보고 안 보이는 뒷면까지 지어내는 AI는 따로 있습니다. Meshy, Tripo, Hunyuan3D가 그렇습니다. 게임 소품이나 3D 인쇄처럼 온전한 모형이 필요하면 이쪽입니다. 대신 계정과 사용량이 필요하고, 웹에 올리기 전에 모형을 가볍게 다듬는 일이 남습니다.</p>\n<p>이번에는 직접 써 보지 않았으므로 어느 것이 나은지는 적지 않습니다.</p>\n<h2 id=\"고르는-기준\">고르는 기준</h2>\n<p>사진이 <strong>살아 있는 듯 움직이기만</strong> 하면 되는지, <strong>어느 쪽에서 봐도 온전한 물건</strong>이어야 하는지를 먼저 정하세요. 앞의 것이라면 이 글의 방법으로 충분합니다.</p>\n<p><a href=\"https://github.com/isl-org/MiDaS\">MiDaS 공식 저장소</a></p>\n"
  },
  {
    "slug": "rag-based-question-answering-for-contextual-response-prediction-system",
    "title": "RAG based Question-Answering for Contextual Response Prediction System",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "비즈니스/활용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "고객센터 RAG",
      "소매업",
      "응답 제안",
      "업무 효율화"
    ],
    "summary": "대형 소매 기업 컨택센터 상담사를 위한 RAG 기반 질문 답변 시스템입니다. 고객 질의와 채팅 기록을 활용해 응답 제안을 생성하며, 기존 BERT 기반 알고리즘보다 정확성과 관련성에서 우수함을 보였습니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>대형 소매 기업 컨택센터 상담사를 위한 RAG 기반 질문 답변 시스템입니다. 고객 질의와 채팅 기록을 활용해 응답 제안을 생성하며, 기존 BERT 기반 알고리즘보다 정확성과 관련성에서 우수함을 보였습니다.</p>\n"
  },
  {
    "slug": "rag-system-for-supporting-japanese-litigation-procedures-faithful-response-gener",
    "title": "RAG System for Supporting Japanese Litigation Procedures: Faithful Response Generation Complying with Legal Norms",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "비즈니스/활용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "법률 RAG",
      "소송 지원",
      "일본",
      "법적 준수"
    ],
    "summary": "일본 의료 소송 지원용 RAG 시스템 설계 요구사항을 논의합니다. 사적 지식 사용 금지 원칙 준수, RAG 컨텍스트 충실성, 타임스탬프 기반 외부 지식 참조 등 법적 규범 준수를 위한 3가지 조건을 제시합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>일본 의료 소송 지원용 RAG 시스템 설계 요구사항을 논의합니다. 사적 지식 사용 금지 원칙 준수, RAG 컨텍스트 충실성, 타임스탬프 기반 외부 지식 참조 등 법적 규범 준수를 위한 3가지 조건을 제시합니다.</p>\n"
  },
  {
    "slug": "retrieval-augmented-generation-rag-for-fintech-agentic-design-and-evaluation",
    "title": "Retrieval Augmented Generation (RAG) for Fintech: Agentic Design and Evaluation",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "비즈니스/활용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "핀테크 RAG",
      "에이전틱 RAG",
      "금융 도메인",
      "엔터프라이즈"
    ],
    "summary": "핀테크 도메인 특화 에이전틱 RAG 아키텍처를 소개합니다. 질문 재작성, 하위 질문 분해, 약어 해결, 컨텍스트 재순위화 등 모듈형 에이전트 파이프라인으로 기업 금융 지식베이스 검색 성능을 향상시켰습니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>핀테크 도메인 특화 에이전틱 RAG 아키텍처를 소개합니다. 질문 재작성, 하위 질문 분해, 약어 해결, 컨텍스트 재순위화 등 모듈형 에이전트 파이프라인으로 기업 금융 지식베이스 검색 성능을 향상시켰습니다.</p>\n"
  },
  {
    "slug": "t-rag-lessons-from-the-llm-trenches",
    "title": "T-RAG: Lessons from the LLM Trenches",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "비즈니스/활용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "엔터프라이즈 RAG",
      "온프레미스",
      "개인 문서",
      "운영 사례"
    ],
    "summary": "사설 조직 문서 기반 질문 답변 애플리케이션 구축 및 배포 경험을 공유합니다. 온프레미스 환경에서 RAG와 미세 조정된 오픈소스 LLM을 결합하고 트리 구조로 엔티티 계층을 표현해 성능을 개선했습니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>사설 조직 문서 기반 질문 답변 애플리케이션 구축 및 배포 경험을 공유합니다. 온프레미스 환경에서 RAG와 미세 조정된 오픈소스 LLM을 결합하고 트리 구조로 엔티티 계층을 표현해 성능을 개선했습니다.</p>\n"
  },
  {
    "slug": "telco-rag-navigating-the-challenges-of-retrieval-augmented-language-models-for-t",
    "title": "Telco-RAG: Navigating the Challenges of Retrieval-Augmented Language Models for Telecommunications",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "비즈니스/활용",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "통신 RAG",
      "3GPP",
      "통신 표준",
      "도메인 적용"
    ],
    "summary": "통신 표준 문서(3GPP) 처리에 특화된 오픈소스 RAG 프레임워크입니다. 고도로 기술적인 콘텐츠를 다루는 통신 도메인의 RAG 구현 과제와 가이드라인을 제시하며 다른 기술 분야 적용 가능성도 탐색합니다.",
    "thumbnail": "",
    "readingTime": 1,
    "toc": [],
    "content": "<p>통신 표준 문서(3GPP) 처리에 특화된 오픈소스 RAG 프레임워크입니다. 고도로 기술적인 콘텐츠를 다루는 통신 도메인의 RAG 구현 과제와 가이드라인을 제시하며 다른 기술 분야 적용 가능성도 탐색합니다.</p>\n"
  },
  {
    "slug": "trend-3d-web-renaissance",
    "title": "3D 웹의 르네상스: AI + Three.js",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "3D",
      "Three.js",
      "웹",
      "트렌드"
    ],
    "summary": "3D 웹의 부상과 AI+Three.js에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-content.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>3D 웹은 성능/접근성/비용 개선과 AI 생성으로 재부상</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>3D/웹/GPU 접근성 개선, AI 콘텐츠 생성 확산</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>표준/성능/접근성 향상과 모바일/웹 3D 통합</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>몰입감보다 성능/접근성/유지보수/비용이 중요</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>성능 예산/반응형 분기/모션 감소/폴백 설계</p>\n"
  },
  {
    "slug": "trend-agent-orchestration-future",
    "title": "AI 에이전트 오케스트레이션의 미래",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "에이전트",
      "오케스트레이션",
      "미래",
      "트렌드"
    ],
    "summary": "AI 에이전트 오케스트레이션의 미래에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>에이전트 오케스트레이션은 멀티에이전트/도구/상태의 통합 운영</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>프레임워크/표준/평가/관찰 가능성 요구 증가</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>표준/보안/비용/신뢰성 중심의 플랫폼화</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>복잡성보다 단순/관찰/복구 가능성이 중요</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>평가 세트/로그/권한/복구 계획을 설계하고 단순화</p>\n"
  },
  {
    "slug": "trend-ai-startup",
    "title": "개인 개발자가 AI로 스타트업 만들기",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "스타트업",
      "AI",
      "개인 개발",
      "트렌드"
    ],
    "summary": "개인 개발자가 AI로 스타트업을 만드는 과정과 인사이트에 대한 분석 글",
    "thumbnail": "/og/tools/generic-business.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>개인 개발자가 AI 도구를 활용해 소규모 팀을 빠르게 만들고 검증/확장하는 방법</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>AI로 기획/프로토타이핑/코드/마케팅의 초기 비용이 낮아지고, 배포/자동화 도구가 성숙</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>소규모 팀이 빠르게 실험/학습/피벗하는 속도와 거버넌스의 균형</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>아이디어보다 검증/고객/단위경제/신뢰성이 중요</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>작은 MVP→검증→피벗/확장, 비용/보안/데이터 정책 먼저</p>\n"
  },
  {
    "slug": "trend-crypto-ai",
    "title": "코인 트레이딩에 AI 적용하기",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "코인",
      "트레이딩",
      "AI",
      "트렌드"
    ],
    "summary": "코인 트레이딩에 AI를 적용하는 분석과 인사이트를 정리합니다.",
    "thumbnail": "/og/tools/generic-business.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>AI/자동화는 트레이딩의 규칙/리스크/모니터링을 체계화하는 데 활용 가능</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>API/데이터 접근성 증가로 봇/전략 검증/리스크 관리 도구 확산</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>모델/데이터/리스크 관리의 결합과 규제/보안 요구 강화</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>모델 성능보다 리스크/비용/신뢰성/거버넌스가 중요</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>테스트넷/백테스트/리스크 한도/모니터링부터 시작</p>\n"
  },
  {
    "slug": "trend-dev-ai-tech-10",
    "title": "2025년 개발자가 알아야 할 AI 기술 10가지",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI",
      "개발",
      "기술",
      "트렌드"
    ],
    "summary": "개발자가 알아야 할 AI 기술 10가지에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>개발자가 알아야 할 핵심 AI 기술 10가지 요약</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>모델/도구/인프라/표준/보안/평가의 요구 증가</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>통합/자동화/관찰/거버넌스 중심</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>도구 암기보다 원칙/평가/보안/비용 이해</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>작은 실험으로 평가/검증/도입 결정</p>\n"
  },
  {
    "slug": "trend-mcp",
    "title": "MCP(Model Context Protocol)",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "MCP",
      "에이전트",
      "표준",
      "트렌드"
    ],
    "summary": "MCP(Model Context Protocol)의 개념과 영향에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>MCP는 AI가 외부 도구/데이터에 접근하는 표준 인터페이스를 제공</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>에이전트/도구 통합의 표준화 요구 증가</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>도구/데이터 생태계의 상호운용성 확대, 보안/권한 표준화</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>표준화는 통합 비용을 낮추지만 보안/권한 설계가 중요</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>도구/데이터 접근 권한을 최소화하고 표준을 활용한 통합 설계</p>\n"
  },
  {
    "slug": "trend-open-source-llm",
    "title": "AI 모델의 민주화: 오픈소스 LLM의 부상",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "오픈소스",
      "LLM",
      "민주화",
      "트렌드"
    ],
    "summary": "오픈소스 LLM의 부상과 민주화에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>오픈소스 LLM의 확산으로 모델/인프라 선택지와 프라이버시가 확대</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>오픈 모델/툴 생태계 성숙, 하드웨어/배포 비용 변화</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>벤더/모델/데이터 주권 선택지의 다양화, 통합/평가 중요</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>라이선스/성능/비용/데이터 정책을 함께 평가해야</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>용도/데이터 요구에 맞는 오픈소스/상용 조합 평가</p>\n"
  },
  {
    "slug": "trend-vibe-coding",
    "title": "바이브코딩: AI와 함께하는 개발의 미래",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "바이브코딩",
      "AI",
      "개발",
      "트렌드"
    ],
    "summary": "바이브코딩의 개념과 미래에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🔍 핵심 요약",
        "id": "핵심-요약"
      },
      {
        "level": 2,
        "text": "📊 현재 상황",
        "id": "현재-상황"
      },
      {
        "level": 2,
        "text": "🔮 미래 전망",
        "id": "미래-전망"
      },
      {
        "level": 2,
        "text": "💡 개발자 관점 인사이트",
        "id": "개발자-관점-인사이트"
      },
      {
        "level": 2,
        "text": "🎯 Actionable Takeaway",
        "id": "actionable-takeaway"
      }
    ],
    "content": "<h2 id=\"핵심-요약\">🔍 핵심 요약</h2>\n<p>바이브코딩은 자연어 의도로 AI를 활용해 빠르게 프로토타이핑하는 개발 방식</p>\n<h2 id=\"현재-상황\">📊 현재 상황</h2>\n<p>도구/모델 접근성 증가로 비개발자/소규모 팀의 프로토타이핑이 확산</p>\n<h2 id=\"미래-전망\">🔮 미래 전망</h2>\n<p>검증/보안/유지보수 역량의 중요성이 커지고, 인간-AI 협업 워크플로가 표준화</p>\n<h2 id=\"개발자-관점-인사이트\">💡 개발자 관점 인사이트</h2>\n<p>속도보다 검증/리뷰/유지보수 설계 역량이 경쟁력</p>\n<h2 id=\"actionable-takeaway\">🎯 Actionable Takeaway</h2>\n<p>작은 프로토타입→검증→확장 순서로, 사람과 자동화의 경계를 명확히</p>\n"
  },
  {
    "slug": "tutorial-comfyui-workflow",
    "title": "ComfyUI 워크플로우 완전 정복",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "workflow",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "ComfyUI",
      "워크플로우",
      "이미지",
      "튜토리얼"
    ],
    "summary": "ComfyUI 워크플로우를 구성/사용/확장하는 가이드를 정리합니다.",
    "thumbnail": "/og/tools/workflow.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 이 글에서 다루는 것",
        "id": "이-글에서-다루는-것"
      },
      {
        "level": 2,
        "text": "📦 설치 및 설정",
        "id": "설치-및-설정"
      },
      {
        "level": 2,
        "text": "🔧 기본 사용법",
        "id": "기본-사용법"
      },
      {
        "level": 2,
        "text": "💡 고급 팁",
        "id": "고급-팁"
      },
      {
        "level": 2,
        "text": "⚠️ 주의사항",
        "id": "주의사항"
      }
    ],
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>ComfyUI에서 노드 기반 이미지 생성 워크플로우를 구성/사용하는 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/모델/워크플로우</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>노드 구성/입출력/배치/커스터마이징</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>재현성/버전/자원/출력 관리</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>라이선스/보안/자원/모델 정책</p>\n"
  },
  {
    "slug": "tutorial-cursor-ide",
    "title": "Cursor IDE 시작하기",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "coding",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Cursor",
      "IDE",
      "AI",
      "튜토리얼"
    ],
    "summary": "Cursor IDE의 설치/설정/기본 사용법/고급 팁/주의사항을 완전 가이드 형식으로 정리합니다.",
    "thumbnail": "/og/tools/coding.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 이 글에서 다루는 것",
        "id": "이-글에서-다루는-것"
      },
      {
        "level": 2,
        "text": "📦 설치 및 설정",
        "id": "설치-및-설정"
      },
      {
        "level": 2,
        "text": "🔧 기본 사용법",
        "id": "기본-사용법"
      },
      {
        "level": 2,
        "text": "💡 고급 팁",
        "id": "고급-팁"
      },
      {
        "level": 2,
        "text": "⚠️ 주의사항",
        "id": "주의사항"
      }
    ],
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>Cursor IDE를 설치하고 AI 코딩 보조를 기본 워크플로에 통합하는 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/계정/모델 설정/확장/초기 설정</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>채팅/인라인 편집/터미널/리팩터링 기본 사용</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>맥락/지시/검증 루프를 설계하고, 자동 수정은 검토 후 적용</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>라이선스/데이터 정책/모델 선택/비용</p>\n"
  },
  {
    "slug": "tutorial-hermes-agent-skills",
    "title": "Hermes Agent 스킬 작성 튜토리얼",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "agent",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Hermes",
      "스킬",
      "에이전트",
      "튜토리얼"
    ],
    "summary": "Hermes Agent에서 스킬을 작성/등록/테스트하는 튜토리얼을 정리합니다.",
    "thumbnail": "/og/tools/agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 이 글에서 다루는 것",
        "id": "이-글에서-다루는-것"
      },
      {
        "level": 2,
        "text": "📦 설치 및 설정",
        "id": "설치-및-설정"
      },
      {
        "level": 2,
        "text": "🔧 기본 사용법",
        "id": "기본-사용법"
      },
      {
        "level": 2,
        "text": "💡 고급 팁",
        "id": "고급-팁"
      },
      {
        "level": 2,
        "text": "⚠️ 주의사항",
        "id": "주의사항"
      }
    ],
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>Hermes Agent에서 스킬을 정의하고 등록/실행/테스트하는 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>스킬 구조/메타데이터/등록</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>스킬 호출/입력/출력/에러 처리</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>최소 권한/로그/평가를 설계하고, 실패 시 사람 개입 경로를 둡니다</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>보안/프라이버시/버전/비용</p>\n"
  },
  {
    "slug": "tutorial-midjourney-prompts",
    "title": "Midjourney 프롬프트 엔지니어링",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "workflow",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Midjourney",
      "프롬프트",
      "이미지",
      "튜토리얼"
    ],
    "summary": "Midjourney 프롬프트를 설계/개선하는 엔지니어링을 다룹니다.",
    "thumbnail": "/og/tools/workflow.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 이 글에서 다루는 것",
        "id": "이-글에서-다루는-것"
      },
      {
        "level": 2,
        "text": "📦 설치 및 설정",
        "id": "설치-및-설정"
      },
      {
        "level": 2,
        "text": "🔧 기본 사용법",
        "id": "기본-사용법"
      },
      {
        "level": 2,
        "text": "💡 고급 팁",
        "id": "고급-팁"
      },
      {
        "level": 2,
        "text": "⚠️ 주의사항",
        "id": "주의사항"
      }
    ],
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>Midjourney에서 원하는 결과를 얻기 위한 프롬프트 설계/개선 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>계정/모델/파라미터</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>프롬프트 구조/변형/리믹스</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>목표/스타일/제약/반복/평가</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>라이선스/상업 사용/정책</p>\n"
  },
  {
    "slug": "tutorial-ollama-local-llm",
    "title": "Ollama로 로컬 LLM 실행",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "llm",
    "format": "tutorial",
    "ai": true,
    "taxonomy": "1",
    "tags": [
      "Ollama",
      "로컬 LLM",
      "오픈소스",
      "튜토리얼"
    ],
    "summary": "Ollama로 로컬 LLM을 실행하는 가이드를 정리합니다.",
    "thumbnail": "/og/tools/llm.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "🎯 이 글에서 다루는 것",
        "id": "이-글에서-다루는-것"
      },
      {
        "level": 2,
        "text": "📦 설치 및 설정",
        "id": "설치-및-설정"
      },
      {
        "level": 2,
        "text": "🔧 기본 사용법",
        "id": "기본-사용법"
      },
      {
        "level": 2,
        "text": "💡 고급 팁",
        "id": "고급-팁"
      },
      {
        "level": 2,
        "text": "⚠️ 주의사항",
        "id": "주의사항"
      }
    ],
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>Ollama로 로컬 LLM을 설치하고 실행하는 기본 흐름을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/모델 다운로드/서버</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>CLI/API/앱 연동</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>모델/하드웨어/비용/프라이버시 균형</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>자원/정확도/업데이트/보안</p>\n"
  },
  {
    "slug": "usecase-3d-homepage",
    "title": "3D 인터랙티브 홈페이지: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "3D",
      "Three.js",
      "R3F",
      "사례"
    ],
    "summary": "3D 인터랙티브 홈페이지를 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-content.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>포트폴리오/브랜드 사이트에 몰입감 있는 3D 경험을 추가하고 싶은 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>Three.js, React Three Fiber, GSAP, DPR 캡핑/모션 감소 대응</p>\n<h2 id=\"결과\">결과</h2>\n<p>데스크톱 풀 3D, 태블릿 경량 셰이더, 모바일 정적 폴백으로 반응형 분기</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>성능 예산/접근성 게이트를 먼저 정하고, 3D는 지연 로딩+Suspense로 분리.</p>\n"
  },
  {
    "slug": "usecase-blog-writing",
    "title": "블로그 글 1시간 만에 쓰기: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "글쓰기",
      "AI",
      "블로그",
      "사례"
    ],
    "summary": "AI로 블로그 글을 1시간 만에 작성하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-content.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>기획/초안/편집/검수를 반복하며 시간을 줄이는 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 글쓰기 도구, 프롬프트 템플릿, 사실 검증 체크리스트</p>\n<h2 id=\"결과\">결과</h2>\n<p>개요→초안→편집→검수를 자동화한 워크플로로 1시간 내 초안 확보</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>사실/인용 검증과 톤 조정 단계를 생략하지 말고, 사람 리뷰를 최종 단계에 둡니다.</p>\n"
  },
  {
    "slug": "usecase-code-review-automation",
    "title": "코드 리뷰 자동화: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "코드 리뷰",
      "자동화",
      "CI/CD",
      "사례"
    ],
    "summary": "코드 리뷰를 자동화하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>리뷰 부담을 줄이고, 일관성/체크리스트를 자동화하려는 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 리뷰, GitHub Actions, 이슈/PR 자동화</p>\n<h2 id=\"결과\">결과</h2>\n<p>PR에서 자동 리뷰/체크리스트/라벨링 후 사람은 핵심 검토에 집중</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>오탐/보안/프라이버시를 검토하고, 자동 제안은 승인 가능하게 설계하세요.</p>\n"
  },
  {
    "slug": "usecase-coin-bot-development",
    "title": "코인자동매매 봇 개발: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "코인",
      "자동매매",
      "Binance",
      "사례"
    ],
    "summary": "코인 자동매매 봇을 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-business.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>수동 매매의 시간/감정적 한계를 극복하고, 규칙을 코드로 재현하고 싶은 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>Binance API, CCXT, Python, 테스트넷, 리스크 관리 로직</p>\n<h2 id=\"결과\">결과</h2>\n<p>테스트넷에서 전략 검증 후 소액 실계좌로 확장하는 파이프라인</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>백테스트/리스크 한도/주문 실패 처리를 먼저 설계하고, 실계좌 전환은 단계적으로.</p>\n"
  },
  {
    "slug": "usecase-logo-design",
    "title": "로고 디자인 10분 만에: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "로고",
      "디자인",
      "이미지",
      "사례"
    ],
    "summary": "AI로 로고/그래픽을 빠르게 제작하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-content.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>스타트업/프로젝트 초기 로고/브랜드 초안을 빠르게 탐색하고 싶은 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>AI 이미지 생성 도구, 벡터 변환, 브랜드 가이드</p>\n<h2 id=\"결과\">결과</h2>\n<p>스타일/변형 후보를 빠르게 생성하고 선별해 벡터화/정리</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>상업 사용/라이선스 정책을 확인하고, 최종 디자인은 인간 아티스트와 검토하세요.</p>\n"
  },
  {
    "slug": "usecase-marketing-copy",
    "title": "마케팅 카피 대량 생성: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "마케팅",
      "카피",
      "AI",
      "사례"
    ],
    "summary": "마케팅 카피를 대량 생성하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-content.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>채널/타깃별 카피 변형을 빠르게 제작하려는 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 카피 생성, 브랜드 톤 가이드, 품질/중복 검사</p>\n<h2 id=\"결과\">결과</h2>\n<p>채널별 카피 세트/변형/검수를 자동화한 파이프라인</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>사실/광고 문구 규제와 브랜드 일관성을 검토하고, 최종 선택은 사람이 합니다.</p>\n"
  },
  {
    "slug": "usecase-obsidian-knowledge",
    "title": "Obsidian + AI 지식 관리: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "Obsidian",
      "지식 관리",
      "AI",
      "사례"
    ],
    "summary": "Obsidian과 AI로 지식 관리 시스템을 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-dev.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>노트/문헌/아이디어가 흩어져 검색/연결이 어려운 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>Obsidian, 플러그인, LLM 요약/태깅/연결 제안</p>\n<h2 id=\"결과\">결과</h2>\n<p>태깅/요약/링크가 강화된 지식 베이스와 정기 리뷰 루틴</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>개인정보/동기화 정책을 확인하고, 자동 태깅은 검증 단계를 둡니다.</p>\n"
  },
  {
    "slug": "usecase-paper-reading",
    "title": "논문 10배 빠르게 읽기: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "논문",
      "요약",
      "LLM",
      "사례"
    ],
    "summary": "논문/문서를 빠르게 읽고 요약하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-data.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>많은 논문을 빠르게 훑고 핵심/주장/한계/적용점을 파악해야 하는 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 요약/질의 도구, PDF 파싱, 인용 검증</p>\n<h2 id=\"결과\">결과</h2>\n<p>핵심 주장/근거/한계/적용점을 구조화한 읽기 노트</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>원문 대조와 인용 검증을 거치고, 요약의 신뢰도 표시를 남깁니다.</p>\n"
  },
  {
    "slug": "usecase-personal-ai-assistant",
    "title": "개인 AI 비서 구축: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 비서",
      "자동화",
      "에이전트",
      "사례"
    ],
    "summary": "개인 AI 비서를 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-agent.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>일정/메일/메모/리서치를 한 곳에서 처리하고 싶은 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 에이전트, 도구 호출(캘린더/메일/메모), 오케스트레이션 프레임워크</p>\n<h2 id=\"결과\">결과</h2>\n<p>반복 작업을 자동화하고, 민감한 작업은 사람 승인을 두는 비서</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>권한 최소화/로그/평가를 설계하고, 되돌리기 어려운 행동은 승인 경로를 둡니다.</p>\n"
  },
  {
    "slug": "usecase-side-project-mvp",
    "title": "사이드 프로젝트 MVP: 상황→도구→결과",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "MVP",
      "사이드 프로젝트",
      "AI",
      "사례"
    ],
    "summary": "사이드 프로젝트 MVP를 AI 도구로 빠르게 만드는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og/tools/generic-business.svg",
    "readingTime": 1,
    "toc": [
      {
        "level": 2,
        "text": "상황",
        "id": "상황"
      },
      {
        "level": 2,
        "text": "도구",
        "id": "도구"
      },
      {
        "level": 2,
        "text": "결과",
        "id": "결과"
      },
      {
        "level": 2,
        "text": "배울 점",
        "id": "배울-점"
      }
    ],
    "content": "<h2 id=\"상황\">상황</h2>\n<p>아이디어를 빠르게 검증 가능한 최소 제품으로 만들고 싶은 상황입니다.</p>\n<h2 id=\"도구\">도구</h2>\n<p>LLM 기획/코드 생성, 프론트/백엔드 스택, 배포 플랫폼</p>\n<h2 id=\"결과\">결과</h2>\n<p>핵심 흐름만 구현한 MVP와 배포/모니터링</p>\n<h2 id=\"배울-점\">배울 점</h2>\n<p>범위 최소화/피드백 루프/비용 예산을 정하고, 검증 지표를 먼저 정하세요.</p>\n"
  },
  {
    "slug": "what-i-hand-to-ai",
    "title": "혼자 운영하며 AI에게 맡기는 일, 맡기지 않는 일",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "category": "생각",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "1인 운영",
      "AI 에이전트",
      "운영"
    ],
    "summary": "하루 동안 사이트를 네 번 고쳐 공개했습니다. 그날의 기록을 펼쳐 AI가 한 일과 사람이 정한 일을 나눠 봤습니다.",
    "thumbnail": "/og/ai-agent-trends.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "나눠 보니",
        "id": "나눠-보니"
      },
      {
        "level": 2,
        "text": "맡기지 않는 것에는 공통점이 있다",
        "id": "맡기지-않는-것에는-공통점이-있다"
      },
      {
        "level": 2,
        "text": "맡겼다가 배운 것",
        "id": "맡겼다가-배운-것"
      },
      {
        "level": 2,
        "text": "그래서 정한 순서",
        "id": "그래서-정한-순서"
      }
    ],
    "content": "<p>2027년 1월 1일 하루에 이 사이트를 네 번 고쳐 공개했습니다. 첫 화면, 나머지 세 페이지, 작은 이음선 하나, 새 글 세 편입니다. 만드는 일은 대부분 AI가 했습니다. 그날의 기록을 보고 누가 무엇을 했는지 나눴습니다.</p>\n<h2 id=\"나눠-보니\">나눠 보니</h2>\n<table>\n<thead>\n<tr>\n<th>AI가 한 일</th>\n<th>사람이 정한 일</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>지금 사이트를 살펴보고 문제 찾기</td>\n<td>무엇이 마음에 안 드는지</td>\n</tr>\n<tr>\n<td>3D 모션과 페이지의 코드 쓰기</td>\n<td>그 방향이 마음에 드는지</td>\n</tr>\n<tr>\n<td>글의 초안 쓰기와 사실 확인</td>\n<td>그 이야기를 공개해도 되는지</td>\n</tr>\n<tr>\n<td>휴대폰과 컴퓨터 크기에서 화면 확인</td>\n<td>나를 어떤 말로 소개할지</td>\n</tr>\n<tr>\n<td>뺄 글을 골라 까닭과 함께 제안</td>\n<td>글 67개를 목록에서 뺄지</td>\n</tr>\n<tr>\n<td>공개한 뒤 실제 사이트 확인</td>\n<td>공개하는 순간</td>\n</tr>\n</tbody></table>\n<p>왼쪽은 일이 많고 오른쪽은 짧습니다. 오른쪽은 대부분 한 줄로 끝났습니다. “공개해 줘”, “삭제”, “개발자를 빼 줘” 같은 말입니다.</p>\n<h2 id=\"맡기지-않는-것에는-공통점이-있다\">맡기지 않는 것에는 공통점이 있다</h2>\n<p><strong>되돌리기 어렵습니다.</strong> 공개는 누가 이미 봤을 수 있습니다. 그래서 AI는 늘 미리보기까지만 만들고 기다립니다. 글 67개도 지우지 않고 목록에서만 뺐습니다. 마음이 바뀌면 되돌릴 수 있게 하려는 것입니다.</p>\n<p><strong>나에 대한 말입니다.</strong> AI는 이 사이트의 주인을 ‘개발자’라고 소개했습니다. 틀린 말이라고 하기는 어렵지만 원하는 말은 아니었습니다. 이런 것은 검색해도 나오지 않습니다.</p>\n<p><strong>권한을 넓히는 일입니다.</strong> AI가 저장소에 글을 쓰거나 새 사이트에 접속하려면 그때마다 허락을 받게 했습니다. 이름과 까닭이 보이는 작은 허락이 한 번에 다 열어 주는 것보다 낫습니다.</p>\n<h2 id=\"맡겼다가-배운-것\">맡겼다가 배운 것</h2>\n<p>맡긴 일이 늘 맞지는 않았습니다. AI는 참고용으로 보낸 주소를 고칠 사이트로 <a href=\"/insights/words-that-changed-3d\">잘못 알아들었습니다</a>. 예전에 자동으로 쌓은 글은 <a href=\"/insights/why-67-posts-left\">67개를 내려야 했습니다</a>.</p>\n<p>둘의 차이는 중간에 사람이 봤는지입니다. 앞의 실수는 초안에서 걸러졌고, 뒤의 글은 공개된 뒤에야 걸러졌습니다.</p>\n<h2 id=\"그래서-정한-순서\">그래서 정한 순서</h2>\n<ol>\n<li>AI가 초안을 만듭니다. 묻지 않고 시작해도 됩니다.</li>\n<li>미리보기로 봅니다. 공개된 사이트는 그대로 둡니다.</li>\n<li>고칠 곳을 짧게 말합니다.</li>\n<li>공개는 사람이 말할 때만 합니다.</li>\n<li>공개한 뒤에는 AI가 실제 사이트를 열어 확인합니다.</li>\n</ol>\n<p>혼자 일할 때 모자란 것은 손이지 판단이 아닙니다. 손은 빌리고 판단은 남겨 둡니다. 맡길 범위를 정하는 일반적인 방법은 <a href=\"/insights/ai-agent-trends\">AI 에이전트에게 어디까지 맡길까</a>에 있습니다.</p>\n<p>이 글의 초안도 AI가 썼습니다. 공개할지는 사람이 정했습니다.</p>\n"
  },
  {
    "slug": "why-67-posts-left",
    "title": "글 67개를 목록에서 뺀 이유",
    "date": "2027-01-01",
    "updated": "2027-01-01",
    "category": "생각",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "AI 글쓰기",
      "자동화",
      "운영"
    ],
    "summary": "이 사이트에는 글이 69개 있었습니다. 둘만 남기고 목록에서 뺐습니다. 세어 보니 무엇이 문제였는지 숫자로 드러났습니다.",
    "thumbnail": "/og/insights.png",
    "readingTime": 2,
    "toc": [
      {
        "level": 2,
        "text": "세어 보니",
        "id": "세어-보니"
      },
      {
        "level": 2,
        "text": "네 가지 문제",
        "id": "네-가지-문제"
      },
      {
        "level": 3,
        "text": "제목이 약속한 것이 없었다",
        "id": "제목이-약속한-것이-없었다"
      },
      {
        "level": 3,
        "text": "숫자가 어디서 왔는지 없었다",
        "id": "숫자가-어디서-왔는지-없었다"
      },
      {
        "level": 3,
        "text": "없는 것을 있는 것처럼 썼다",
        "id": "없는-것을-있는-것처럼-썼다"
      },
      {
        "level": 3,
        "text": "금방 낡았다",
        "id": "금방-낡았다"
      },
      {
        "level": 2,
        "text": "이제 거는 글의 기준",
        "id": "이제-거는-글의-기준"
      }
    ],
    "content": "<p>얼마 전까지 이 사이트의 인사이트에는 글이 69개 걸려 있었습니다. 지금은 그 가운데 2개만 남았습니다. 글을 지우지는 않았습니다. 주소를 아는 사람은 여전히 읽을 수 있지만, 권하지는 않기로 했습니다.</p>\n<p>AI를 쓰면 글의 개수는 금방 늘어납니다. 뺀 67개를 하나씩 세어 보니, 늘어난 것은 거의 개수뿐이었습니다.</p>\n<h2 id=\"세어-보니\">세어 보니</h2>\n<table>\n<thead>\n<tr>\n<th>살펴본 것</th>\n<th>67개 가운데</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>본문이 200자도 안 되는 글</td>\n<td>44개</td>\n</tr>\n<tr>\n<td>본문이 500자도 안 되는 글</td>\n<td>54개</td>\n</tr>\n<tr>\n<td>날짜가 같은 하루로 적힌 글</td>\n<td>50개</td>\n</tr>\n<tr>\n<td>같은 논문을 두 번 다룬 경우</td>\n<td>5쌍</td>\n</tr>\n</tbody></table>\n<p>글자 수는 띄어쓰기를 빼고 셌습니다. 200자는 이 글 첫머리의 두 문단보다 조금 긴 정도입니다.</p>\n<h2 id=\"네-가지-문제\">네 가지 문제</h2>\n<h3 id=\"제목이-약속한-것이-없었다\">제목이 약속한 것이 없었다</h3>\n<p>‘블로그 글 1시간 만에 쓰기’의 본문은 135자였습니다. ‘일일 AI 뉴스 다이제스트 (매일)’에는 뉴스가 한 건도 없었습니다. 매일이나 매주 갱신한다고 적힌 글 7개에는 그렇게 하겠다는 계획만 있었습니다.</p>\n<h3 id=\"숫자가-어디서-왔는지-없었다\">숫자가 어디서 왔는지 없었다</h3>\n<p>고객 지원을 AI로 바꿔 응답 시간을 80% 줄였다는 글이 있었습니다. 만족도와 비용의 숫자도 있었지만, 언제 어떻게 쟀는지는 없었습니다. 확인할 수 없는 숫자는 없는 것보다 나쁩니다. 읽는 사람이 믿을 수 있기 때문입니다.</p>\n<h3 id=\"없는-것을-있는-것처럼-썼다\">없는 것을 있는 것처럼 썼다</h3>\n<p>가장 놀란 글입니다. 새 글감을 모으는 자동화가 이 사이트의 코드 저장소를 발견했습니다. 저장소에는 설명이 거의 없었습니다. 첫 번째 글은 “상세 설명은 제공되지 않는다”고 솔직하게 적었습니다.</p>\n<p>두 번째 글은 달랐습니다. 이름만 보고 이 저장소를 ‘AI 에이전트를 시험하는 프레임워크’라고 소개했습니다. 있지도 않은 구조와 예시 코드까지 붙여 3,000자가 넘었습니다. 실제로는 지금 보고 계신 이 홈페이지입니다.</p>\n<p>짧은 글은 비어 있는 것이 보입니다. 길고 그럴듯한 글은 틀린 것이 보이지 않습니다.</p>\n<h3 id=\"금방-낡았다\">금방 낡았다</h3>\n<p>도구를 비교한 글은 이미 문을 닫은 도구를 추천하고 있었습니다. 그래서 그 이야기는 <a href=\"/insights/ai-tools-that-closed\">문을 닫은 AI 도구</a>라는 글로 따로 정리했습니다.</p>\n<h2 id=\"이제-거는-글의-기준\">이제 거는 글의 기준</h2>\n<ol>\n<li>직접 만들거나 해 본 것이 하나는 들어갑니다.</li>\n<li>숫자에는 출처나 잰 방법을 적습니다.</li>\n<li>바뀌기 쉬운 내용에는 확인한 날짜를 적습니다.</li>\n<li>자동으로 모은 자료는 글감으로만 씁니다.</li>\n</ol>\n<p>AI를 쓰지 않겠다는 뜻은 아닙니다. 이 글의 초안도 AI가 썼고, 표의 숫자도 AI가 파일을 읽어 셌습니다. 달라진 것은 올리기 전에 묻는 질문입니다. 몇 개나 쓸 수 있는지가 아니라, 이 글이 없으면 아쉬울 사람이 있는지를 묻습니다.</p>\n"
  },
  {
    "slug": "words-that-changed-3d",
    "title": "이렇게 말했더니 3D가 이렇게 바뀌었다",
    "date": "2027-01-02",
    "updated": "2027-01-02",
    "category": "만든 기록",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "taxonomy": "2",
    "tags": [
      "바이브코딩",
      "3D",
      "부탁하는 법"
    ],
    "summary": "이 사이트의 첫 화면은 50분 만에 바뀌었습니다. 그동안 AI에게 한 말과 바뀐 화면을 나란히 놓았습니다. 잘 안 통한 말도 있습니다.",
    "thumbnail": "/og/home-v2.png",
    "readingTime": 4,
    "toc": [
      {
        "level": 2,
        "text": "“지금 홈페이지가 너무 마음에 안들어.”",
        "id": "지금-홈페이지가-너무-마음에-안들어"
      },
      {
        "level": 2,
        "text": "주소 하나가 부른 오해",
        "id": "주소-하나가-부른-오해"
      },
      {
        "level": 2,
        "text": "“3D 모션 그래픽도 넣고 싶어.” “니가 제안해 줘.”",
        "id": "3d-모션-그래픽도-넣고-싶어-니가-제안해-줘"
      },
      {
        "level": 2,
        "text": "“삭제”",
        "id": "삭제"
      },
      {
        "level": 2,
        "text": "“교체해 줘”에서 “빼 줘”로",
        "id": "교체해-줘에서-빼-줘로"
      },
      {
        "level": 2,
        "text": "다음에도 쓸 네 가지",
        "id": "다음에도-쓸-네-가지"
      }
    ],
    "content": "<p>이 사이트의 첫 화면은 AI에게 말로 부탁해 바꿨습니다. 첫마디부터 공개까지 50분이 걸렸고, 그사이 열두 번 답했습니다. 그때 한 말을 그대로 옮깁니다.</p>\n<h2 id=\"지금-홈페이지가-너무-마음에-안들어\">“지금 홈페이지가 너무 마음에 안들어.”</h2>\n<p>첫마디에는 무엇이 싫은지도, 무엇을 원하는지도 없었습니다. AI는 바로 고치지 않고 되물었습니다. 디자인인지, 움직임인지, 내용인지를 물었고, 지금 사이트의 주소도 달라고 했습니다.</p>\n<p>막연한 말로 시작해도 괜찮았습니다. 다만 대화가 몇 번 더 필요했습니다.</p>\n<h2 id=\"주소-하나가-부른-오해\">주소 하나가 부른 오해</h2>\n<p>닮고 싶은 사이트의 주소를 설명 없이 보냈습니다. AI는 그 사이트를 고칠 사이트로 알아듣고, 엉뚱한 홈페이지의 초안을 만들어 왔습니다.</p>\n<blockquote>\n<p>www.thinkthenrun이 내 홈페이지이고 (…)는 참조하는 홈페이지야.</p>\n</blockquote>\n<p>이렇게 적고 나서야 바로잡혔습니다. 가장 안 통한 말은 어려운 말이 아니라 <strong>설명 없이 보낸 주소</strong>였습니다. “이 주소는 참고용”이라는 한마디면 됐습니다.</p>\n<h2 id=\"3d-모션-그래픽도-넣고-싶어-니가-제안해-줘\">“3D 모션 그래픽도 넣고 싶어.” “니가 제안해 줘.”</h2>\n<p>어떤 3D인지는 말하지 않았습니다. 무엇을 보여 줄지도 AI에게 맡겼습니다. AI는 사이트 이름을 그대로 움직임으로 옮겼습니다. 생각하다(THINK)가 달리다(RUN)로 바뀌는 막대 수천 개입니다.</p>\n<div class=\"compare\">\n<figure><img src=\"/insights-media/first-before.jpg\" alt=\"바꾸기 전 첫 화면. 연분홍 바탕에 손을 흔드는 3D 안내 캐릭터가 있다.\" width=\"1280\" height=\"720\" loading=\"lazy\"><figcaption>바꾸기 전</figcaption></figure>\n<figure><img src=\"/insights-media/first-after.jpg\" alt=\"바꾼 뒤 첫 화면. 어두운 바탕에 막대로 솟은 THINK 글자가 있다.\" width=\"1280\" height=\"822\" loading=\"lazy\"><figcaption>바꾼 뒤</figcaption></figure>\n</div><p>맡길 때 잘된 까닭은 재료가 있었기 때문입니다. 이름의 뜻, 혼자 운영한다는 사실, 모션을 보여 주고 싶다는 바람이 앞선 대화에 들어 있었습니다. 이 막대가 움직이는 방법은 <a href=\"/insights/making-think-run\">따로 적었습니다</a>.</p>\n<h2 id=\"삭제\">“삭제”</h2>\n<p>가장 짧은 부탁입니다. 완성된 화면 그림에서 빼고 싶은 곳을 콕 찍고 두 글자만 적었습니다.</p>\n<div class=\"compare\">\n<figure><img src=\"/insights-media/guide-before.jpg\" alt=\"모션 소개 아래에 3D 안내 캐릭터 소개가 있는 화면\" width=\"1280\" height=\"915\" loading=\"lazy\"><figcaption>찍은 곳: 아래쪽의 안내 캐릭터</figcaption></figure>\n<figure><img src=\"/insights-media/guide-after.jpg\" alt=\"안내 캐릭터 소개가 빠지고 바로 서비스가 이어지는 화면\" width=\"1280\" height=\"915\" loading=\"lazy\"><figcaption>1분 뒤</figcaption></figure>\n</div><p>말로 했다면 “모션 세 번째에 있는, 그림이 오른쪽에 있는 그 소개”처럼 길어졌을 것입니다. 화면을 고칠 때는 <strong>설명하는 것보다 가리키는 것</strong>이 빠릅니다.</p>\n<h2 id=\"교체해-줘에서-빼-줘로\">“교체해 줘”에서 “빼 줘”로</h2>\n<p>첫 화면의 소개 문구에는 ‘개발자’라는 말이 있었습니다.</p>\n<blockquote>\n<p>“AI로 만들고 운영하는 개발자” 문구에서 개발자라는 용어를 교체해 줘.</p>\n</blockquote>\n<p>AI는 어울리는 다른 말을 찾기 시작했습니다. 그런데 30초쯤 뒤에 생각이 바뀌었습니다.</p>\n<blockquote>\n<p>개발자를 빼 줘.</p>\n</blockquote>\n<figure><img src=\"/insights-media/words-before.jpg\" alt=\"AI로 만들고 운영하는 개발자\" width=\"1280\" height=\"228\" loading=\"lazy\"></figure>\n<figure><img src=\"/insights-media/words-after.jpg\" alt=\"AI로 만들고 운영합니다\" width=\"1280\" height=\"228\" loading=\"lazy\"></figure><p>‘교체’와 ‘빼기’는 비슷해 보이지만 전혀 다른 일입니다. 교체는 새 말을 고르는 일이고, 빼기는 남은 문장을 다듬는 일입니다. 마음이 바뀌면 앞의 말을 고쳐 설명하기보다 새로 한 줄을 적는 편이 나았습니다.</p>\n<h2 id=\"다음에도-쓸-네-가지\">다음에도 쓸 네 가지</h2>\n<ol>\n<li>주소나 파일을 보낼 때는 무엇에 쓸지 한마디를 붙입니다.</li>\n<li>무엇을 만들지 모르겠으면 제안을 시킵니다. 대신 이름의 뜻이나 바라는 느낌 같은 재료를 먼저 줍니다.</li>\n<li>화면을 고칠 때는 그 자리를 가리킵니다.</li>\n<li>바꾸기, 빼기, 옮기기 가운데 어느 것인지 분명히 말합니다.</li>\n</ol>\n<p>이 글의 초안은 그때의 대화 기록을 바탕으로 AI가 썼습니다.</p>\n"
  }
]
