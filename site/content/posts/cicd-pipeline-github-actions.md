---
title: "CI/CD 파이프라인 구축: GitHub Actions로 자동 배포하기"
date: 2026-12-27
updated: 2026-12-27
category: use-cases
tags: [CI/CD, GitHub Actions, 자동 배포, DevOps]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: CI/CD가 중요한 이유"
    level: 2
  - id: concepts
    text: "CI/CD 개념 이해"
    level: 2
  - id: github-actions
    text: "GitHub Actions 기초"
    level: 2
  - id: build
    text: "빌드 자동화"
    level: 2
  - id: test
    text: "테스트 자동화"
    level: 2
  - id: deploy
    text: "배포 자동화"
    level: 2
  - id: advanced
    text: "고급 기능"
    level: 2
  - id: conclusion
    text: "결론: 자동화의 이점"
    level: 2
readingTime: 10
---

CI/CD는 현대 소프트웨어 개발의 핵심입니다. 수동 배포의 위험과 번거로움을 제거하고, 빠르고 안정적인 배포를 가능하게 합니다. 이번 글에서는 GitHub Actions로 CI/CD 파이프라인을 구축하는 방법을 다룹니다.

## 서론: CI/CD가 중요한 이유 {#intro}

### 수동 배포의 문제

**위험**:
- 인간 실수 가능성
- 일관성 부족
- 배포 시간 길음
- 롤백 어려움

**비용**:
- 개발자 시간 낭비
- 배포 지연
- 버그 발견 지연
- 고객 불만

**실제 사례**:
```
수동 배포:
- 배포 시간: 30분
- 실패율: 15%
- 롤백 시간: 1시간

CI/CD 도입 후:
- 배포 시간: 5분
- 실패율: 2%
- 롤백 시간: 1분
```

### CI/CD의 이점

**개발 속도**:
- 자동 빌드/테스트/배포
- 빠른 피드백
- 지속적인 통합

**품질 향상**:
- 자동 테스트
- 코드 품질 검사
- 보안 취약점 검사

**안정성**:
- 일관된 배포
- 빠른 롤백
- 모니터링 통합

## CI/CD 개념 이해 {#concepts}

### CI (Continuous Integration)

**정의**: 코드 변경을 자동으로 빌드하고 테스트

**과정**:
```
코드 푸시 → 빌드 → 테스트 → 코드 품질 검사
```

**이점**:
- 버그 조기 발견
- 통합 문제 감소
- 코드 품질 유지

### CD (Continuous Delivery/Deployment)

**Continuous Delivery**:
```
코드 푸시 → 빌드 → 테스트 → 스테이징 배포 → (수동 승인) → 프로덕션 배포
```

**Continuous Deployment**:
```
코드 푸시 → 빌드 → 테스트 → 프로덕션 자동 배포
```

## GitHub Actions 기초 {#github-actions}

### 워크플로 구조

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build
        run: npm run build
```

### 주요 개념

**Workflow**: 자동화 작업 흐름
**Event**: 워크플로 트리거 (push, pull_request 등)
**Job**: 워크플로 내 작업 단위
**Step**: Job 내 개별 단계
**Action**: 재사용 가능한 단계

## 빌드 자동화 {#build}

### Node.js 프로젝트

```yaml
name: Build

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: build-output
          path: dist/
```

### Docker 이미지 빌드

```yaml
name: Docker Build

on:
  push:
    branches: [main]
    tags: ['v*']

jobs:
  docker:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3
      
      - name: Login to Docker Hub
        uses: docker/login-action@v3
        with:
          username: ${{ secrets.DOCKERHUB_USERNAME }}
          password: ${{ secrets.DOCKERHUB_TOKEN }}
      
      - name: Build and push
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: |
            user/app:latest
            user/app:${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max
```

## 테스트 자동화 {#test}

### 단위 테스트

```yaml
name: Test

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Upload coverage
        uses: actions/upload-artifact@v4
        with:
          name: coverage
          path: coverage/
```

### E2E 테스트

```yaml
name: E2E Tests

on:
  push:
    branches: [main]

jobs:
  e2e:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      
      - name: Install dependencies
        run: npm ci
      
      - name: Install Playwright
        run: npx playwright install --with-deps
      
      - name: Run E2E tests
        run: npm run test:e2e
      
      - name: Upload test results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

## 배포 자동화 {#deploy}

### Cloudflare Pages

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Cloudflare Pages
        uses: cloudflare/pages-action@v1
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: my-project
          directory: dist
```

### AWS S3 + CloudFront

```yaml
name: Deploy to AWS

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
      
      - name: Build
        run: |
          npm ci
          npm run build
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      
      - name: Deploy to S3
        run: |
          aws s3 sync dist/ s3://my-bucket/ --delete
      
      - name: Invalidate CloudFront cache
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

### Vercel

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

## 고급 기능 {#advanced}

### 환경별 배포

```yaml
name: Deploy

on:
  push:
    branches:
      - main    # 프로덕션
      - staging # 스테이징
      - develop # 개발

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    environment: ${{ github.ref_name }}
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy
        run: |
          if [ "${{ github.ref_name }}" = "main" ]; then
            echo "Deploying to production"
            # 프로덕션 배포
          elif [ "${{ github.ref_name }}" = "staging" ]; then
            echo "Deploying to staging"
            # 스테이징 배포
          else
            echo "Deploying to development"
            # 개발 배포
          fi
```

### Slack 알림

```yaml
name: Notify

on:
  workflow_run:
    workflows: ["CI/CD Pipeline"]
    types: [completed]

jobs:
  notify:
    runs-on: ubuntu-latest
    
    steps:
      - name: Notify Slack
        uses: 8398a7/action-slack@v3
        with:
          status: ${{ job.status }}
          channel: '#deployments'
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK }}
```

### 캐시 최적화

```yaml
name: Build with Cache

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Cache node modules
        uses: actions/cache@v4
        with:
          path: ~/.npm
          key: ${{ runner.os }}-node-${{ hashFiles('**/package-lock.json') }}
          restore-keys: |
            ${{ runner.os }}-node-
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
```

## 결론: 자동화의 이점 {#conclusion}

### 핵심 원칙

1. **자동화**: 모든 것을 자동화
2. **빠른 피드백**: 테스트는 빠르게
3. **일관성**: 동일한 과정 반복
4. **모니터링**: 배포 후 모니터링

### 체크리스트

```
□ GitHub Actions 워크플로 작성
□ 빌드 자동화
□ 테스트 자동화 (단위, E2E)
□ 코드 품질 검사 (ESLint, Prettier)
□ 보안 취약점 검사
□ 배포 자동화
□ 환경별 배포 설정
□ 알림 설정 (Slack, Email)
□ 캐시 최적화
□ 롤백 전략 수립
```

### 추가 자료

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub Actions Marketplace](https://github.com/marketplace?type=actions)
- [Awesome Actions](https://github.com/sdras/awesome-actions)

CI/CD는 한 번 설정하면 계속해서 이점을 제공합니다. 지금 바로 시작하세요.

---

**관련 글**:
- [Docker 컨테이너 최적화](/insights/docker-optimization)
- [Git 고급 명령어](/insights/git-advanced-commands)
- [스타트업 기술 스택 선택 가이드](/insights/startup-tech-stack-guide)
