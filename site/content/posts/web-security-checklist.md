---
title: "웹 보안 체크리스트: 출시 전 반드시 확인해야 할 20가지"
date: 2026-12-27
updated: 2026-12-27
category: guide
tags: [보안, 웹 보안, 체크리스트, XSS, CSRF]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: 보안은 선택이 아니다"
    level: 2
  - id: authentication
    text: "1. 인증 및 권한 관리"
    level: 2
  - id: input
    text: "2. 입력 검증 및 sanitization"
    level: 2
  - id: xss
    text: "3. XSS 방지"
    level: 2
  - id: csrf
    text: "4. CSRF 방지"
    level: 2
  - id: sql
    text: "5. SQL Injection 방지"
    level: 2
  - id: https
    text: "6. HTTPS 및 TLS"
    level: 2
  - id: headers
    text: "7. 보안 헤더"
    level: 2
  - id: data
    text: "8. 데이터 보호"
    level: 2
  - id: dependencies
    text: "9. 의존성 보안"
    level: 2
  - id: monitoring
    text: "10. 모니터링 및 로깅"
    level: 2
  - id: conclusion
    text: "결론: 보안은 과정이다"
    level: 2
readingTime: 12
---

보안 취약점은 한 번의 실수로 모든 것을 잃을 수 있습니다. 데이터 유출, 서비스 마비, 신뢰 손실은 회복하기 어렵습니다. 이번 글에서는 출시 전 반드시 확인해야 할 20가지 보안 체크리스트를 제공합니다.

## 서론: 보안은 선택이 아니다 {#intro}

### 보안 침해의 비용

**평균 비용** (2026년):
- 데이터 유출: 평균 $4.45M
- 서비스 마비: 시간당 $100K 이상
- 신뢰 손실: 측정 불가

**실제 사례**:
```
2024년 A사: SQL Injection으로 100만 건 데이터 유출
- 벌금: $2M
- 소송: $5M
- 신뢰 손실: 고객 30% 이탈

2025년 B사: XSS로 세션 하이재킹
- 고객 계정 5만 개 해킹
- 서비스 2주간 마비
- 브랜드 이미지 추락
```

### 보안 원칙

1. **Defense in Depth**: 여러 층의 보안
2. **Least Privilege**: 최소 권한 원칙
3. **Fail Secure**: 실패 시 안전하게
4. **Zero Trust**: 아무도 신뢰하지 마라

## 1. 인증 및 권한 관리 {#authentication}

### 비밀번호 정책

```javascript
// 좋은 비밀번호 정책
const passwordPolicy = {
  minLength: 12,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecial: true,
  maxAttempts: 5,
  lockoutDuration: 15 * 60 * 1000 // 15분
};

// 비밀번호 해싱 (bcrypt)
const bcrypt = require('bcrypt');
const saltRounds = 12;

async function hashPassword(password) {
  return await bcrypt.hash(password, saltRounds);
}

async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}
```

### JWT 보안

```javascript
// JWT 생성
const token = jwt.sign(
  { userId: user.id, role: user.role },
  process.env.JWT_SECRET,
  {
    expiresIn: '1h', // 짧은 만료 시간
    algorithm: 'HS256' // 강력한 알고리즘
  }
);

// JWT 검증
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET, {
    algorithms: ['HS256'] // 허용된 알고리즘만
  });
} catch (err) {
  // 토큰 만료 또는 유효하지 않음
}
```

### 세션 관리

```javascript
// 세션 설정
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: true, // HTTPS만
    httpOnly: true, // JavaScript 접근 불가
    sameSite: 'strict', // CSRF 방지
    maxAge: 24 * 60 * 60 * 1000 // 24시간
  }
}));

// 세션 재생성 (로그인 시)
app.post('/login', (req, res) => {
  req.session.regenerate((err) => {
    // 세션 ID 변경
  });
});
```

## 2. 입력 검증 및 sanitization {#input}

### 서버 측 검증

```javascript
const { body, validationResult } = require('express-validator');

app.post('/users', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 12 }),
  body('age').isInt({ min: 0, max: 120 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  // 안전한 데이터 처리
});
```

### 클라이언트 측 검증

```javascript
// 클라이언트 검증은 사용자 경험용, 보안용 아님
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// 항상 서버 측에서도 검증
```

### 파일 업로드 검증

```javascript
const multer = require('multer');

const upload = multer({
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB 제한
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

app.post('/upload', upload.single('file'), (req, res) => {
  // 파일 처리
});
```

## 3. XSS 방지 {#xss}

### 출력 인코딩

```javascript
// React는 기본적으로 XSS 방지
function Component({ userInput }) {
  return <div>{userInput}</div>; // 자동 인코딩
}

// dangerouslySetInnerHTML 사용 시 주의
function DangerousComponent({ html }) {
  // DOMPurify로 sanitization
  const clean = DOMPurify.sanitize(html);
  return <div dangerouslySetInnerHTML={{ __html: clean }} />;
}
```

### Content Security Policy

```javascript
// CSP 헤더 설정
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', 
    "default-src 'self'; " +
    "script-src 'self' 'unsafe-inline'; " +
    "style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data: https:; " +
    "font-src 'self'; " +
    "connect-src 'self'; " +
    "frame-ancestors 'none';"
  );
  next();
});
```

### HttpOnly 쿠키

```javascript
// JavaScript로 접근 불가한 쿠키
res.cookie('session', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict'
});
```

## 4. CSRF 방지 {#csrf}

### CSRF 토큰

```javascript
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

app.use(csrfProtection);

// 토큰을 폼에 포함
app.get('/form', (req, res) => {
  res.render('form', { csrfToken: req.csrfToken() });
});

// POST 요청 검증
app.post('/submit', csrfProtection, (req, res) => {
  // CSRF 토큰 자동 검증
});
```

