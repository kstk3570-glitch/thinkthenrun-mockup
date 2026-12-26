---
title: "TypeScript 고급 타입 패턴: 실전에서 바로 쓰는 10가지 기법"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: [TypeScript, 타입 시스템, 고급 패턴, 제네릭]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: 왜 고급 타입 패턴인가?"
    level: 2
  - id: conditional
    text: "1. 조건부 타입 (Conditional Types)"
    level: 2
  - id: mapped
    text: "2. 매핑된 타입 (Mapped Types)"
    level: 2
  - id: template
    text: "3. 템플릿 리터럴 타입"
    level: 2
  - id: infer
    text: "4. infer 키워드"
    level: 2
  - id: utility
    text: "5. 유틸리티 타입 커스텀"
    level: 2
  - id: branded
    text: "6. Branded Types"
    level: 2
  - id: overload
    text: "7. 함수 오버로딩"
    level: 2
  - id: recursive
    text: "8. 재귀 타입"
    level: 2
  - id: discriminated
    text: "9. 식별된 유니언 (Discriminated Unions)"
    level: 2
  - id: const
    text: "10. const 단언과 satisfies"
    level: 2
  - id: conclusion
    text: "결론: 타입은 문서다"
    level: 2
readingTime: 12
---

TypeScript의 타입 시스템은 단순한 타입 체크를 넘어, 컴파일 시간에 로직을 표현할 수 있는 강력한 도구입니다. 이번 글에서는 실제 프로젝트에서 바로 사용할 수 있는 10가지 고급 타입 패턴을 소개합니다.

## 서론: 왜 고급 타입 패턴인가? {#intro}

기본적인 타입 정의는 누구나 할 수 있습니다. 하지만 복잡한 비즈니스 로직을 타입으로 표현하려면 고급 패턴이 필요합니다.

**고급 타입 패턴의 이점**:
- **런타임 에러 방지**: 컴파일 시간에 오류 발견
- **자기 문서화**: 타입 자체가 문서 역할
- **IDE 지원 향상**: 자동 완성, 타입 추론 개선
- **유지보수성**: 변경 사항이 타입을 통해 전파

**이 글에서 다룰 패턴**:
1. 조건부 타입 (Conditional Types)
2. 매핑된 타입 (Mapped Types)
3. 템플릿 리터럴 타입
4. infer 키워드
5. 유틸리티 타입 커스텀
6. Branded Types
7. 함수 오버로딩
8. 재귀 타입
9. 식별된 유니언 (Discriminated Unions)
10. const 단언과 satisfies

각 패턴은 실제 사용 사례와 함께 설명합니다.

## 1. 조건부 타입 (Conditional Types) {#conditional}

조건부 타입은 `extends` 키워드를 사용해 조건에 따라 타입을 결정합니다.

### 기본 문법

```typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<123>;     // false
```

### 실전 사례: API 응답 타입

```typescript
interface ApiResponse<T> {
  data: T;
  error: null;
}

interface ApiError {
  data: null;
  error: string;
}

type ApiResult<T> = T extends Error ? ApiError : ApiResponse<T>;

// 사용 예시
type UserResult = ApiResult<User>;      // ApiResponse<User>
type ErrorResult = ApiResult<Error>;    // ApiError
```

### 실전 사례: Promise 언래핑

```typescript
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type A = UnwrapPromise<Promise<string>>; // string
type B = UnwrapPromise<number>;         // number
```

## 2. 매핑된 타입 (Mapped Types) {#mapped}

매핑된 타입은 기존 타입의 프로퍼티를 변환하여 새로운 타입을 생성합니다.

### 기본 문법

```typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};
```

### 실전 사례: 폼 상태 타입

```typescript
interface UserForm {
  name: string;
  email: string;
  age: number;
}

// 모든 필드를 optional + 에러 메시지 추가
type FormState<T> = {
  [P in keyof T]: {
    value: T[P];
    error: string | null;
    touched: boolean;
  };
};

type UserFormState = FormState<UserForm>;
// {
//   name: { value: string; error: string | null; touched: boolean };
//   email: { value: string; error: string | null; touched: boolean };
//   age: { value: number; error: string | null; touched: boolean };
// }
```

### 실전 사례: 이벤트 핸들러 타입

```typescript
type EventHandlers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]?: (
    event: T[K]
  ) => void;
};

interface ButtonEvents {
  click: MouseEvent;
  focus: FocusEvent;
  blur: FocusEvent;
}

type ButtonHandlers = EventHandlers<ButtonEvents>;
// {
//   onClick?: (event: MouseEvent) => void;
//   onFocus?: (event: FocusEvent) => void;
//   onBlur?: (event: FocusEvent) => void;
// }
```

## 3. 템플릿 리터럴 타입 {#template}

템플릿 리터럴 타입은 문자열 리터럴을 조합하여 새로운 타입을 생성합니다.

### 기본 문법

```typescript
type Color = "red" | "blue" | "green";
type Size = "small" | "medium" | "large";

type ColorSize = `${Color}-${Size}`;
// "red-small" | "red-medium" | "red-large" | "blue-small" | ...
```

