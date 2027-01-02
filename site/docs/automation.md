# 자동화 (Phase 6)

## 스크립트

- `scripts/collect-github.mjs`: GitHub 저장소 목록. `GITHUB_USER`, `GITHUB_REPOS`, 선택 `GITHUB_TOKEN`.
- `scripts/collect-arxiv.mjs`: ArXiv 검색. `ARXIV_QUERY`, `ARXIV_MAX`.
- `scripts/collect-rss.mjs`: RSS/Atom 수집. `RSS_URL`, `RSS_MAX`.
- `scripts/ai-summarize.mjs`: 입력 JSON을 AI로 요약/태깅. `AI_API_URL`, `AI_API_KEY`, `AI_MODEL`. `--dry-run`으로 요청 전 확인.
- `scripts/make-draft.mjs`: 요약 JSON에서 `content/_drafts/*.md` 초안 생성. `--dry-run`으로 미리보기.

## 예

```bash
cd site
mkdir -p ../artifacts
node scripts/collect-github.mjs > ../artifacts/github.json
ARXIV_QUERY=all:LLM ARXIV_MAX=10 node scripts/collect-arxiv.mjs > ../artifacts/arxiv.json
RSS_URL=https://hnrss.org/frontpage RSS_MAX=10 node scripts/collect-rss.mjs > ../artifacts/rss.json

node scripts/ai-summarize.mjs ../artifacts/github.json ../artifacts/summary.json --dry-run
node scripts/ai-summarize.mjs ../artifacts/github.json ../artifacts/summary.json
node scripts/make-draft.mjs ../artifacts/summary.json --dry-run
node scripts/make-draft.mjs ../artifacts/summary.json
```

## 자동화 워크플로

`.github/workflows/automation.yml`: 매일 18:00 UTC(또는 수동) 실행.
GitHub/ArXiv 수집, RSS/AI 요약은 시크릿이 있을 때만 실행, 결과/초안은 artifact로 업로드합니다.
초안은 저장소에 올라가지 않습니다. 첨부 파일을 내려받아 검토한 뒤 `content/posts/`에 넣고 `content/insights.json`에 추가해야 목록에 보입니다.

`.github/workflows/content-publish.yml`: 월·화·목·토 03:00 KST에 거의 같은 수집을 실행합니다.

## 시크릿

- `RSS_URL`: RSS 피드 URL (예: `https://hnrss.org/frontpage`)
- `AI_API_URL`: 채팅 완성 주소 전체 (예: `https://openrouter.ai/api/v1/chat/completions`)
- `AI_API_KEY`: OpenRouter API 키
- `AI_MODEL`: 모델 이름. 2026-12-27에 `nvidia/nemotron-3.5-super-vl:free`로 설정함
- `GITHUB_TOKEN`: 선택(레이트리밋/사설 저장소)

키는 저장소/로그에 쓰지 말고 GitHub Secrets/시크릿 매니저에 넣습니다.