### SameSite 쿠키

```javascript
res.cookie('session', token, {
  sameSite: 'strict' // 또는 'lax'
});
```

## 5. SQL Injection 방지 {#sql}

### Parameterized Queries

```javascript
// 나쁜 예 (취약)
const query = `SELECT * FROM users WHERE id = ${userId}`;

// 좋은 예 (안전)
const query = 'SELECT * FROM users WHERE id = $1';
const result = await pool.query(query, [userId]);
```

### ORM 사용

```javascript
// Prisma 예시
const user = await prisma.user.findUnique({
  where: { id: userId }
});

// Sequelize 예시
const user = await User.findOne({
  where: { id: userId }
});
```

## 6. HTTPS 및 TLS {#https}

### HTTPS 강제

```javascript
// HTTP를 HTTPS로 리디렉트
app.use((req, res, next) => {
  if (req.headers['x-forwarded-proto'] !== 'https') {
    return res.redirect(`https://${req.headers.host}${req.url}`);
  }
  next();
});
```

### TLS 설정

```javascript
const https = require('https');
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem'),
  minVersion: 'TLSv1.2', // TLS 1.2 이상만
  ciphers: [
    'ECDHE-ECDSA-AES128-GCM-SHA256',
    'ECDHE-RSA-AES128-GCM-SHA256',
    // 강력한 cipher만
  ].join(':')
};

https.createServer(options, app).listen(443);
```

## 7. 보안 헤더 {#headers}

### Helmet 사용

```javascript
const helmet = require('helmet');

app.use(helmet());

// 또는 개별 설정
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    // ...
  }
}));

app.use(helmet.hsts({
  maxAge: 31536000, // 1년
  includeSubDomains: true,
  preload: true
}));

app.use(helmet.noSniff());
app.use(helmet.frameguard({ action: 'deny' }));
app.use(helmet.xssFilter());
```

## 8. 데이터 보호 {#data}

### 민감한 데이터 암호화

```javascript
const crypto = require('crypto');

function encrypt(text) {
  const algorithm = 'aes-256-cbc';
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);
  
  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  
  return { encrypted, iv: iv.toString('hex') };
}
```

### 로그에서 민감한 정보 제거

```javascript
// 나쁜 예
logger.info(`User login: ${email}, password: ${password}`);

// 좋은 예
logger.info(`User login: ${email}`);
// 비밀번호는 절대 로깅하지 않음
```

## 9. 의존성 보안 {#dependencies}

### 정기적 취약점 검사

```bash
# npm audit
$ npm audit

# 자동 수정
$ npm audit fix

# Snyk 사용
$ snyk test
$ snyk monitor
```

### CI/CD 통합

```yaml
# GitHub Actions
name: Security
on: [push, pull_request]
jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Snyk
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
```

## 10. 모니터링 및 로깅 {#monitoring}

### 보안 이벤트 로깅

```javascript
// 로그인 실패 로깅
logger.warn('Login failed', {
  email: req.body.email,
  ip: req.ip,
  userAgent: req.headers['user-agent'],
  timestamp: new Date().toISOString()
});

// 권한 위반 로깅
logger.error('Unauthorized access attempt', {
  userId: req.user?.id,
  path: req.path,
  method: req.method,
  ip: req.ip
});
```

### 이상 징후 감지

```javascript
// Rate limiting 초과 감지
if (req.rateLimit.remaining === 0) {
  logger.warn('Rate limit exceeded', {
    ip: req.ip,
    path: req.path
  });
}

// 비정상적인 요청 패턴 감지
if (suspiciousPattern(req)) {
  logger.alert('Suspicious activity detected', {
    ip: req.ip,
    pattern: getPattern(req)
  });
}
```

## 결론: 보안은 과정이다 {#conclusion}

### 보안 체크리스트

```
인증 및 권한:
□ 비밀번호 해싱 (bcrypt, argon2)
□ JWT 보안 설정
□ 세션 관리
□ MFA 구현 (선택)

입력 검증:
□ 서버 측 검증
□ 클라이언트 측 검증 (UX용)
□ 파일 업로드 검증
□ SQL Injection 방지

XSS/CSRF:
□ 출력 인코딩
□ CSP 헤더
□ CSRF 토큰
□ SameSite 쿠키

HTTPS/TLS:
□ HTTPS 강제
□ TLS 1.2 이상
□ 강력한 cipher
□ HSTS 헤더

보안 헤더:
□ Helmet 사용
□ CSP 설정
□ X-Frame-Options
□ X-Content-Type-Options

데이터 보호:
□ 민감한 데이터 암호화
□ 로그에서 민감 정보 제거
□ 안전한 키 관리
□ 정기적 백업

의존성:
□ npm audit 정기 실행
□ Snyk 통합
□ 자동 업데이트
□ 취약점 모니터링

모니터링:
□ 보안 이벤트 로깅
□ 이상 징후 감지
□ 실시간 알림
□ 정기적 보안 감사
```

### 추가 자료

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/archive/2024/2024_top25_list.html)
- [Node.js Security Checklist](https://blog.risingstack.com/node-js-security-checklist/)
- [Helmet.js](https://helmetjs.github.io/)

보안은 한 번으로 끝나는 작업이 아닙니다. 지속적으로 모니터링하고, 업데이트하고, 개선하세요.

---

**관련 글**:
- [API 설계 모범 사례](/insights/api-design-best-practices)
- [Docker 컨테이너 최적화](/insights/docker-optimization)
- [웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지](/insights/web-accessibility)
