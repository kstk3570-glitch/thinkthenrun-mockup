---
title: "Cloudflare Pages + Workers로 엣지 배포"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: ["Cloudflare", "배포", "엣지", "개발기"]
summary: "Cloudflare 엣지 배포 구성 개발기를 정리합니다."
thumbnail: "/og-default.png"
---

## 🎯 프로젝트 개요

정적 사이트/엣지 함수를 Cloudflare로 배포하고 글로벌/보안/자동화를 구성하는 프로젝트입니다.

## 🏗️ 아키텍처 설계

Pages(사이트), Workers(엣지 함수), DNS/SSL, 캐시/헤더, 자동화 파이프라인

## ⚙️ 구현 과정

빌드/배포, 라우트/캐시 설정, 모니터링/롤백

## 📊 결과 및 성과

글로벌 배포와 안정적 운영/모니터링

## 💡 팁

캐시/헤더 정책과 롤백/모니터링을 먼저 정의하고, 시크릿은 최소 권한으로 관리하세요.