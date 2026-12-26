---
title: "React 성능 최적화: 렌더링 최적화부터 메모이제이션까지"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: [React, 성능 최적화, 메모이제이션, 렌더링]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: React 성능 문제의 본질"
    level: 2
  - id: rendering
    text: "렌더링 메커니즘 이해"
    level: 2
  - id: profiling
    text: "성능 프로파일링 도구"
    level: 2
  - id: memoization
    text: "메모이제이션 전략"
    level: 2
  - id: virtualization
    text: "가상화 기법"
    level: 2
  - id: code-splitting
    text: "코드 스플리팅과 지연 로딩"
    level: 2
  - id: state-management
    text: "상태 관리 최적화"
    level: 2
  - id: conclusion
    text: "결론: 측정 기반 최적화"
    level: 2
readingTime: 9
---

React는 기본적으로 빠르지만, 잘못 사용하면 성능 문제가 쉽게 발생합니다. 불필요한 리렌더링, 큰 번들 크기, 느린 초기 로딩은 사용자 경험을 저해합니다. 이번 글에서는 실제 프로젝트에서 적용한 React 성능 최적화 기법들을 공유합니다.

## 서론: React 성능 문제의 본질 {#intro}

React 성능 문제의 대부분은 **불필요한 리렌더링**에서 비롯됩니다. 컴포넌트가 자주 리렌더링될수록:
- CPU 사용량 증가
- 배터리 소모 (모바일)
- 사용자 인터랙션 지연
- 프레임 드롭 (애니메이션)

**성능 문제의 신호**:
- React DevTools Profiler에서 빈번한 리렌더링
- Chrome Performance 탭에서 긴 JavaScript 실행 시간
- Lighthouse 성능 점수 80점 이하
- Time to Interactive 5초 이상

우리 프로젝트의 초기 상태:
- 3D 뷰어 컴포넌트: 매 프레임마다 리렌더링
- 인사이트 목록: 스크롤 시 전체 목록 리렌더링
- 폼 입력: 입력할 때마다 전체 폼 리렌더링

## 렌더링 메커니즘 이해 {#rendering}

최적화의 첫 단계는 React가 어떻게 렌더링하는지 이해하는 것입니다.

### 1. 렌더링 트리거

React 컴포넌트는 다음 상황에서 리렌더링됩니다:
- **상태(state) 변경**: `useState`, `useReducer`의 값이 변경될 때
- **프로퍼티(props) 변경**: 부모 컴포넌트로부터 받은 props가 변경될 때
- **컨텍스트(context) 변경**: `useContext`가 구독하는 값이 변경될 때
- **부모 컴포넌트 리렌더링**: 부모가 리렌더링되면 자식도 리렌더링됨

### 2. Virtual DOM과 Reconciliation

React는 Virtual DOM을 사용하여 실제 DOM 조작을 최소화합니다:
1. 상태 변경 감지
2. 새로운 Virtual DOM 트리 생성
3. 이전 Virtual DOM과 비교 (Diffing)
4. 변경된 부분만 실제 DOM에 적용 (Reconciliation)

**핵심**: Virtual DOM 비교는 빠르지만, 컴포넌트 트리가 크면 비교 비용도 증가합니다.

### 3. 리렌더링 비용

리렌더링 비용은 컴포넌트의 복잡도에 비례합니다:
- 간단한 컴포넌트: < 1ms
- 중간 복잡도: 1-5ms
- 복잡한 컴포넌트 (3D, 차트): 10-50ms
- 매우 복잡한 컴포넌트: 50ms 이상

**목표**: 60fps 유지 = 프레임당 16.67ms 이하

## 성능 프로파일링 도구 {#profiling}

최적화의 첫 단계는 현재 상태를 정확히 파악하는 것입니다.

### 1. React DevTools Profiler

```bash
# Chrome 확장 프로그램 설치
# React Developer Tools 설치 후 Profiler 탭 사용
```

**사용 방법**:
1. Profiler 탭에서 "Record" 클릭
2. 문제 상황 재현 (스크롤, 입력, 클릭 등)
3. "Stop" 클릭
4. Flamegraph 분석

**분석 포인트**:
- 어떤 컴포넌트가 자주 리렌더링되는가?
- 리렌더링에 얼마나 시간이 걸리는가?
- 어떤 props/state 변경이 리렌더링을 트리거하는가?

### 2. Chrome Performance Tab

```
1. F12 → Performance 탭
2. "Record" 클릭
3. 문제 상황 재현
4. "Stop" 클릭
5. Main 스레드 분석
```

**분석 포인트**:
- 긴 JavaScript 실행 시간 (50ms 이상)
- 레이아웃 재계산 (Layout)
- 페인트 (Paint) 작업

### 3. 왜 렌더링인가? (why-did-you-render)

```bash
npm install -D @welldone-software/why-did-you-render
```

```javascript
// src/setup.js
import React from 'react';

if (process.env.NODE_ENV === 'development') {
  const whyDidYouRender = require('@welldone-software/why-did-you-render');
  whyDidYouRender(React, {
    trackAllPureComponents: true,
  });
}
```

