# 사이트 콘텐츠 파이프라인

## 소스

- Markdown: `content/posts/*.md`
- 템플릿: `content/_templates/post.md`
- 빌드 생성물: `src/content/generated.ts` (직접 수정 금지)

## 프런트매터

| 키 | 필수 | 설명 |
|---|---|---|
| `title` | 예 | 글 제목 |
| `date` | 예 | 발행일 (`YYYY-MM-DD`) |
| `updated` | 아니오 | 수정일 (없으면 `date`) |
| `category` | 아니오 | 분류 (없으면 첫 태그) |
| `tags` | 예 | 태그 배열 |
| `summary` | 아니오 | 목록/검색용 요약 |
| `thumbnail` | 아니오 | 공유 이미지 경로 (없으면 `/og-default.png`) |

`##`/`###` 제목은 빌드 시 목차(`toc`)와 앵커 ID가 자동 생성됩니다.

## 명령

```bash
npm run content   # Markdown -> generated.ts
npm run build     # 콘텐츠 생성 + 타입 체크 + 빌드
```

## Obsidian 사용

1. Obsidian에서 새 노트를 만들고 아래 형식의 프런트매터를 넣습니다.
2. 본문을 작성한 뒤 `content/posts/`로 복사/동기화합니다.
3. 목록, RSS, 사이트맵에 보이려면 `content/insights.json`에 `slug`, `topic`, `shape`를 추가합니다.
4. `npm run content`로 생성하고 커밋합니다.
5. Obsidian 내부 링크(`[[노트]]`)는 현재 자동 변환되지 않으므로, 외부 링크는 일반 Markdown 링크(`[텍스트](URL)`)로 작성합니다.

템플릿: `content/_templates/post.md`
