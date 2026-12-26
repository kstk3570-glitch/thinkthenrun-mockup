---
title: "JSON-LD와 3D 가이드: 구조화 데이터로 검색/공유 정리"
date: 2026-12-26
updated: 2026-12-26
category: guide
tags: [SEO, JSON-LD, 3D]
summary: "JSON-LD의 공통 타입, 홈/서비스/인사이트/게시글/3D 가이드에 적용한 구조, 클라이언트 이동 시 stale JSON-LD 제거, 검증 기준을 정리합니다."
thumbnail: "/og/jsonld-3d-guide.png"
---

## 왜 구조화 데이터인가

검색엔진과 공유 미리보기는 페이지의 텍스트와 마크업만 보고 판단합니다. JSON-LD는 사람이 읽는 문맥을 기계가 읽을 수 있는 타입으로 옮기는 역할입니다. 다만 구조화 데이터는 **실제 페이지에 있는 내용을 설명해야** 하며, 아직 출시하지 않은 서비스를 운영되는 것처럼 표시하면 안 됩니다.

이 사이트에서는 공통 파일부터 홈/서비스/인사이트/게시글/3D 가이드까지 같은 원칙으로 타입을 나눴습니다.

- `WebSite`/`WebPage`: 사이트와 페이지의 경계
- `Organization`: 발행 주체
- `Service`: 실제로 운영 중인 서비스
- `CreativeWork`: 3D 가이드 같은 데모/작업물
- `CollectionPage`/`ItemList`: 글 목록과 항목 순서
- `BlogPosting`: 개별 게시글과 작성자/발행자/위치
- `BreadcrumbList`: 현재 위치

## 페이지에 맞춘 타입

홈은 `WebSite`, `WebPage`, `Organization` 중심으로 사이트의 기본 정체성을 설명합니다. `/services`에는 실제로 운영 중인 한줄모임초대를 `Service`로, 3D 데모는 서비스가 아닌 `CreativeWork`로 분리했습니다. 이렇게 하면 "서비스"와 "데모"의 범위가 섞이지 않습니다.

`/insights`는 `CollectionPage`와 `ItemList`로 목록 전체를 표현하며, 항목의 `position`은 최신순으로 정렬합니다. 게시글은 `BlogPosting` + `WebPage` + `Blog` + `BreadcrumbList`로 묶었습니다. `BlogPosting`의 이미지/발행일/수정일은 실제 값과 절대 URL 기준으로 넣고, 발행자는 Organization `@id`로 연결합니다.

3D 가이드는 별도의 정적 HTML이라 React 페이지와 같은 주입 방식이 아니라 HTML에 직접 메타데이터를 넣습니다. 이 페이지는 WebGL 미지원 시 폴백이 보이므로, 구조화 데이터는 폴백 여부와 무관하게 페이지 주제를 설명하는 데 집중했습니다.

## 클라이언트 이동과 stale JSON-LD

싱글 페이지 앱은 URL이 바뀌어도 HTML 문서가 다시 오지 않습니다. 그래서 이전 페이지의 JSON-LD가 남으면 현재 페이지와 다른 마크업이 검색엔진에 전달될 수 있습니다. `PageMeta`는 `jsonLd`가 없을 때 기존 `application/ld+json` 스크립트를 제거하도록 했습니다. 이 동작은 게시글 → `/services` → 404 같은 클라이언트 이동에서 확인했습니다.

검증할 때는 정적 HTML만 보지 말고 브라우저에서 `script[data-json-ld]`를 읽어 파싱해야 합니다. 서버 응답에는 없을 수 있고, 클라이언트 렌더링 후에야 보이기 때문입니다. 또한 `undefined`, 중복 ID, 상대 URL 이미지가 없는지 확인하고, 가능하면 스키마 검증 도구에도 통과시킵니다.

## 실무 체크리스트

- 실제 존재하는 것만 타입으로 표현하기: 개발 예정 서비스는 `Service`가 아니다.
- 절대 URL과 `inLanguage` 유지: 상대 URL은 검색엔진 해석이 달라질 수 있다.
- 날짜/수정일을 실제 발행/수정 기준과 일치시키기.
- 목록의 `position`을 실제 순서와 일치시키기.
- 클라이언트 라우트 이동 시 이전 JSON-LD 제거.
- 검증은 빌드/미리보기/프로덕션 각각에서, 모바일과 데스크톱에서 확인.
- JSON-LD가 늘어나도 화면 디자인과 접근성(aria/포커스/터치 타깃)은 별도로 유지.

## 정리

구조화 데이터는 화려한 마크업이 아니라 **페이지의 실제 상태를 정확히 설명하는 작은 약속**입니다. 새 글을 추가할 때는 `content/posts`의 Markdown을 갱신하고, 빌드 후 `/insights` 목록 순서, RSS 항목 수, 게시글 JSON-LD, 404/폴백 동작까지 한 번에 확인하는 흐름이 좋습니다.
