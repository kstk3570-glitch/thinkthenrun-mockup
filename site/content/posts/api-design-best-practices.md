---
title: "API 설계 모범 사례: RESTful에서 GraphQL까지"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: [API, REST, GraphQL, 설계, 모범 사례]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: API 설계의 중요성"
    level: 2
  - id: rest
    text: "RESTful API 설계 원칙"
    level: 2
  - id: naming
    text: "리소스 네이밍 컨벤션"
    level: 2
  - id: versioning
    text: "API 버전 관리"
    level: 2
  - id: pagination
    text: "페이지네이션과 필터링"
    level: 2
  - id: error
    text: "에러 처리 표준화"
    level: 2
  - id: security
    text: "보안 및 인증"
    level: 2
  - id: graphql
    text: "GraphQL vs REST"
    level: 2
  - id: conclusion
    text: "결론: 일관성이 핵심이다"
    level: 2
readingTime: 11
---

API는 현대 소프트웨어의 핵심입니다. 잘 설계된 API는 개발자 경험을 향상시키고, 유지보수를 쉽게 하며, 시스템 확장을 가능하게 합니다. 이번 글에서는 RESTful API 설계의 모범 사례와 GraphQL 비교를 다룹니다.

## 서론: API 설계의 중요성 {#intro}

### 나쁜 API의 비용

**개발자 경험 저하**:
- 문서 읽기 어려움
- 일관성 없는 엔드포인트
- 예측 불가능한 동작
- 디버깅 어려움

**유지보수 비용 증가**:
- 클라이언트 코드 복잡
-Breaking changes 빈번
- 하위 호환성 관리 어려움
- 문서화 부실

**실제 사례**:
```
나쁜 API:
GET /getUsers
POST /createNewUser
GET /getUserData?id=123
DELETE /removeUser/123

좋은 API:
GET /users
POST /users
GET /users/123
DELETE /users/123
```

### API 설계 원칙

1. **일관성**: 모든 엔드포인트가 동일한 패턴 따름
2. **예측 가능성**: 개발자가 다음 동작을 예측 가능
3. **단순성**: 최소한의 개념으로 최대 기능 제공
4. **확장성**: 새로운 기능 추가 용이
5. **문서화**: 명확하고 완전한 문서

## RESTful API 설계 원칙 {#rest}

### 리소스 중심 설계

**나쁜 예** (RPC 스타일):
```
POST /getUsers
POST /createUser
POST /updateUser
POST /deleteUser
```

**좋은 예** (REST 스타일):
```
GET /users
POST /users
PUT /users/123
DELETE /users/123
```

### HTTP 메서드 의미

| 메서드 | 의미 | 멱등성 | 안전성 |
|--------|------|--------|--------|
| GET | 조회 | ✅ | ✅ |
| POST | 생성 | ❌ | ❌ |
| PUT | 전체 수정 | ✅ | ❌ |
| PATCH | 부분 수정 | ❌ | ❌ |
| DELETE | 삭제 | ✅ | ❌ |

**멱등성**: 여러 번 호출해도 같은 결과
**안전성**: 서버 상태 변경 없음

### 상태 코드 표준화

**성공**:
- `200 OK`: 일반적인 성공
- `201 Created`: 리소스 생성 성공
- `204 No Content`: 성공하지만 반환 내용 없음

**클라이언트 에러**:
- `400 Bad Request`: 잘못된 요청
- `401 Unauthorized`: 인증 필요
- `403 Forbidden`: 권한 없음
- `404 Not Found`: 리소스 없음
- `409 Conflict`: 충돌 (중복 등)
- `422 Unprocessable Entity`: 유효성 검사 실패

**서버 에러**:
- `500 Internal Server Error`: 서버 오류
- `502 Bad Gateway`: 게이트웨이 오류
- `503 Service Unavailable`: 서비스 사용 불가

## 리소스 네이밍 컨벤션 {#naming}

### 명사 사용

```
❌ GET /getUsers
❌ POST /createUser
✅ GET /users
✅ POST /users
```

### 복수형 사용

```
❌ GET /user
❌ GET /user/123
✅ GET /users
✅ GET /users/123
```

### 소문자 및 하이픈

```
❌ GET /Users
❌ GET /user-profiles
✅ GET /users
✅ GET /user-profiles
```

### 계층적 관계

```
# 사용자의 게시물
GET /users/123/posts
POST /users/123/posts

# 게시물의 댓글
GET /users/123/posts/456/comments
POST /users/123/posts/456/comments
```

### 필터링 및 정렬

```
# 필터링
GET /users?role=admin
GET /users?status=active&role=admin

# 정렬
GET /users?sort=-createdAt
GET /users?sort=name,-createdAt

# 필드 선택
GET /users?fields=id,name,email
```

## API 버전 관리 {#versioning}

### URL 경로 버전

```
GET /v1/users
GET /v2/users
```

**장점**:
- 명확한 버전 구분
- 라우팅 간단
- 캐싱 용이

**단점**:
- URL 변경
- 여러 버전 유지 필요

### 헤더 버전

```
GET /users
Accept: application/vnd.myapi.v1+json
```

**장점**:
- URL 변경 없음
- 깔끔한 URL

**단점**:
- 복잡성 증가
- 캐싱 어려움
- 문서화 어려움

### 버전 관리 전략