### 실전 사례: CSS 클래스 이름

```typescript
type Spacing = "xs" | "sm" | "md" | "lg" | "xl";
type Direction = "top" | "right" | "bottom" | "left";

type MarginClass = `m${Direction}-${Spacing}`;
// "mt-xs" | "mt-sm" | "mt-md" | ... | "ml-xl"

type PaddingClass = `p${Direction}-${Spacing}`;
// "pt-xs" | "pt-sm" | ... | "pl-xl"
```

### 실전 사례: URL 경로 타입

```typescript
type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
type ApiEndpoint = "/users" | "/posts" | "/comments";

type ApiRoute = `${HttpMethod} ${ApiEndpoint}`;
// "GET /users" | "POST /users" | "GET /posts" | ...
```

## 4. infer 키워드 {#infer}

`infer` 키워드는 조건부 타입 내에서 타입을 추론합니다.

### 기본 문법

```typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;

type A = ReturnType<() => string>; // string
type B = ReturnType<(x: number) => boolean>; // boolean
```

### 실전 사례: 배열 요소 타입 추출

```typescript
type ArrayElement<T> = T extends (infer U)[] ? U : T;

type A = ArrayElement<string[]>;  // string
type B = ArrayElement<number[]>;  // number
```

### 실전 사례: Promise 결과 타입

```typescript
type Awaited<T> = T extends Promise<infer U> ? Awaited<U> : T;

type A = Awaited<Promise<string>>;  // string
type B = Awaited<Promise<Promise<number>>>; // number
```

### 실전 사례: 함수 매개변수 타입 추출

```typescript
type FirstParameter<T> = T extends (first: infer P, ...args: any[]) => any
  ? P
  : never;

type A = FirstParameter<(x: string, y: number) => void>; // string
```

## 5. 유틸리티 타입 커스텀 {#utility}

TypeScript의 내장 유틸리티 타입을 확장하여 커스텀 유틸리티를 만들 수 있습니다.

### DeepPartial

```typescript
type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

interface Config {
  database: {
    host: string;
    port: number;
  };
  api: {
    key: string;
  };
}

type PartialConfig = DeepPartial<Config>;
// {
//   database?: { host?: string; port?: number };
//   api?: { key?: string };
// }
```

### DeepReadonly

```typescript
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};
```

### PickByType

```typescript
type PickByType<T, U> = {
  [K in keyof T as T[K] extends U ? K : never]: T[K];
};

interface User {
  name: string;
  age: number;
  email: string;
  active: boolean;
}

type StringFields = PickByType<User, string>;
// { name: string; email: string }
```

## 6. Branded Types {#branded}

Branded Types는 구조적으로 동일한 타입을 구분합니다.

### 기본 개념

```typescript
type UserId = string & { __brand: "UserId" };
type PostId = string & { __brand: "PostId" };

function getUser(id: UserId) { /* ... */ }
function getPost(id: PostId) { /* ... */ }

const userId = "user-123" as UserId;
const postId = "post-456" as PostId;

getUser(userId); // ✅
getUser(postId); // ❌ 컴파일 에러
```

### 실전 사례: 단위 타입

```typescript
type Meters = number & { __brand: "Meters" };
type Seconds = number & { __brand: "Seconds" };

function calculateSpeed(distance: Meters, time: Seconds): number {
  return distance / time;
}

const distance = 100 as Meters;
const time = 10 as Seconds;

calculateSpeed(distance, time); // ✅
calculateSpeed(time, distance); // ❌ 컴파일 에러
```

### 실전 사례: 검증된 타입

```typescript
type Email = string & { __brand: "Email" };
type PhoneNumber = string & { __brand: "PhoneNumber" };

function validateEmail(email: string): email is Email {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendEmail(to: Email) { /* ... */ }

const input = "user@example.com";
if (validateEmail(input)) {
  sendEmail(input); // ✅ 타입 가드로 검증됨
}
```

## 7. 함수 오버로딩 {#overload}

함수 오버로딩은 매개변수 타입에 따라 반환 타입을 다르게 정의합니다.

### 기본 문법

```typescript
function parse(input: string): object;
function parse(input: string, reviver: (key: string, value: any) => any): object;
function parse(input: string, reviver?: (key: string, value: any) => any): object {
  return reviver ? JSON.parse(input, reviver) : JSON.parse(input);
}
```

### 실전 사례: getElementById 오버로딩

```typescript
function getElement(tag: "div"): HTMLDivElement;
function getElement(tag: "span"): HTMLSpanElement;
function getElement(tag: "input"): HTMLInputElement;
function getElement(tag: string): HTMLElement;
function getElement(tag: string): HTMLElement {
  return document.createElement(tag);
}

const div = getElement("div");   // HTMLDivElement
const span = getElement("span"); // HTMLSpanElement
const input = getElement("input"); // HTMLInputElement
```

### 실전 사례: 이벤트 리스너

