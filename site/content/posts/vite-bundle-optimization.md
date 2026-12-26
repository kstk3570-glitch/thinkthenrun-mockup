---
title: "Vite 빌드 최적화: 번들 크기 50% 줄이기"
date: 2026-12-26
updated: 2026-12-26
category: dev
tags: [Vite, 빌드 최적화, 번들 크기, 성능]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: 왜 빌드 최적화인가?"
    level: 2
  - id: analysis
    text: "번들 분석부터 시작하기"
    level: 2
  - id: code-splitting
    text: "코드 스플리팅 전략"
    level: 2
  - id: tree-shaking
    text: "Tree Shaking 극대화"
    level: 2
  - id: dynamic-import
    text: "Dynamic Import 활용"
    level: 2
  - id: asset-optimization
    text: "에셋 최적화"
    level: 2
  - id: monitoring
    text: "지속적인 모니터링"
    level: 2
  - id: conclusion
    text: "결론: 최적화는 여정이다"
    level: 2
readingTime: 8
---

번들 크기는 사용자 경험과 직접적으로 연결됩니다. 초기 로딩 시간이 1초 증가할 때마다 전환율이 7% 감소한다는 연구 결과가 있습니다. 이번 글에서는 실제 프로젝트에서 Vite 빌드 최적화를 통해 번들 크기를 50% 줄인 경험을 공유합니다.

## 서론: 왜 빌드 최적화인가? {#intro}

프로젝트가 성장함에 따라 번들 크기는 자연스럽게 증가합니다. 처음에는 빠르던 로딩 시간이 점점 느려지고, 모바일 사용자는 특히 불편함을 겪게 됩니다.

**최적화가 필요한 신호**:
- Lighthouse 성능 점수 80점 이하
- 초기 번들 크기 500KB 이상
- First Contentful Paint 2.5초 이상
- Time to Interactive 5초 이상

우리 프로젝트의 초기 상태:
- 전체 번들: 1.2MB (gzip 전)
- three.js: 507KB (전체 번들의 42%)
- 초기 로딩 시간: 4.2초 (3G 기준)

## 번들 분석부터 시작하기 {#analysis}

최적화의 첫 단계는 현재 상태를 정확히 파악하는 것입니다.

### 1. rollup-plugin-visualizer 설치

```bash
npm install -D rollup-plugin-visualizer
```

### 2. vite.config.ts 설정

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      open: true,
      gzipSize: true,
      brotliSize: true,
      filename: 'dist/stats.html'
    })
  ]
})
```

### 3. 빌드 실행

```bash
npm run build
```

빌드 후 `dist/stats.html`이 생성되며, 브라우저에서 열면 번들 구성을 시각적으로 확인할 수 있습니다.

**분석 결과**:
- three.js: 507KB (42%)
- React/ReactDOM: 120KB (10%)
- 비즈니스 로직: 280KB (23%)
- 기타 라이브러리: 293KB (25%)

## 코드 스플리팅 전략 {#code-splitting}

코드 스플리팅은 번들 크기를 줄이는 가장 효과적인 방법입니다.

### 1. Route-based Code Splitting

React Router를 사용하는 경우, 각 라우트를 동적으로 import합니다.

```typescript
// Before
import Home from './pages/Home'
import Services from './pages/Services'
import Insights from './pages/Insights'

// After
const Home = lazy(() => import('./pages/Home'))
const Services = lazy(() => import('./pages/Services'))
const Insights = lazy(() => import('./pages/Insights'))
```

**효과**: 초기 번들에서 각 페이지 코드가 제외되어 30% 크기 감소

### 2. Component-based Code Splitting

무거운 컴포넌트는 필요할 때만 로드합니다.

```typescript
// 3D 뷰어 컴포넌트
const MannequinViewer = lazy(() => import('./components/Mannequin'))

function Home() {
  return (
    <Suspense fallback={<div>Loading 3D...</div>}>
      <MannequinViewer />
    </Suspense>
  )
}
```

**효과**: three.js(507KB)가 초기 로딩에서 제외되어 42% 크기 감소

### 3. Vendor Chunk 분리

자주 변경되지 않는 라이브러리를 별도 청크로 분리합니다.

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-three': ['three'],
          'vendor-utils': ['date-fns', 'lodash']
        }
      }
    }
  }
})
```

**효과**: 브라우저 캐싱 효율 향상, 재방문 시 로드 시간 60% 단축

## Tree Shaking 극대화 {#tree-shaking}

Tree Shaking은 사용되지 않는 코드를 제거하는 과정입니다.

### 1. ES6 Module 사용 확인

```typescript
// Bad - CommonJS
const _ = require('lodash')
_.map([1, 2, 3], x => x * 2)

// Good - ES6
import { map } from 'lodash-es'
map([1, 2, 3], x => x * 2)
```

### 2. Named Import 사용

```typescript
// Bad - 전체 import
import * as THREE from 'three'
const scene = new THREE.Scene()

// Good - Named import
import { Scene, PerspectiveCamera } from 'three'
const scene = new Scene()
```

**주의**: three.js의 경우 named import가 타입 호환성 문제로 실패할 수 있습니다. 이 경우 dynamic import가 대안입니다.

### 3. sideEffects 확인

