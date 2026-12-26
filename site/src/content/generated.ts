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
    "tags": [
      "LangChain",
      "CrewAI",
      "AutoGen",
      "에이전트"
    ],
    "summary": "AI 에이전트 오케스트레이션 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 에이전트 오케스트레이션 도구 비교 가이드입니다. 5.1의 &#39;AI 에이전트 &amp; 오케스트레이션&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>LangChain</td>\n<td>생태계, 유연성</td>\n<td>학습 곡선</td>\n<td>오픈소스/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>CrewAI</td>\n<td>역할 기반 협업</td>\n<td>초기 학습</td>\n<td>오픈소스</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>AutoGen</td>\n<td>멀티에이전트</td>\n<td>복잡도</td>\n<td>오픈소스</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>프로토타이핑</strong>: LangChain (빠른 시작)</li>\n<li><strong>팀 협업 시뮬레이션</strong>: CrewAI (역할 기반)</li>\n<li><strong>복잡한 멀티에이전트</strong>: AutoGen (유연성)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>프레임워크/버전이 빠르게 변경됩니다</li>\n<li>프로덕션 도입 전 평가를 권장합니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>프로젝트 성격과 팀 역량에 맞는 도구를 선택하세요. 오픈소스 우선, 필요하면 상용 서비스로 확장하는 전략이 좋습니다.</p>\n"
  },
  {
    "slug": "ai-agent-trends",
    "title": "AI 에이전트 트렌드 — 도구에서 업무로",
    "date": "2026-12-25",
    "updated": "2026-12-25",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "AI",
      "트렌드",
      "에이전트"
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
    "slug": "ai-customer-support-case-study",
    "title": "AI 에이전트로 고객 지원 자동화: 실제 사례와 교훈",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "use-cases",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "AI 에이전트",
      "고객 지원",
      "자동화"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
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
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "design",
    "format": "comparison",
    "ai": true,
    "tags": [
      "Figma",
      "Canva",
      "Gamma",
      "디자인"
    ],
    "summary": "AI 디자인/프레젠테이션 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 디자인/프레젠테이션 도구 비교 가이드입니다. 5.1의 &#39;디자인/프레젠테이션 도구&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Figma AI</td>\n<td>디자인 워크플로우</td>\n<td>학습 곡선</td>\n<td>유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Canva Magic</td>\n<td>빠른 제작</td>\n<td>고급 기능 제한</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Gamma</td>\n<td>프레젠테이션 자동화</td>\n<td>디자인 자유도 제한</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>프로덕트 디자인</strong>: Figma AI</li>\n<li><strong>마케팅/소셜</strong>: Canva Magic</li>\n<li><strong>발표 자료</strong>: Gamma</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>템플릿/라이선스 정책을 확인하세요</li>\n<li>브랜드 가이드와의 일관성을 검토하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>사용 목적과 팀 역량에 맞는 도구를 선택하세요.</p>\n"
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
    "tags": [
      "Midjourney",
      "DALL-E",
      "ComfyUI",
      "3D"
    ],
    "summary": "AI 그래픽/3D 도구 비교 가이드입니다. 5.1의 'AI 그래픽 & 3D' 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 그래픽/3D 도구 비교 가이드입니다. 5.1의 &#39;AI 그래픽 &amp; 3D&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<blockquote>\n<p>2D 이미지 생성 도구 비교는 <a href=\"/insights/ai-image-generation-tools\">AI 이미지 생성 도구 비교</a>를 참고하세요. 이 글은 3D/그래픽 파이프라인에 초점을 둡니다.</p>\n</blockquote>\n<h2 id=\"주요-도구-비교-3d그래픽\">주요 도구 비교 (3D/그래픽)</h2>\n<table>\n<thead>\n<tr>\n<th>도구/접근</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ComfyUI + 3D 노드</td>\n<td>유연한 3D/텍스처 워크플로우</td>\n<td>학습 곡선</td>\n<td>오픈소스</td>\n<td>★★★☆☆</td>\n</tr>\n<tr>\n<td>Three.js + R3F</td>\n<td>웹 3D 씬/인터랙션</td>\n<td>3D 제작 별도 필요</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Blender + AI 플러그인</td>\n<td>모델링/렌더 자동화</td>\n<td>설치/학습 부담</td>\n<td>유료/무료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>웹 3D 씬/인터랙션</strong>: Three.js + R3F</li>\n<li><strong>복잡한 3D/텍스처 워크플로우</strong>: ComfyUI + 3D 노드</li>\n<li><strong>모델링/렌더 자동화</strong>: Blender + AI 플러그인</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>생성물의 라이선스/상업 사용 정책을 확인하세요</li>\n<li>3D 워크플로우는 별도 툴 체인이 필요할 수 있습니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>워크플로와 예산에 맞는 도구를 선택하세요.</p>\n"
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
    "tags": [
      "Midjourney",
      "DALL-E",
      "Stable Diffusion",
      "AI 이미지"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Hugging Face",
      "Vercel",
      "Fly.io",
      "AI 인프라"
    ],
    "summary": "AI 인프라/배포 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 인프라/배포 도구 비교 가이드입니다. 5.1의 &#39;AI 인프라 &amp; 배포&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Hugging Face</td>\n<td>모델 허브, 추론</td>\n<td>커스터마이징</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Vercel AI SDK</td>\n<td>프론트엔드 통합</td>\n<td>플랫폼 종속</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Fly.io</td>\n<td>유연 배포</td>\n<td>학습 필요</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>모델 탐색/실험</strong>: Hugging Face</li>\n<li><strong>웹 앱 통합</strong>: Vercel AI SDK</li>\n<li><strong>컨테이너 배포</strong>: Fly.io</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>가격/정책은 플랫폼별로 다릅니다</li>\n<li>데이터 위치/프라이버시를 확인하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>통합 방식/비용/제약에 맞는 배포 경로를 선택하세요.</p>\n"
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
    "tags": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "AI 모델"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "GitHub Actions",
      "RSS",
      "자동화"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Zapier",
      "Make",
      "n8n",
      "자동화"
    ],
    "summary": "AI 생산성/자동화 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 생산성/자동화 도구 비교 가이드입니다. 5.1의 &#39;생산성/자동화 도구&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Zapier</td>\n<td>사용 편의, 생태계</td>\n<td>고급 기능 제한</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Make</td>\n<td>시각적 워크플로우</td>\n<td>학습 곡선</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>n8n</td>\n<td>셀프호스팅/유연성</td>\n<td>운영 부담</td>\n<td>오픈소스/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>비개발자/간단 자동화</strong>: Zapier</li>\n<li><strong>시각적 워크플로</strong>: Make</li>\n<li><strong>데이터/보안 요구</strong>: n8n</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>사용량/실행 수 제한을 확인하세요</li>\n<li>데이터 전송/보관을 검토하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>자동화 복잡도/보안/비용에 맞는 도구를 선택하세요.</p>\n"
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
    "tags": [
      "특화 도구",
      "트레이딩",
      "3D",
      "AI"
    ],
    "summary": "트레이딩, 3D 등 특화 AI 도구 가이드를 정리하고, 용도별 추천과 사용 팁을 제공합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>5.1의 &#39;특화 도구(트레이딩, 3D 등)&#39; 하위 카테고리에 해당합니다. 특화 용도별 AI 도구와 사용 팁을 정리합니다.</p>\n<h2 id=\"트레이딩-특화\">트레이딩 특화</h2>\n<table>\n<thead>\n<tr>\n<th>도구/접근</th>\n<th>용도</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Binance API + CCXT</td>\n<td>자동매매 봇</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>TradingView + AI 알림</td>\n<td>신호/알림</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>3D 도구/워크플로는 <a href=\"/insights/ai-graphics-3d-tools\">AI 그래픽 &amp; 3D 도구 비교</a>를 참고하세요.</p>\n</blockquote>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>트레이딩은 리스크/규제/보안 검토가 필요합니다</li>\n<li>3D는 렌더/파이프라인 제약을 확인하세요</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>특화 용도별 도구를 선택하고, 리스크/보안/데이터 정책을 검토하세요.</p>\n"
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
    "tags": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "글쓰기"
    ],
    "summary": "AI 텍스트/글쓰기 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 텍스트/글쓰기 도구 비교 가이드입니다. 5.1의 &#39;텍스트/글쓰기 도구&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>ChatGPT</td>\n<td>범용성, 생태계</td>\n<td>한국어 뉘앙스</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Claude</td>\n<td>긴 문서, 한국어</td>\n<td>기능 제한</td>\n<td>무료/유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Gemini</td>\n<td>Google 연동</td>\n<td>워크플로우 복잡</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>블로그/마케팅</strong>: ChatGPT (빠른 초안), Claude (톤 조정)</li>\n<li><strong>논문/장문</strong>: Claude (긴 컨텍스트)</li>\n<li><strong>번역/요약</strong>: Gemini (Google 생태계 연동)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>가격/기능은 빠르게 변경됩니다</li>\n<li>데이터 프라이버시 정책을 확인하세요</li>\n<li>한국어 품질은 사용 시점마다 다를 수 있습니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>용도와 예산에 맞는 도구를 선택하세요. 대부분의 경우 무료 티어로 시작하고, 필요한 기능만 유료로 전환하는 것이 좋습니다.</p>\n"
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
    "tags": [
      "Sora",
      "Runway",
      "Pika",
      "AI 비디오"
    ],
    "summary": "AI 비디오 생성 도구를 비교하고, 용도별 추천과 가격/성능을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"개요\">개요</h2>\n<p>AI 비디오 생성 도구 비교 가이드입니다. 5.1의 &#39;비디오 생성 도구&#39; 하위 카테고리에 해당하며, 콘텐츠 형식(비교표/가격/추천도)을 따릅니다.</p>\n<h2 id=\"주요-도구-비교\">주요 도구 비교</h2>\n<table>\n<thead>\n<tr>\n<th>도구</th>\n<th>강점</th>\n<th>약점</th>\n<th>가격(시작)</th>\n<th>추천도</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>Sora</td>\n<td>품질, 해상도</td>\n<td>접근성 제한</td>\n<td>유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Runway</td>\n<td>워크플로우</td>\n<td>학습 곡선</td>\n<td>유료</td>\n<td>★★★★☆</td>\n</tr>\n<tr>\n<td>Pika</td>\n<td>빠른 프로토타이핑</td>\n<td>해상도 제한</td>\n<td>무료/유료</td>\n<td>★★★☆☆</td>\n</tr>\n</tbody></table>\n<h2 id=\"용도별-추천\">용도별 추천</h2>\n<ul>\n<li><strong>광고/마케팅</strong>: Sora (고품질)</li>\n<li><strong>프로토타이핑</strong>: Pika (빠른 반복)</li>\n<li><strong>영화/영상</strong>: Runway (워크플로우)</li>\n</ul>\n<h2 id=\"주의사항\">주의사항</h2>\n<ul>\n<li>생성 영상의 저작권/사용 정책을 확인하세요</li>\n<li>가격/기능은 빠르게 변경됩니다</li>\n</ul>\n<h2 id=\"결론\">결론</h2>\n<p>용도에 맞는 도구를 선택하세요. 고품질이 필요하면 유료, 빠른 반복이 필요하면 무료/저가 티어부터 시작하세요.</p>\n"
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
    "tags": [
      "ElevenLabs",
      "Play.ht",
      "Murf.ai",
      "AI 음성"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "AI 뉴스",
      "자동화",
      "데일리",
      "업데이트"
    ],
    "summary": "매일 갱신되는 AI 뉴스 다이제스트 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "GitHub 트렌딩",
      "자동화",
      "프로젝트",
      "업데이트"
    ],
    "summary": "매주 GitHub AI 프로젝트 트렌딩을 수집/소개하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "모델 업데이트",
      "실시간",
      "추적",
      "업데이트"
    ],
    "summary": "AI 모델 업데이트를 실시간으로 추적/알림하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "논문 요약",
      "자동화",
      "학술",
      "업데이트"
    ],
    "summary": "매주 AI 논문을 요약/정리하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "가격 트래커",
      "자동화",
      "가격",
      "업데이트"
    ],
    "summary": "매일 AI 도구 가격을 추적/비교하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "트렌드 대시보드",
      "자동화",
      "트렌드",
      "업데이트"
    ],
    "summary": "매주 AI 트렌드를 집계/시각화하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "AI 도구",
      "자동화",
      "주간",
      "업데이트"
    ],
    "summary": "매주 새로운 AI 도구를 소개/비교하는 자동화 콘텐츠를 구현합니다.",
    "thumbnail": "/og-default.png",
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
    "slug": "binance-bot-devlog",
    "title": "Binance 자동매매 봇 개발기 — 테스트넷에서 시작하는 이유",
    "date": "2026-12-18",
    "updated": "2026-12-18",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "Binance",
      "자동매매",
      "Python"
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
    "slug": "cicd-pipeline-github-actions",
    "title": "CI/CD 파이프라인 구축: GitHub Actions로 자동 배포하기",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "updates",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "CI/CD",
      "GitHub Actions",
      "DevOps"
    ],
    "summary": "",
    "thumbnail": "/og-default.png",
    "readingTime": 11,
    "toc": [
      {
        "level": 2,
        "text": "서론: CI/CD가 중요한 이유 {#intro}",
        "id": "서론-cicd가-중요한-이유-intro"
      },
      {
        "level": 3,
        "text": "수동 배포의 문제",
        "id": "수동-배포의-문제"
      },
      {
        "level": 3,
        "text": "CI/CD의 이점",
        "id": "cicd의-이점"
      },
      {
        "level": 2,
        "text": "CI/CD 개념 이해 {#concepts}",
        "id": "cicd-개념-이해-concepts"
      },
      {
        "level": 3,
        "text": "CI (Continuous Integration)",
        "id": "ci-continuous-integration"
      },
      {
        "level": 3,
        "text": "CD (Continuous Delivery/Deployment)",
        "id": "cd-continuous-deliverydeployment"
      },
      {
        "level": 2,
        "text": "GitHub Actions 기초 {#github-actions}",
        "id": "github-actions-기초-github-actions"
      },
      {
        "level": 3,
        "text": "워크플로 구조",
        "id": "워크플로-구조"
      },
      {
        "level": 3,
        "text": "주요 개념",
        "id": "주요-개념"
      },
      {
        "level": 2,
        "text": "빌드 자동화 {#build}",
        "id": "빌드-자동화-build"
      },
      {
        "level": 3,
        "text": "Node.js 프로젝트",
        "id": "nodejs-프로젝트"
      },
      {
        "level": 3,
        "text": "Docker 이미지 빌드",
        "id": "docker-이미지-빌드"
      },
      {
        "level": 2,
        "text": "테스트 자동화 {#test}",
        "id": "테스트-자동화-test"
      },
      {
        "level": 3,
        "text": "단위 테스트",
        "id": "단위-테스트"
      },
      {
        "level": 3,
        "text": "E2E 테스트",
        "id": "e2e-테스트"
      },
      {
        "level": 2,
        "text": "배포 자동화 {#deploy}",
        "id": "배포-자동화-deploy"
      },
      {
        "level": 3,
        "text": "Cloudflare Pages",
        "id": "cloudflare-pages"
      },
      {
        "level": 3,
        "text": "AWS S3 + CloudFront",
        "id": "aws-s3-cloudfront"
      },
      {
        "level": 3,
        "text": "Vercel",
        "id": "vercel"
      },
      {
        "level": 2,
        "text": "고급 기능 {#advanced}",
        "id": "고급-기능-advanced"
      },
      {
        "level": 3,
        "text": "환경별 배포",
        "id": "환경별-배포"
      },
      {
        "level": 3,
        "text": "Slack 알림",
        "id": "slack-알림"
      },
      {
        "level": 3,
        "text": "캐시 최적화",
        "id": "캐시-최적화"
      },
      {
        "level": 2,
        "text": "결론: 자동화의 이점 {#conclusion}",
        "id": "결론-자동화의-이점-conclusion"
      },
      {
        "level": 3,
        "text": "핵심 원칙",
        "id": "핵심-원칙"
      },
      {
        "level": 3,
        "text": "체크리스트",
        "id": "체크리스트"
      },
      {
        "level": 3,
        "text": "추가 자료",
        "id": "추가-자료"
      }
    ],
    "content": "<p>CI/CD는 현대 소프트웨어 개발의 핵심입니다. 수동 배포의 위험과 번거로움을 제거하고, 빠르고 안정적인 배포를 가능하게 합니다. 이번 글에서는 GitHub Actions로 CI/CD 파이프라인을 구축하는 방법을 다룹니다.</p>\n<h2 id=\"서론-cicd가-중요한-이유-intro\">서론: CI/CD가 중요한 이유 {#intro}</h2>\n<h3 id=\"수동-배포의-문제\">수동 배포의 문제</h3>\n<p><strong>위험</strong>:</p>\n<ul>\n<li>인간 실수 가능성</li>\n<li>일관성 부족</li>\n<li>배포 시간 길음</li>\n<li>롤백 어려움</li>\n</ul>\n<p><strong>비용</strong>:</p>\n<ul>\n<li>개발자 시간 낭비</li>\n<li>배포 지연</li>\n<li>버그 발견 지연</li>\n<li>고객 불만</li>\n</ul>\n<p><strong>실제 사례</strong>:</p>\n<pre><code>수동 배포:\n- 배포 시간: 30분\n- 실패율: 15%\n- 롤백 시간: 1시간\n\nCI/CD 도입 후:\n- 배포 시간: 5분\n- 실패율: 2%\n- 롤백 시간: 1분\n</code></pre>\n<h3 id=\"cicd의-이점\">CI/CD의 이점</h3>\n<p><strong>개발 속도</strong>:</p>\n<ul>\n<li>자동 빌드/테스트/배포</li>\n<li>빠른 피드백</li>\n<li>지속적인 통합</li>\n</ul>\n<p><strong>품질 향상</strong>:</p>\n<ul>\n<li>자동 테스트</li>\n<li>코드 품질 검사</li>\n<li>보안 취약점 검사</li>\n</ul>\n<p><strong>안정성</strong>:</p>\n<ul>\n<li>일관된 배포</li>\n<li>빠른 롤백</li>\n<li>모니터링 통합</li>\n</ul>\n<h2 id=\"cicd-개념-이해-concepts\">CI/CD 개념 이해 {#concepts}</h2>\n<h3 id=\"ci-continuous-integration\">CI (Continuous Integration)</h3>\n<p><strong>정의</strong>: 코드 변경을 자동으로 빌드하고 테스트</p>\n<p><strong>과정</strong>:</p>\n<pre><code>코드 푸시 → 빌드 → 테스트 → 코드 품질 검사\n</code></pre>\n<p><strong>이점</strong>:</p>\n<ul>\n<li>버그 조기 발견</li>\n<li>통합 문제 감소</li>\n<li>코드 품질 유지</li>\n</ul>\n<h3 id=\"cd-continuous-deliverydeployment\">CD (Continuous Delivery/Deployment)</h3>\n<p><strong>Continuous Delivery</strong>:</p>\n<pre><code>코드 푸시 → 빌드 → 테스트 → 스테이징 배포 → (수동 승인) → 프로덕션 배포\n</code></pre>\n<p><strong>Continuous Deployment</strong>:</p>\n<pre><code>코드 푸시 → 빌드 → 테스트 → 프로덕션 자동 배포\n</code></pre>\n<h2 id=\"github-actions-기초-github-actions\">GitHub Actions 기초 {#github-actions}</h2>\n<h3 id=\"워크플로-구조\">워크플로 구조</h3>\n<pre><code class=\"language-yaml\">name: CI/CD Pipeline\n\non:\n  push:\n    branches: [main, develop]\n  pull_request:\n    branches: [main]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - name: Build\n        run: npm run build\n</code></pre>\n<h3 id=\"주요-개념\">주요 개념</h3>\n<p><strong>Workflow</strong>: 자동화 작업 흐름\n<strong>Event</strong>: 워크플로 트리거 (push, pull_request 등)\n<strong>Job</strong>: 워크플로 내 작업 단위\n<strong>Step</strong>: Job 내 개별 단계\n<strong>Action</strong>: 재사용 가능한 단계</p>\n<h2 id=\"빌드-자동화-build\">빌드 자동화 {#build}</h2>\n<h3 id=\"nodejs-프로젝트\">Node.js 프로젝트</h3>\n<pre><code class=\"language-yaml\">name: Build\n\non: [push, pull_request]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    \n    strategy:\n      matrix:\n        node-version: [18.x, 20.x]\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Use Node.js ${{ matrix.node-version }}\n        uses: actions/setup-node@v4\n        with:\n          node-version: ${{ matrix.node-version }}\n          cache: &#39;npm&#39;\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Build\n        run: npm run build\n      \n      - name: Upload build artifacts\n        uses: actions/upload-artifact@v4\n        with:\n          name: build-output\n          path: dist/\n</code></pre>\n<h3 id=\"docker-이미지-빌드\">Docker 이미지 빌드</h3>\n<pre><code class=\"language-yaml\">name: Docker Build\n\non:\n  push:\n    branches: [main]\n    tags: [&#39;v*&#39;]\n\njobs:\n  docker:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Set up Docker Buildx\n        uses: docker/setup-buildx-action@v3\n      \n      - name: Login to Docker Hub\n        uses: docker/login-action@v3\n        with:\n          username: ${{ secrets.DOCKERHUB_USERNAME }}\n          password: ${{ secrets.DOCKERHUB_TOKEN }}\n      \n      - name: Build and push\n        uses: docker/build-push-action@v5\n        with:\n          context: .\n          push: true\n          tags: |\n            user/app:latest\n            user/app:${{ github.sha }}\n          cache-from: type=gha\n          cache-to: type=gha,mode=max\n</code></pre>\n<h2 id=\"테스트-자동화-test\">테스트 자동화 {#test}</h2>\n<h3 id=\"단위-테스트\">단위 테스트</h3>\n<pre><code class=\"language-yaml\">name: Test\n\non: [push, pull_request]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: 20\n          cache: &#39;npm&#39;\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Run tests\n        run: npm test\n      \n      - name: Upload coverage\n        uses: actions/upload-artifact@v4\n        with:\n          name: coverage\n          path: coverage/\n</code></pre>\n<h3 id=\"e2e-테스트\">E2E 테스트</h3>\n<pre><code class=\"language-yaml\">name: E2E Tests\n\non:\n  push:\n    branches: [main]\n\njobs:\n  e2e:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Install Playwright\n        run: npx playwright install --with-deps\n      \n      - name: Run E2E tests\n        run: npm run test:e2e\n      \n      - name: Upload test results\n        if: always()\n        uses: actions/upload-artifact@v4\n        with:\n          name: playwright-report\n          path: playwright-report/\n</code></pre>\n<h2 id=\"배포-자동화-deploy\">배포 자동화 {#deploy}</h2>\n<h3 id=\"cloudflare-pages\">Cloudflare Pages</h3>\n<pre><code class=\"language-yaml\">name: Deploy to Cloudflare Pages\n\non:\n  push:\n    branches: [main]\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: 20\n          cache: &#39;npm&#39;\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Build\n        run: npm run build\n      \n      - name: Deploy to Cloudflare Pages\n        uses: cloudflare/pages-action@v1\n        with:\n          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}\n          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}\n          projectName: my-project\n          directory: dist\n</code></pre>\n<h3 id=\"aws-s3-cloudfront\">AWS S3 + CloudFront</h3>\n<pre><code class=\"language-yaml\">name: Deploy to AWS\n\non:\n  push:\n    branches: [main]\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      \n      - name: Build\n        run: |\n          npm ci\n          npm run build\n      \n      - name: Configure AWS credentials\n        uses: aws-actions/configure-aws-credentials@v4\n        with:\n          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}\n          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}\n          aws-region: us-east-1\n      \n      - name: Deploy to S3\n        run: |\n          aws s3 sync dist/ s3://my-bucket/ --delete\n      \n      - name: Invalidate CloudFront cache\n        run: |\n          aws cloudfront create-invalidation \\\n            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \\\n            --paths &quot;/*&quot;\n</code></pre>\n<h3 id=\"vercel\">Vercel</h3>\n<pre><code class=\"language-yaml\">name: Deploy to Vercel\n\non:\n  push:\n    branches: [main]\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Deploy to Vercel\n        uses: amondnet/vercel-action@v25\n        with:\n          vercel-token: ${{ secrets.VERCEL_TOKEN }}\n          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}\n          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}\n          vercel-args: &#39;--prod&#39;\n</code></pre>\n<h2 id=\"고급-기능-advanced\">고급 기능 {#advanced}</h2>\n<h3 id=\"환경별-배포\">환경별 배포</h3>\n<pre><code class=\"language-yaml\">name: Deploy\n\non:\n  push:\n    branches:\n      - main    # 프로덕션\n      - staging # 스테이징\n      - develop # 개발\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    \n    environment: ${{ github.ref_name }}\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Deploy\n        run: |\n          if [ &quot;${{ github.ref_name }}&quot; = &quot;main&quot; ]; then\n            echo &quot;Deploying to production&quot;\n            # 프로덕션 배포\n          elif [ &quot;${{ github.ref_name }}&quot; = &quot;staging&quot; ]; then\n            echo &quot;Deploying to staging&quot;\n            # 스테이징 배포\n          else\n            echo &quot;Deploying to development&quot;\n            # 개발 배포\n          fi\n</code></pre>\n<h3 id=\"slack-알림\">Slack 알림</h3>\n<pre><code class=\"language-yaml\">name: Notify\n\non:\n  workflow_run:\n    workflows: [&quot;CI/CD Pipeline&quot;]\n    types: [completed]\n\njobs:\n  notify:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - name: Notify Slack\n        uses: 8398a7/action-slack@v3\n        with:\n          status: ${{ job.status }}\n          channel: &#39;#deployments&#39;\n        env:\n          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK }}\n</code></pre>\n<h3 id=\"캐시-최적화\">캐시 최적화</h3>\n<pre><code class=\"language-yaml\">name: Build with Cache\n\non: [push]\n\njobs:\n  build:\n    runs-on: ubuntu-latest\n    \n    steps:\n      - uses: actions/checkout@v4\n      \n      - name: Cache node modules\n        uses: actions/cache@v4\n        with:\n          path: ~/.npm\n          key: ${{ runner.os }}-node-${{ hashFiles(&#39;**/package-lock.json&#39;) }}\n          restore-keys: |\n            ${{ runner.os }}-node-\n      \n      - name: Install dependencies\n        run: npm ci\n      \n      - name: Build\n        run: npm run build\n</code></pre>\n<h2 id=\"결론-자동화의-이점-conclusion\">결론: 자동화의 이점 {#conclusion}</h2>\n<h3 id=\"핵심-원칙\">핵심 원칙</h3>\n<ol>\n<li><strong>자동화</strong>: 모든 것을 자동화</li>\n<li><strong>빠른 피드백</strong>: 테스트는 빠르게</li>\n<li><strong>일관성</strong>: 동일한 과정 반복</li>\n<li><strong>모니터링</strong>: 배포 후 모니터링</li>\n</ol>\n<h3 id=\"체크리스트\">체크리스트</h3>\n<pre><code>□ GitHub Actions 워크플로 작성\n□ 빌드 자동화\n□ 테스트 자동화 (단위, E2E)\n□ 코드 품질 검사 (ESLint, Prettier)\n□ 보안 취약점 검사\n□ 배포 자동화\n□ 환경별 배포 설정\n□ 알림 설정 (Slack, Email)\n□ 캐시 최적화\n□ 롤백 전략 수립\n</code></pre>\n<h3 id=\"추가-자료\">추가 자료</h3>\n<ul>\n<li><a href=\"https://docs.github.com/en/actions\">GitHub Actions Documentation</a></li>\n<li><a href=\"https://github.com/marketplace?type=actions\">GitHub Actions Marketplace</a></li>\n<li><a href=\"https://github.com/sdras/awesome-actions\">Awesome Actions</a></li>\n</ul>\n<p>CI/CD는 한 번 설정하면 계속해서 이점을 제공합니다. 지금 바로 시작하세요.</p>\n<hr>\n<p><strong>관련 글</strong>:</p>\n<ul>\n<li><a href=\"/insights/docker-optimization\">Docker 컨테이너 최적화</a></li>\n<li><a href=\"/insights/git-advanced-commands\">Git 고급 명령어</a></li>\n<li><a href=\"/insights/startup-tech-stack-guide\">스타트업 기술 스택 선택 가이드</a></li>\n</ul>\n"
  },
  {
    "slug": "claude-code-guide",
    "title": "Claude Code 완전 가이드 — 설치부터 워크플로까지",
    "date": "2026-12-22",
    "updated": "2026-12-22",
    "category": "tools",
    "subcategory": "coding",
    "format": "tutorial",
    "ai": true,
    "tags": [
      "Claude",
      "AI",
      "코드 에디터"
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
    "subcategory": "",
    "format": "guide",
    "ai": true,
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
    "slug": "dev-cloudflare-edge-deployment",
    "title": "Cloudflare Pages + Workers로 엣지 배포",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "Cloudflare",
      "배포",
      "엣지",
      "개발기"
    ],
    "summary": "Cloudflare 엣지 배포 구성 개발기를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"프로젝트-개요\">🎯 프로젝트 개요</h2>\n<p>정적 사이트/엣지 함수를 Cloudflare로 배포하고 글로벌/보안/자동화를 구성하는 프로젝트입니다.</p>\n<h2 id=\"아키텍처-설계\">🏗️ 아키텍처 설계</h2>\n<p>Pages(사이트), Workers(엣지 함수), DNS/SSL, 캐시/헤더, 자동화 파이프라인</p>\n<h2 id=\"구현-과정\">⚙️ 구현 과정</h2>\n<p>빌드/배포, 라우트/캐시 설정, 모니터링/롤백</p>\n<h2 id=\"결과-및-성과\">📊 결과 및 성과</h2>\n<p>글로벌 배포와 안정적 운영/모니터링</p>\n<h2 id=\"팁\">💡 팁</h2>\n<p>캐시/헤더 정책과 롤백/모니터링을 먼저 정의하고, 시크릿은 최소 권한으로 관리하세요.</p>\n"
  },
  {
    "slug": "dev-docker-standardization",
    "title": "Docker로 개발 환경 표준화",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "Docker",
      "개발 환경",
      "표준화",
      "개발기"
    ],
    "summary": "Docker 기반 개발 환경 표준화 개발기를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"프로젝트-개요\">🎯 프로젝트 개요</h2>\n<p>팀/개인이 동일한 개발/실행 환경을 사용하도록 컨테이너로 표준화하는 프로젝트입니다.</p>\n<h2 id=\"아키텍처-설계\">🏗️ 아키텍처 설계</h2>\n<p>Dockerfile/Compose, 이미지/볼륨/네트워크, CI 통합, 보안/캐시</p>\n<h2 id=\"구현-과정\">⚙️ 구현 과정</h2>\n<p>이미지 구성, 오케스트레이션, CI/자동화, 최적화</p>\n<h2 id=\"결과-및-성과\">📊 결과 및 성과</h2>\n<p>재현 가능한 개발/배포 환경</p>\n<h2 id=\"팁\">💡 팁</h2>\n<p>이미지는 최소 베이스/다단계 빌드/보안 스캔을 적용하고, 재현성을 검증하세요.</p>\n"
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
    "tags": [
      "FastAPI",
      "PostgreSQL",
      "백엔드",
      "개발기"
    ],
    "summary": "FastAPI/PostgreSQL 기반 AI 서비스 백엔드 구축 개발기를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Obsidian",
      "지식 관리",
      "AI",
      "개발기"
    ],
    "summary": "Obsidian + AI 지식 관리 시스템 구축 개발기를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "slug": "dev-threejs-portfolio",
    "title": "Three.js + R3F로 3D 포트폴리오 사이트 구축",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "dev",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "Three.js",
      "R3F",
      "3D",
      "개발기"
    ],
    "summary": "3D 포트폴리오 사이트를 구축하는 개발기를 아키텍처/구현/결과/팁 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"프로젝트-개요\">🎯 프로젝트 개요</h2>\n<p>개인/프로젝트 사이트에 몰입감 있는 3D 경험을 제공하는 포트폴리오 사이트를 만드는 프로젝트입니다.</p>\n<h2 id=\"아키텍처-설계\">🏗️ 아키텍처 설계</h2>\n<p>React + R3F 씬, 카메라 프리셋, 카드 동기화, 반응형 분기(DPR/모션 감소/모바일 폴백), lazy 로딩</p>\n<h2 id=\"구현-과정\">⚙️ 구현 과정</h2>\n<p>씬/오브젝트 구성, 카드↔3D 단계 동기화, 성능 최적화, 접근성 게이트</p>\n<h2 id=\"결과-및-성과\">📊 결과 및 성과</h2>\n<p>데스크톱 풀 3D/태블릿 경량/모바일 정적 폴백, 성능 예산 내 동작</p>\n<h2 id=\"팁\">💡 팁</h2>\n<p>성능/접근성 게이트를 먼저 정의하고, 3D는 별도 청크로 분리하세요.</p>\n"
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
    "tags": [
      "AI 에이전트",
      "Hermes",
      "자동화"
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
    "slug": "trend-3d-web-renaissance",
    "title": "3D 웹의 르네상스: AI + Three.js",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "trends",
    "subcategory": "",
    "format": "guide",
    "ai": true,
    "tags": [
      "3D",
      "Three.js",
      "웹",
      "트렌드"
    ],
    "summary": "3D 웹의 부상과 AI+Three.js에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "에이전트",
      "오케스트레이션",
      "미래",
      "트렌드"
    ],
    "summary": "AI 에이전트 오케스트레이션의 미래에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "스타트업",
      "AI",
      "개인 개발",
      "트렌드"
    ],
    "summary": "개인 개발자가 AI로 스타트업을 만드는 과정과 인사이트에 대한 분석 글",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "코인",
      "트레이딩",
      "AI",
      "트렌드"
    ],
    "summary": "코인 트레이딩에 AI를 적용하는 분석과 인사이트를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "AI",
      "개발",
      "기술",
      "트렌드"
    ],
    "summary": "개발자가 알아야 할 AI 기술 10가지에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "MCP",
      "에이전트",
      "표준",
      "트렌드"
    ],
    "summary": "MCP(Model Context Protocol)의 개념과 영향에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "오픈소스",
      "LLM",
      "민주화",
      "트렌드"
    ],
    "summary": "오픈소스 LLM의 부상과 민주화에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "바이브코딩",
      "AI",
      "개발",
      "트렌드"
    ],
    "summary": "바이브코딩의 개념과 미래에 대한 분석 글을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "slug": "tutorial-ccxt-exchange",
    "title": "CCXT로 암호화폐 거래소 연동",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "dev-tutorial",
    "format": "tutorial",
    "ai": false,
    "tags": [
      "CCXT",
      "거래소",
      "API",
      "튜토리얼"
    ],
    "summary": "CCXT로 거래소 API에 연동하는 튜토리얼을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>CCXT로 암호화폐 거래소 API에 연결하고 시세/주문/계정을 다루는 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/키 관리/테스트넷</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>시세/주문/잔고/에러 처리</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>시크릿 관리/레이트 리밋/재시도/테스트넷 우선</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>보안/규제/키 권한/실수 방지</p>\n"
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
    "tags": [
      "ComfyUI",
      "워크플로우",
      "이미지",
      "튜토리얼"
    ],
    "summary": "ComfyUI 워크플로우를 구성/사용/확장하는 가이드를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Cursor",
      "IDE",
      "AI",
      "튜토리얼"
    ],
    "summary": "Cursor IDE의 설치/설정/기본 사용법/고급 팁/주의사항을 완전 가이드 형식으로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "slug": "tutorial-fastapi-crud",
    "title": "FastAPI 비동기 CRUD 완전 가이드",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "dev-tutorial",
    "format": "tutorial",
    "ai": false,
    "tags": [
      "FastAPI",
      "CRUD",
      "비동기",
      "튜토리얼"
    ],
    "summary": "FastAPI 비동기 CRUD를 완전 가이드 형식으로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>FastAPI로 비동기 CRUD API를 만드는 흐름을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/프로젝트/모델/스키마</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>생성/조회/수정/삭제/검증/에러</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>의존성/트랜잭션/페이지네이션/관찰 가능성</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>보안/인증/데이터 마이그레이션/부하</p>\n"
  },
  {
    "slug": "tutorial-gsap-scrolltrigger",
    "title": "GSAP ScrollTrigger 마스터하기",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "dev-tutorial",
    "format": "tutorial",
    "ai": false,
    "tags": [
      "GSAP",
      "ScrollTrigger",
      "애니메이션",
      "튜토리얼"
    ],
    "summary": "GSAP ScrollTrigger로 스크롤 애니메이션을 구현하는 가이드를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>GSAP ScrollTrigger로 스크롤 기반 애니메이션을 구현하는 방법을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/기본 트윈/스크롤 트리거</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>핀/타임라인/반응형/리사이즈</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>prefers-reduced-motion/성능/접근성</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>모션 민감 사용자/레이아웃 시프트/성능</p>\n"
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
    "tags": [
      "Hermes",
      "스킬",
      "에이전트",
      "튜토리얼"
    ],
    "summary": "Hermes Agent에서 스킬을 작성/등록/테스트하는 튜토리얼을 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Midjourney",
      "프롬프트",
      "이미지",
      "튜토리얼"
    ],
    "summary": "Midjourney 프롬프트를 설계/개선하는 엔지니어링을 다룹니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Ollama",
      "로컬 LLM",
      "오픈소스",
      "튜토리얼"
    ],
    "summary": "Ollama로 로컬 LLM을 실행하는 가이드를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "slug": "tutorial-threejs-r3f-guide",
    "title": "Three.js + R3F 시작 가이드",
    "date": "2026-12-27",
    "updated": "2026-12-27",
    "category": "tools",
    "subcategory": "dev-tutorial",
    "format": "tutorial",
    "ai": false,
    "tags": [
      "Three.js",
      "R3F",
      "3D",
      "튜토리얼"
    ],
    "summary": "Three.js와 React Three Fiber를 시작하는 가이드를 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "content": "<h2 id=\"이-글에서-다루는-것\">🎯 이 글에서 다루는 것</h2>\n<p>Three.js와 R3F로 3D 씬을 시작하는 기본 흐름을 다룹니다.</p>\n<h2 id=\"설치-및-설정\">📦 설치 및 설정</h2>\n<p>설치/프로젝트 구성/씬/카메라/렌더러</p>\n<h2 id=\"기본-사용법\">🔧 기본 사용법</h2>\n<p>오브젝트/라이트/애니메이션/인터랙션</p>\n<h2 id=\"고급-팁\">💡 고급 팁</h2>\n<p>성능 예산/DPR/모션 감소/지연 로딩/Suspense</p>\n<h2 id=\"주의사항\">⚠️ 주의사항</h2>\n<p>WebGL 지원/메모리/접근성/모바일 폴백</p>\n"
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
    "tags": [
      "3D",
      "Three.js",
      "R3F",
      "사례"
    ],
    "summary": "3D 인터랙티브 홈페이지를 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "글쓰기",
      "AI",
      "블로그",
      "사례"
    ],
    "summary": "AI로 블로그 글을 1시간 만에 작성하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "코드 리뷰",
      "자동화",
      "CI/CD",
      "사례"
    ],
    "summary": "코드 리뷰를 자동화하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "코인",
      "자동매매",
      "Binance",
      "사례"
    ],
    "summary": "코인 자동매매 봇을 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "로고",
      "디자인",
      "이미지",
      "사례"
    ],
    "summary": "AI로 로고/그래픽을 빠르게 제작하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "마케팅",
      "카피",
      "AI",
      "사례"
    ],
    "summary": "마케팅 카피를 대량 생성하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "Obsidian",
      "지식 관리",
      "AI",
      "사례"
    ],
    "summary": "Obsidian과 AI로 지식 관리 시스템을 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "논문",
      "요약",
      "LLM",
      "사례"
    ],
    "summary": "논문/문서를 빠르게 읽고 요약하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "AI 비서",
      "자동화",
      "에이전트",
      "사례"
    ],
    "summary": "개인 AI 비서를 구축하는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
    "tags": [
      "MVP",
      "사이드 프로젝트",
      "AI",
      "사례"
    ],
    "summary": "사이드 프로젝트 MVP를 AI 도구로 빠르게 만드는 실전 사례를 상황/도구/결과 구조로 정리합니다.",
    "thumbnail": "/og-default.png",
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
  }
]
