# ThinkThenRun Site

www.thinkthenrun.com의 소스입니다. 구조, 기술 스택, 배포, 규칙은 [기술스펙](docs/tech-spec.md)에 있습니다.

## 명령

```bash
npm ci
npm run dev       # 개발 서버
npm run content   # Markdown에서 generated.ts, RSS, 사이트맵 생성
npm run build     # 콘텐츠 생성, 타입 검사, 빌드
npm run preview   # 빌드 결과 미리보기
```

master에 병합하면 사이트에 바로 공개됩니다.

## 문서

- [기술스펙](docs/tech-spec.md)
- [글 쓰고 올리기](docs/obsidian-workflow.md)
- [자동 수집과 초안](docs/automation.md)
- 코인 모의매매: [설계](docs/coin-trading-design.md), [구현 현황](docs/coin-trading-status.md), [TriCore와 MT5](docs/tricore-mt5-guide.md)