`package.json`에서 `sideEffects: false`를 설정하면 Tree Shaking이 더 효과적으로 작동합니다.

```json
{
  "sideEffects": false
}
```

## Dynamic Import 활용 {#dynamic-import}

Dynamic Import는 코드를 필요할 때만 로드하는 강력한 기능입니다.

### 1. 조건부 로드

```typescript
async function loadHeavyFeature() {
  if (needsHeavyFeature()) {
    const { heavyFunction } = await import('./heavyFeature')
    return heavyFunction()
  }
}
```

### 2. 사용자 상호작용 기반 로드

```typescript
function Component() {
  const [showViewer, setShowViewer] = useState(false)
  
  return (
    <>
      <button onClick={() => setShowViewer(true)}>
        3D 뷰어 열기
      </button>
      {showViewer && (
        <Suspense fallback={<div>Loading...</div>}>
          <Viewer3D />
        </Suspense>
      )}
    </>
  )
}
```

### 3. 실제 적용 사례: three.js 동적 로드

```typescript
import { useEffect, useRef } from 'react'
import type * as THREE_TYPE from 'three'

export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    let THREE: typeof THREE_TYPE
    let cleanupFn: (() => void) | undefined
    
    import('three').then((module) => {
      THREE = module
      const cleanup = initScene(mountRef.current!, THREE)
      cleanupFn = cleanup
    })
    
    return () => {
      cleanupFn?.()
    }
  }, [])
  
  return <div ref={mountRef} />
}
```

**효과**: 초기 번들에서 three.js(507KB) 완전 제외

## 에셋 최적화 {#asset-optimization}

이미지와 폰트도 번들 크기의 중요한 부분입니다.

### 1. 이미지 최적화

```bash
npm install -D vite-plugin-image-optimize
```

```typescript
// vite.config.ts
import imageOptimize from 'vite-plugin-image-optimize'

export default defineConfig({
  plugins: [
    imageOptimize({
      jpg: { quality: 80 },
      png: { quality: 80 },
      webp: { quality: 80 }
    })
  ]
})
```

### 2. 폰트 최적화

```css
/* Before */
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
}

/* After */
@font-face {
  font-family: 'CustomFont';
  src: url('/fonts/custom.woff2') format('woff2');
  font-display: swap; /* 폰트 로드 전 시스템 폰트 표시 */
  unicode-range: U+0000-00FF; /* 필요한 문자만 로드 */
}
```

### 3. Preload 전략

```html
<!-- 중요한 에셋 미리 로드 -->
<link rel="preload" href="/fonts/custom.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/images/hero.webp" as="image" type="image/webp">
```

## 지속적인 모니터링 {#monitoring}

최적화는 일회성 작업이 아닌 지속적인 과정입니다.

### 1. CI/CD에 번들 크기 체크 추가

```yaml
# .github/workflows/bundle-size.yml
name: Bundle Size Check

on: [pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build
      - name: Check bundle size
        run: |
          SIZE=$(du -sm dist/ | cut -f1)
          if [ $SIZE -gt 1000 ]; then
            echo "Bundle size exceeds 1MB!"
            exit 1
          fi
```

### 2. Lighthouse CI 통합

```yaml
# .github/workflows/lighthouse.yml
name: Lighthouse

on: [pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm run build
      - name: Run Lighthouse
        uses: treosh/lighthouse-ci-action@v10
        with:
          configPath: './lighthouserc.json'
```

### 3. 성능 예산 설정

```json
// lighthouserc.json
{
  "ci": {
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.9}],
        "first-contentful-paint": ["error", {"maxNumericValue": 2000}],
        "interactive": ["error", {"maxNumericValue": 5000}],
        "total-byte-weight": ["error", {"maxNumericValue": 1000000}]
      }
    }
  }
}
```

## 결론: 최적화는 여정이다 {#conclusion}

번들 최적화는 한 번으로 끝나는 작업이 아닙니다. 새로운 기능을 추가할 때마다 성능 영향을 평가하고, 지속적으로 모니터링해야 합니다.

**핵심 원칙**:
1. **측정 없이 최적화하지 않는다**: 항상 번들 분석부터 시작
2. **점진적으로 개선한다**: 한 번에 모든 것을 바꾸지 말고, 측정 가능한 개선을 반복
3. **사용자 경험을 우선한다**: 최적화가 사용자 경험에 미치는 영향을 항상 고려
4. **자동화한다**: CI/CD에 성능 체크를 통합하여 회귀 방지

**우리 프로젝트의 결과**:
- 초기 번들: 1.2MB → 580KB (52% 감소)
- three.js: 507KB → 0KB (초기 로딩에서 완전 제외)
- 초기 로딩 시간: 4.2초 → 2.1초 (50% 단축)
- Lighthouse 성능 점수: 72점 → 94점

최적화는 끝이 없는 여정이지만, 작은 개선이 모여 큰 차이를 만듭니다. 오늘부터 번들 분석을 시작해보세요.

---

**관련 글**:
- [Hermes Agent로 개발 워크플로우 자동화하기](/insights/hermes-agent-workflow)
- [웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지](/insights/web-accessibility)
- [JSON-LD와 3D 가이드 구현기](/insights/jsonld-3d-guide)
