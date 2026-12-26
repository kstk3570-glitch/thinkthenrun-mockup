---
title: "Docker 컨테이너 최적화: 이미지 크기 90% 줄이기"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: [Docker, 컨테이너, 최적화, 이미지 크기]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: 왜 Docker 최적화인가?"
    level: 2
  - id: multistage
    text: "1. 멀티스테이지 빌드"
    level: 2
  - id: base-image
    text: "2. 기본 이미지 선택"
    level: 2
  - id: layer
    text: "3. 레이어 최적화"
    level: 2
  - id: cache
    text: "4. 빌드 캐시 활용"
    level: 2
  - id: ignore
    text: "5. .dockerignore 활용"
    level: 2
  - id: security
    text: "6. 보안 최적화"
    level: 2
  - id: monitoring
    text: "7. 모니터링 및 디버깅"
    level: 2
  - id: conclusion
    text: "결론: 최적화는 지속적이다"
    level: 2
readingTime: 10
---

Docker 이미지가 크면 빌드 시간이 길어지고, 배포가 느려지고, 저장소 비용이 증가합니다. 이번 글에서는 Docker 이미지를 90%까지 줄이는 실전 최적화 기법을 소개합니다.

## 서론: 왜 Docker 최적화인가? {#intro}

### Docker 이미지 크기의 영향

**큰 이미지의 문제**:
- 빌드 시간 증가 (10분 → 1분)
- 배포 시간 증가 (5분 → 30초)
- 저장소 비용 증가 (10GB → 1GB)
- 네트워크 대역폭 낭비
- 보안 취약점 증가

**실제 사례**:
```
최적화 전:
- Node.js 앱: 1.2GB
- 빌드 시간: 8분
- 배포 시간: 4분

최적화 후:
- Node.js 앱: 120MB (90% 감소)
- 빌드 시간: 1분 (87% 감소)
- 배포 시간: 30초 (87% 감소)
```

### 최적화 목표

- 이미지 크기: 90% 이상 감소
- 빌드 시간: 50% 이상 단축
- 보안: 취약점 최소화
- 유지보수: 쉬운 관리

## 1. 멀티스테이지 빌드 {#multistage}

### 기본 개념

빌드 단계와 실행 단계를 분리합니다.

**최적화 전**:
```dockerfile
FROM node:18

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```
→ 이미지 크기: 1.2GB (빌드 도구 포함)

**최적화 후**:
```dockerfile
# 빌드 스테이지
FROM node:18 AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 실행 스테이지
FROM node:18-alpine

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

EXPOSE 3000
CMD ["node", "dist/index.js"]
```
→ 이미지 크기: 120MB (90% 감소)

### React 앱 최적화

```dockerfile
# 빌드 스테이지
FROM node:18 AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 실행 스테이지 (Nginx)
FROM nginx:alpine

COPY --from=builder /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Python 앱 최적화

```dockerfile
# 빌드 스테이지
FROM python:3.11 AS builder

WORKDIR /app
COPY requirements.txt .
RUN pip wheel --no-cache-dir --no-deps --wheel-dir /app/wheels -r requirements.txt

# 실행 스테이지
FROM python:3.11-slim