```typescript
function addEventListener(
  type: "click",
  listener: (event: MouseEvent) => void
): void;
function addEventListener(
  type: "keydown",
  listener: (event: KeyboardEvent) => void
): void;
function addEventListener(
  type: string,
  listener: (event: Event) => void
): void;
function addEventListener(
  type: string,
  listener: (event: any) => void
): void {
  // 구현
}
```

## 8. 재귀 타입 {#recursive}

재귀 타입은 자기 자신을 참조하는 타입입니다.

### 기본 문법

```typescript
type TreeNode<T> = {
  value: T;
  children: TreeNode<T>[];
};

interface Category {
  id: string;
  name: string;
  subcategories: Category[];
}
```

### 실전 사례: JSON 타입

```typescript
type JSON = string | number | boolean | null | JSON[] | { [key: string]: JSON };
```

### 실전 사례: 재귀 유틸리티 타입

```typescript
type DeepFlatten<T> = T extends (infer U)[]
  ? DeepFlatten<U>
  : T;

type A = DeepFlatten<[1, [2, [3, [4]]]]>; // 1 | 2 | 3 | 4
```

### 실전 사례: 트리 순회 타입

```typescript
type Flatten<T> = T extends object
  ? { [K in keyof T]: Flatten<T[K]> }
  : T;

interface Nested {
  a: {
    b: {
      c: string;
    };
  };
}

type Flattened = Flatten<Nested>;
// { a: { b: { c: string } } }
```

## 9. 식별된 유니언 (Discriminated Unions) {#discriminated}

식별된 유니언은 공통 프로퍼티로 유니언 타입을 구분합니다.

### 기본 문법

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "square"; size: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "square":
      return shape.size ** 2;
  }
}
```

### 실전 사례: API 상태

```typescript
type ApiState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

function render(state: ApiState<User>) {
  switch (state.status) {
    case "idle":
      return <div>Ready to load</div>;
    case "loading":
      return <div>Loading...</div>;
    case "success":
      return <div>User: {state.data.name}</div>;
    case "error":
      return <div>Error: {state.error.message}</div>;
  }
}
```

### 실전 사례: 액션 타입

```typescript
type Action =
  | { type: "INCREMENT"; payload: number }
  | { type: "DECREMENT"; payload: number }
  | { type: "RESET" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "INCREMENT":
      return state + action.payload;
    case "DECREMENT":
      return state - action.payload;
    case "RESET":
      return 0;
  }
}
```

## 10. const 단언과 satisfies {#const}

`const` 단언과 `satisfies` 연산자는 타입 추론을 정밀하게 제어합니다.

### const 단언

```typescript
const config = {
  port: 3000,
  host: "localhost",
};
// type: { port: number; host: string }

const configConst = {
  port: 3000,
  host: "localhost",
} as const;
// type: { readonly port: 3000; readonly host: "localhost" }
```

### satisfies 연산자

```typescript
interface Config {
  port: number;
  host: string;
}

const config = {
  port: 3000,
  host: "localhost",
  debug: true,
} satisfies Config;
// type: { port: number; host: string; debug: boolean }
// Config 인터페이스를 만족하지만, debug 프로퍼티도 포함

const invalidConfig = {
  port: "3000", // ❌ 컴파일 에러: string은 number가 아님
  host: "localhost",
} satisfies Config;
```

### 실전 사례: 라우트 정의

```typescript
const routes = {
  home: "/",
  users: "/users",
  posts: "/posts",
} as const;

type Route = typeof routes[keyof typeof routes];
// "/" | "/users" | "/posts"

function navigate(route: Route) {
  // 타입 안전성 보장
}

navigate(routes.home); // ✅
navigate("/invalid");  // ❌ 컴파일 에러
```

### 실전 사례: 색상 팔레트

```typescript
const colors = {
  primary: "#007bff",
  secondary: "#6c757d",
  success: "#28a745",
} as const;

type ColorName = keyof typeof colors;
type ColorValue = typeof colors[ColorName];

function getColor(name: ColorName): ColorValue {
  return colors[name];
}

const primary = getColor("primary"); // "#007bff" (리터럴 타입)
```

## 결론: 타입은 문서다 {#conclusion}

고급 타입 패턴은 단순한 문법이 아니라, 비즈니스 로직을 타입으로 표현하는 방법입니다.

**핵심 원칙**:
1. **점진적으로 적용**: 한 번에 모든 패턴을 적용하지 말고, 필요한 곳부터 시작
2. **가독성 우선**: 복잡한 타입은 주석이나 문서로 설명
3. **실용성**: 타입 시스템이 개발자를 돕도록, 방해하지 않도록
4. **테스트**: 타입도 코드처럼 테스트 가능 (tsd 라이브러리)

**추가 학습 자료**:
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [Total TypeScript](https://www.totaltypescript.com/)

타입은 문서입니다. 잘 설계된 타입은 코드 자체로 설명됩니다.

---

**관련 글**:
- [React 성능 최적화: 렌더링 최적화부터 메모이제이션까지](/insights/react-performance-optimization)
- [Vite 빌드 최적화: 번들 크기 50% 줄이기](/insights/vite-bundle-optimization)
- [웹 접근성: 작은 사이트에서 바로 고칠 수 있는 5가지](/insights/web-accessibility)