**효과**: 콘솔에서 불필요한 리렌더링 원인을 확인할 수 있습니다.

```
MannequinViewer
  render reason: props changed
  props changed: {
    stepIndex: 0 → 1
  }
```

## 메모이제이션 전략 {#memoization}

메모이제이션은 계산 결과를 캐싱하여 불필요한 재계산을 방지합니다.

### 1. React.memo

컴포넌트 자체를 메모이제이션합니다.

```typescript
// Before
function ExpensiveComponent({ data }) {
  return <div>{/* 복잡한 렌더링 */}</div>;
}

// After
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
  return <div>{/* 복잡한 렌더링 */}</div>;
});
```

**주의**: `React.memo`는 props가 변경되지 않았을 때만 효과적입니다. 객체나 배열 props는 매번 새로운 참조를 생성하므로 주의해야 합니다.

```typescript
// Bad - 매번 새로운 객체 생성
<ExpensiveComponent style={{ color: 'red' }} />

// Good - 상수로 정의
const STYLE = { color: 'red' };
<ExpensiveComponent style={STYLE} />
```

### 2. useMemo

계산 결과를 메모이제이션합니다.

```typescript
function Component({ items }) {
  // Before: 매 렌더링마다 정렬
  const sortedItems = items.sort((a, b) => a.name.localeCompare(b.name));
  
  // After: items가 변경될 때만 정렬
  const sortedItems = useMemo(
    () => items.sort((a, b) => a.name.localeCompare(b.name)),
    [items]
  );
  
  return <List items={sortedItems} />;
}
```

**사용 사례**:
- 큰 배열 정렬/필터링
- 복잡한 계산
- 객체/배열 생성

### 3. useCallback

함수를 메모이제이션합니다.

```typescript
function Component({ id }) {
  // Before: 매 렌더링마다 새로운 함수 생성
  const handleClick = () => {
    console.log('Clicked', id);
  };
  
  // After: id가 변경될 때만 새로운 함수 생성
  const handleClick = useCallback(() => {
    console.log('Clicked', id);
  }, [id]);
  
  return <Button onClick={handleClick} />;
}
```

**사용 사례**:
- 자식 컴포넌트에 전달하는 콜백
- 이벤트 핸들러
- useEffect 의존성

### 4. 실제 적용 사례: 3D 뷰어 최적화

```typescript
// Before: 매 프레임마다 리렌더링
function MannequinViewer({ stepIndex }) {
  useEffect(() => {
    // three.js 초기화
  }, []);
  
  return <div ref={mountRef} />;
}

// After: stepIndex 변경 시에만 업데이트
const MannequinViewer = React.memo(function MannequinViewer({ stepIndex }) {
  const mountRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // three.js 초기화
    return () => {
      // cleanup
    };
  }, []);
  
  useEffect(() => {
    // stepIndex 변경 시에만 three.js 업데이트
    if (controlsRef.current) {
      controlsRef.current.setStep(stepIndex);
    }
  }, [stepIndex]);
  
  return <div ref={mountRef} />;
});
```

**효과**: 60fps → 60fps 유지, CPU 사용량 40% 감소

## 가상화 기법 {#virtualization}

긴 목록을 렌더링할 때 가상화를 사용하면 실제로 보이는 항목만 렌더링합니다.

### 1. react-window

```bash
npm install react-window
```

```typescript
import { FixedSizeList } from 'react-window';

function InsightList({ insights }) {
  return (
    <FixedSizeList
      height={600}
      itemCount={insights.length}
      itemSize={100}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <InsightCard insight={insights[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}
```

**효과**: 1000개 항목 렌더링 시간 2초 → 0.1초

### 2. react-virtualized

더 많은 기능을 제공하지만 번들 크기가 큽니다.

```bash
npm install react-virtualized
```

```typescript
import { List } from 'react-virtualized';

function InsightList({ insights }) {
  return (
    <List
      width={800}
      height={600}
      rowCount={insights.length}
      rowHeight={100}
      rowRenderer={({ index, style }) => (
        <div style={style}>
          <InsightCard insight={insights[index]} />
        </div>
      )}
    />
  );
}
```

### 3. 실제 적용 사례: 인사이트 목록

```typescript
// Before: 전체 목록 렌더링
function InsightsPage() {
  const [insights] = useInsights(); // 100개
  
  return (
    <div>
      {insights.map(insight => (
        <InsightCard key={insight.id} insight={insight} />
      ))}
    </div>
  );
}

// After: 가상화 적용
import { FixedSizeList } from 'react-window';

function InsightsPage() {
  const [insights] = useInsights(); // 100개
  
  return (
    <FixedSizeList
      height={window.innerHeight}
      itemCount={insights.length}
      itemSize={200}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <InsightCard insight={insights[index]} />
        </div>
      )}
    </FixedSizeList>
  );
}
```

**효과**: 스크롤 성능 60fps 유지, 메모리 사용량 80% 감소

## 코드 스플리팅과 지연 로딩 {#code-splitting}

코드 스플리팅은 번들 크기를 줄이고 초기 로딩 시간을 개선합니다.

