# FDE 프로젝트 메모리

## 아키텍처 결정
- 홈페이지와 한줄모임초대 서비스를 함께 운영/개발; 코인 자동매매는 개발 예정
- 프론트엔드/백엔드 분리 아키텍처

## 기술 스택 결정

### 프론트엔드 (홈페이지)
- 빌드: Vite
- 프론트엔드: React + TypeScript
- 스타일링: Tailwind CSS
- 3D: React Three Fiber + Drei
- 애니메이션: GSAP + Framer Motion
- 배포: Cloudflare Pages + Workers

### 향후 백엔드 (코인자동매매)
- 언어: Python 3.11+
- 프레임워크: FastAPI
- 거래소: Binance (CCXT 라이브러리)
- DB: PostgreSQL (메인) + Redis (캐시)
- 실시간: WebSocket
- 스케줄러: APScheduler 또는 Celery
- 배포: Docker + Docker Compose

## Obsidian 연계 규칙
- 스펙: `E:\home vault\200_PROJECT\Homepage\`
- 개발 노트: `E:\home vault\100_HOME\Dev\`
- 결정 사항: Obsidian에 기록 후 코드에 링크

## 교훈
- (문제 해결하며 기록)