```
v1 (2024-01-01): 초기 출시
v2 (2025-01-01): 사용자 모델 변경
v3 (2026-01-01): 인증 방식 변경

각 버전 최소 2년 지원
이전 버전 사용자에게 6개월 전 통보
```

## 페이지네이션과 필터링 {#pagination}

### 오프셋 기반

```
GET /users?page=2&limit=20

Response:
{
  "data": [...],
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

**장점**:
- 구현 간단
- 임의의 페이지로 이동 가능

**단점**:
- 대량 데이터에서 느림
- 데이터 변경 시 일관성 문제

### 커서 기반

```
GET /users?cursor=abc123&limit=20

Response:
{
  "data": [...],
  "pagination": {
    "nextCursor": "def456",
    "hasMore": true
  }
}
```

**장점**:
- 대량 데이터에서 빠름
- 일관성 보장

**단점**:
- 임의의 페이지로 이동 불가
- 구현 복잡

### 필터링

```
# 단일 필터
GET /users?role=admin

# 다중 필터
GET /users?role=admin&status=active

# 범위 필터
GET /users?createdAt>=2024-01-01&createdAt<=2024-12-31

# 검색
GET /users?search=john
```

## 에러 처리 표준화 {#error}

### 에러 응답 형식

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "email",
        "message": "Invalid email format"
      },
      {
        "field": "password",
        "message": "Password must be at least 8 characters"
      }
    ]
  }
}
```

### 에러 코드 표준화

```
AUTHENTICATION_ERROR: 인증 실패
AUTHORIZATION_ERROR: 권한 없음
VALIDATION_ERROR: 유효성 검사 실패
NOT_FOUND: 리소스 없음
CONFLICT: 리소스 충돌
INTERNAL_ERROR: 서버 오류
```

### 에러 로깅

```javascript
// 서버 측 로깅
app.use((err, req, res, next) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    body: req.body,
    userId: req.user?.id
  });
  
  res.status(err.status || 500).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message
    }
  });
});
```

## 보안 및 인증 {#security}

### JWT 인증

```javascript
// 토큰 생성
const token = jwt.sign(
  { userId: user.id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);

// 토큰 검증
app.use((req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: { code: 'AUTHENTICATION_ERROR' } });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: { code: 'AUTHENTICATION_ERROR' } });
  }
});
```

### Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15분
  max: 100, // 요청 횟수
  message: { error: { code: 'RATE_LIMIT_EXCEEDED' } }
});

app.use('/api/', limiter);
```

### CORS 설정

```javascript
const cors = require('cors');

app.use(cors({
  origin: ['https://example.com', 'https://app.example.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
```

## GraphQL vs REST {#graphql}

### REST의 한계

```
# 과소Fetching
GET /users/123
→ id, name, email, role, createdAt, updatedAt (필요 없는 필드 포함)

# 과다Fetching
GET /posts/456
→ postId, title, content
GET /users/123 (작성자 정보 필요)
→ id, name, email (두 번의 요청)
```

### GraphQL 해결

```graphql
query {
  post(id: 456) {
    title
    content
    author {
      name
      email
    }
  }
}
```

**장점**:
- 필요한 데이터만 조회
- 한 번의 요청으로 여러 리소스
- 강력한 타입 시스템
- 자동 문서화

**단점**:
- 학습 곡선
- 캐싱 복잡
- Over-fetching 위험
- N+1 문제

### 언제 무엇을 사용할까?

**REST 선택**:
- 간단한 CRUD 애플리케이션
- 캐싱이 중요한 경우
- 팀이 REST에 익숙한 경우
- 파일 업로드/다운로드

**GraphQL 선택**:
- 복잡한 데이터 관계
- 모바일 앱 (대역폭 절약)
- 빠른 반복 필요
- 여러 클라이언트 (웹, 모바일, 태블릿)

## 결론: 일관성이 핵심이다 {#conclusion}

### 핵심 원칙

1. **일관성**: 모든 엔드포인트가 동일한 패턴 따름
2. **문서화**: 완전하고 정확한 문서
3. **버전 관리**: 명확한 버전 정책
4. **에러 처리**: 표준화된 에러 응답
5. **보안**: 인증, 인가, Rate Limiting

### 체크리스트

```
□ 리소스 기반 URL 설계
□ HTTP 메서드 의미 준수
□ 상태 코드 표준화
□ 일관된 네이밍 컨벤션
□ 페이지네이션 구현
□ 필터링 및 정렬 지원
□ 표준화된 에러 응답
□ JWT 또는 OAuth2 인증
□ Rate Limiting 적용
□ CORS 설정
□ API 버전 관리
□ 완전한 문서화 (Swagger/OpenAPI)
```

### 추가 자료

- [REST API Design Best Practices](https://restfulapi.net/)
- [GraphQL Official Docs](https://graphql.org/learn/)
- [OpenAPI Specification](https://swagger.io/specification/)
- [Microsoft API Design Guidelines](https://docs.microsoft.com/en-us/azure/architecture/best-practices/api-design)

API 설계는 예술입니다. 일관성을 유지하고, 개발자 경험을 우선시하세요.

---

**관련 글**:
- [TypeScript 고급 타입 패턴](/insights/typescript-advanced-patterns)
- [Docker 컨테이너 최적화](/insights/docker-optimization)
- [스타트업 기술 스택 선택 가이드](/insights/startup-tech-stack-guide)