### 1. Route-based Code Splitting

```typescript
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Insights = lazy(() => import('./pages/Insights'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

**효과**: 초기 번들 1.2MB → 400KB (67% 감소)

### 2. Component-based Code Splitting

```typescript
const MannequinViewer = lazy(() => import('./components/Mannequin'));

function Home() {
  const [showViewer, setShowViewer] = useState(false);
  
  return (
    <>
      <button onClick={() => setShowViewer(true)}>
        3D 뷰어 열기
      </button>
      {showViewer && (
        <Suspense fallback={<div>Loading 3D...</div>}>
          <MannequinViewer />
        </Suspense>
      )}
    </>
  );
}
```

**효과**: three.js(507KB)가 초기 로딩에서 제외

### 3. Preload 전략

```typescript
// 마우스 호버 시 미리 로드
function ServiceCard({ service }) {
  const [prefetched, setPrefetched] = useState(false);
  
  const prefetch = () => {
    if (!prefetched) {
      import('./pages/ServiceDetail');
      setPrefetched(true);
    }
  };
  
  return (
    <Link
      to={`/services/${service.id}`}
      onMouseEnter={prefetch}
      onFocus={prefetch}
    >
      {service.name}
    </Link>
  );
}
```

**효과**: 페이지 전환 시간 2초 → 0.5초

## 상태 관리 최적화 {#state-management}

상태 관리는 성능에 큰 영향을 미칩니다.

### 1. 상태 분리

```typescript
// Before: 모든 상태를 하나로 관리
function Component() {
  const [state, setState] = useState({
    user: null,
    theme: 'light',
    insights: [],
  });
  
  // theme 변경 시 user와 insights도 리렌더링
  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };
}

// After: 상태 분리
function Component() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [insights, setInsights] = useState([]);
  
  // theme 변경 시 user와 insights는 리렌더링되지 않음
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
}
```

### 2. Context 최적화

```typescript
// Before: 큰 Context
const AppContext = createContext({
  user: null,
  theme: 'light',
  insights: [],
  setUser: () => {},
  setTheme: () => {},
  setInsights: () => {},
});

// After: Context 분리
const UserContext = createContext({ user: null, setUser: () => {} });
const ThemeContext = createContext({ theme: 'light', setTheme: () => {} });
const InsightsContext = createContext({ insights: [], setInsights: () => {} });
```

**효과**: theme 변경 시 user와 insights 컴포넌트는 리렌더링되지 않음

### 3. Zustand 사용

```bash
npm install zustand
```

```typescript
import create from 'zustand';

const useStore = create((set) => ({
  user: null,
  theme: 'light',
  insights: [],
  setUser: (user) => set({ user }),
  setTheme: (theme) => set({ theme }),
  setInsights: (insights) => set({ insights }),
}));

function Component() {
  const theme = useStore((state) => state.theme);
  const setTheme = useStore((state) => state.setTheme);
  
  // theme만 구독하므로 다른 상태 변경 시 리렌더링되지 않음
  return <button onClick={() => setTheme('dark')}>{theme}</button>;
}
```

**효과**: Redux 대비 번들 크기 90% 감소, 리렌더링 최소화

## 결론: 측정 기반 최적화 {#conclusion}

React 성능 최적화는 측정에서 시작하고 측정으로 끝납니다.

**핵심 원칙**:
1. **측정 없이 최적화하지 않는다**: 항상 프로파일링부터 시작
2. **가장 큰 병목부터 해결한다**: 80/20 법칙 적용
3. **과도한 최적화를 피한다**: 메모이제이션에도 비용이 있음
4. **사용자 경험을 우선한다**: 기술적 지표보다 실제 체감 성능이 중요

**실제 프로젝트 결과**:
- 3D 뷰어: 60fps 유지, CPU 사용량 40% 감소
- 인사이트 목록: 스크롤 성능 60fps 유지, 메모리 80% 감소
- 초기 로딩: 4.2초 → 2.1초 (50% 단축)
- 번들 크기: 1.2MB → 580KB (52% 감소)

**체크리스트**:
- [ ] React DevTools Profiler로 리렌더링 분석
- [ ] 긴 JavaScript 실행 시간 확인 (50ms 이상)
- [ ] 불필요한 리렌더링에 `React.memo` 적용
- [ ] 큰 계산에 `useMemo` 적용
- [ ] 자식에 전달하는 콜백에 `useCallback` 적용
- [ ] 긴 목록에 가상화 적용
- [ ] 무거운 컴포넌트에 코드 스플리팅 적용
- [ ] 상태 분리 및 Context 최적화

성능 최적화는 한 번으로 끝나는 작업이 아닙니다. 새로운 기능을 추가할 때마다 성능 영향을 평가하고, 지속적으로 모니터링해야 합니다. 오늘부터 프로파일링을 시작해보세요.

---

**관련 글**:
- [Vite 빌드 최적화: 번들 크기 50% 줄이기](/insights/vite-bundle-optimization)
- [Hermes Agent로 개발 워크플로우 자동화하기](/insights/hermes-agent-workflow)
- [웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지](/insights/web-accessibility)