WORKDIR /app
COPY --from=builder /app/wheels /wheels
COPY --from=builder /app/requirements.txt .
RUN pip install --no-cache /wheels/*

COPY . .
CMD ["python", "app.py"]
```

## 2. 기본 이미지 선택 {#base-image}

### 이미지 크기 비교

| 이미지 | 크기 | 용도 |
|--------|------|------|
| `node:18` | 1.0GB | 개발 환경 |
| `node:18-bullseye` | 800MB | 프로덕션 |
| `node:18-bullseye-slim` | 200MB | 프로덕션 (경량) |
| `node:18-alpine` | 120MB | 프로덕션 (최소) |
| `node:18-distroless` | 90MB | 프로덕션 (보안) |

### Alpine 사용

```dockerfile
# Debian 기반 (크지만 호환성 좋음)
FROM node:18-bullseye-slim

# Alpine 기반 (작지만 호환성 제한)
FROM node:18-alpine
```

**Alpine 주의사항**:
- musl libc 사용 (glibc 아님)
- 일부 native 모듈 컴파일 실패 가능
- DNS 문제 발생 가능

**해결**:
```dockerfile
FROM node:18-alpine

# DNS 문제 해결
RUN echo "hosts: files dns" > /etc/nsswitch.conf

# native 모듈 빌드 도구
RUN apk add --no-cache python3 make g++
```

### Distroless 이미지

```dockerfile
FROM gcr.io/distroless/nodejs18-debian11

COPY --from=builder /app/dist /app/dist
COPY --from=builder /app/node_modules /app/node_modules

WORKDIR /app
CMD ["dist/index.js"]
```

**장점**:
- 최소한의 패키지 (보안 강화)
- 쉘 없음 (공격 표면 감소)
- 매우 작은 크기

**단점**:
- 디버깅 어려움
- 제한된 기능

## 3. 레이어 최적화 {#layer}

### 레이어 캐싱 이해

Docker는 각 명령어를 레이어로 캐싱합니다.

**나쁜 예**:
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY . .
RUN npm install
```
→ `COPY . .`가 변경되면 `npm install`도 다시 실행

**좋은 예**:
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
```
→ `package.json`이 변경되지 않으면 `npm ci` 캐시 사용

### 명령어 순서 최적화

```dockerfile
FROM node:18-alpine

WORKDIR /app

# 자주 변경되지 않는 것부터
COPY package*.json ./
RUN npm ci

# 자주 변경되는 것
COPY . .

# 빌드
RUN npm run build
```

### RUN 명령어 결합

```dockerfile
# 나쁜 예: 여러 레이어
RUN apt-get update
RUN apt-get install -y curl
RUN apt-get install -y git
RUN rm -rf /var/lib/apt/lists/*

# 좋은 예: 하나의 레이어
RUN apt-get update && \
    apt-get install -y curl git && \
    rm -rf /var/lib/apt/lists/*
```

### 캐시 무효화 방지

```dockerfile
# 나쁜 예: 전체 파일 복사
COPY . .
RUN npm ci

# 좋은 예: package.json만 먼저
COPY package*.json ./
RUN npm ci
COPY . .
```

## 4. 빌드 캐시 활용 {#cache}

### BuildKit 활성화

```bash
# BuildKit 활성화
export DOCKER_BUILDKIT=1

# 또는 docker-compose.yml
version: '3.8'
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
```

### 캐시 마운트

```dockerfile
# syntax=docker/dockerfile:1

FROM node:18-alpine

WORKDIR /app

# npm 캐시 마운트
RUN --mount=type=cache,target=/root/.npm \
    npm ci

# 또는 yarn
RUN --mount=type=cache,target=/root/.yarn-cache \
    yarn install --frozen-lockfile
```

### GitHub Actions 캐시

```yaml
name: Docker Build

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v3
      
      - name: Cache Docker layers
        uses: actions/cache@v3
        with:
          path: /tmp/.buildx-cache
          key: ${{ runner.os }}-buildx-${{ github.sha }}
          restore-keys: |
            ${{ runner.os }}-buildx-
      
      - name: Build
        uses: docker/build-push-action@v5
        with:
          context: .
          push: false
          cache-from: type=local,src=/tmp/.buildx-cache
          cache-to: type=local,dest=/tmp/.buildx-cache-new,mode=max
```

## 5. .dockerignore 활용 {#ignore}

### 기본 .dockerignore

```
# Git
.git
.gitignore

# Node
node_modules
npm-debug.log
yarn-error.log

# Docker
Dockerfile
docker-compose.yml
.dockerignore

# OS
.DS_Store
Thumbs.db

# IDE
.vscode
.idea
*.swp
*.swo

# Documentation
README.md
LICENSE
docs/

# Tests
coverage/
.nyc_output/
*.test.js
*.spec.js

# CI/CD
.github/
.gitlab-ci.yml
.travis.yml

# Environment
.env
.env.local
.env.*.local
```

### 효과

```
최적화 전:
- 빌드 컨텍스트: 500MB
- 빌드 시간: 5분

최적화 후:
- 빌드 컨텍스트: 50MB (90% 감소)
- 빌드 시간: 1분 (80% 감소)
```

## 6. 보안 최적화 {#security}

### non-root 사용자

```dockerfile
FROM node:18-alpine

WORKDIR /app

# non-root 사용자 생성
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# 파일 소유권 변경
COPY --chown=nodejs:nodejs . .

# 사용자 전환
USER nodejs

EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### 민감한 정보 제외

```dockerfile
# 나쁜 예: 시크릿 포함
COPY .env .env
ENV DATABASE_PASSWORD=secret

# 좋은 예: 런타임에 주입
# .env는 .dockerignore에 추가
ENV DATABASE_URL=${DATABASE_URL}
```

### 취약점 스캔

```bash
# Trivy 사용
$ trivy image myapp:latest

# Snyk 사용
$ snyk container test myapp:latest

# Docker Scout 사용
$ docker scout cves myapp:latest
```

### 최소 권한 원칙

```dockerfile
# 불필요한 패키지 제거
RUN apt-get update && \
    apt-get install -y --no-install-recommends curl && \
    apt-get purge -y --auto-remove && \
    rm -rf /var/lib/apt/lists/*

# 읽기 전용 파일시스템
# docker run --read-only myapp

# capabilities 제한
# docker run --cap-drop=ALL --cap-add=NET_BIND_SERVICE myapp
```

## 7. 모니터링 및 디버깅 {#monitoring}

### 헬스체크

```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY . .

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "dist/index.js"]
```

### 로그 최적화

```dockerfile
# JSON 로그 포맷
ENV LOG_FORMAT=json

# 로그 레벨
ENV LOG_LEVEL=info

# 로그 드라이버 설정
# docker run --log-driver=json-file --log-opt max-size=10m myapp
```

### 디버깅 도구

```dockerfile
# 개발 환경용
FROM node:18

WORKDIR /app
COPY . .

# 디버깅 도구 설치
RUN npm install -g node-inspector

EXPOSE 3000 9229
CMD ["node", "--inspect=0.0.0.0:9229", "dist/index.js"]
```

### 멀티스테이지 디버깅

```dockerfile
# 프로덕션
FROM node:18-alpine AS production
WORKDIR /app
COPY --from=builder /app/dist ./dist
CMD ["node", "dist/index.js"]

# 개발
FROM node:18 AS development
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "run", "dev"]
```

## 결론: 최적화는 지속적이다 {#conclusion}

### 핵심 원칙

1. **멀티스테이지 빌드**: 빌드 도구와 실행 환경 분리
2. **작은 기본 이미지**: alpine, slim, distroless 사용
3. **레이어 최적화**: 캐시 활용, 명령어 순서 최적화
4. **불필요한 파일 제외**: .dockerignore 활용
5. **보안 우선**: non-root 사용자, 취약점 스캔

### 체크리스트

```
□ 멀티스테이지 빌드 사용
□ alpine 또는 slim 이미지 사용
□ .dockerignore 설정
□ 불필요한 패키지 제거
□ non-root 사용자 사용
□ 헬스체크 추가
□ 민감한 정보 제외
□ 취약점 스캔 실행
□ 빌드 캐시 활용
□ 레이어 수 최소화
```

### 추가 자료

- [Docker Best Practices](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Docker Security](https://docs.docker.com/engine/security/)
- [Hadolint](https://github.com/hadolint/hadolint) (Dockerfile 린터)

최적화는 한 번으로 끝나는 작업이 아닙니다. 지속적으로 모니터링하고 개선하세요.

---

**관련 글**:
- [Vite 빌드 최적화: 번들 크기 50% 줄이기](/insights/vite-bundle-optimization)
- [React 성능 최적화](/insights/react-performance-optimization)
- [Git 고급 명령어](/insights/git-advanced-commands)
