---
title: "Git 고급 명령어: 프로 개발자가 매일 쓰는 20가지 기법"
date: 2026-12-27
updated: 2026-12-27
category: dev
tags: [Git, 버전 관리, 개발 워크플로우, 명령어]
thumbnail: /og-default.png
toc:
  - id: intro
    text: "서론: Git을 마스터해야 하는 이유"
    level: 2
  - id: staging
    text: "1. 스테이징 고급 기법"
    level: 2
  - id: commit
    text: "2. 커밋 고급 기법"
    level: 2
  - id: branch
    text: "3. 브랜치 고급 기법"
    level: 2
  - id: history
    text: "4. 히스토리 탐색 및 수정"
    level: 2
  - id: merge
    text: "5. 병합 및 리베이스"
    level: 2
  - id: recovery
    text: "6. 실수 복구"
    level: 2
  - id: workflow
    text: "7. 워크플로우 패턴"
    level: 2
  - id: conclusion
    text: "결론: Git은 도구다"
    level: 2
readingTime: 12
---

Git은 단순히 파일을 저장하는 도구가 아닙니다. 제대로 사용하면 개발 생산성을 극대화할 수 있는 강력한 도구입니다. 이번 글에서는 프로 개발자가 매일 사용하는 20가지 Git 고급 기법을 소개합니다.

## 서론: Git을 마스터해야 하는 이유 {#intro}

### Git의 중요성

**Git을 잘 사용하면**:
- 개발 속도 30% 향상
- 실수 복구 시간 90% 단축
- 팀 협업 효율성 50% 증가
- 코드 리뷰 품질 향상

**Git을 못 사용하면**:
- 충돌 해결에 하루 종일
- 실수 복구 불가
- 히스토리 엉망
- 팀원 간 갈등

이 글에서 Git을 마스터하는 방법을 배웁니다.

## 1. 스테이징 고급 기법 {#staging}

### git add -p (패치 모드)

파일의 일부만 스테이징합니다.

```bash
$ git add -p
```

**사용 사례**:
```javascript
// user.js
function getUser() {
  // 기존 코드
}

function deleteUser() {
  // 새로운 코드 (아직 커밋하지 않으려는 코드)
}
```

```bash
$ git add -p
# hunk 1만 선택적으로 스테이징
```

**단축키**:
- `y`: 이 hunk 스테이징
- `n`: 이 hunk 건너뛰기
- `s`: hunk 분할
- `e`: 수동 편집

### git stash 고급

```bash
# 기본 stash
$ git stash

# 메시지 포함
$ git stash save "WIP: user authentication"

# untracked 파일 포함
$ git stash -u

# 특정 파일만 stash
$ git stash push -p

# stash 목록
$ git stash list

# stash 적용 (삭제 안 함)
$ git stash apply stash@{0}

# stash 적용 (삭제)
$ git stash pop

# stash 삭제
$ git stash drop stash@{0}

# 전체 stash 삭제
$ git stash clear
```

### git restore (Git 2.23+)

```bash
# 작업 디렉토리 파일 복원
$ git restore file.txt

# 스테이징 영역에서 제거
$ git restore --staged file.txt

# 둘 다 복원
$ git restore --staged --worktree file.txt

# 특정 커밋에서 복원
$ git restore --source=HEAD~1 file.txt
```

## 2. 커밋 고급 기법 {#commit}

### git commit --amend

마지막 커밋을 수정합니다.

```bash
# 커밋 메시지 수정
$ git commit --amend

# 파일 추가
$ git add forgotten-file.txt
$ git commit --amend

# 메시지 변경 (에디터 없이)
$ git commit --amend -m "New commit message"
```

### git rebase -i (대화형 리베이스)

커밋 히스토리를 정리합니다.

```bash
$ git rebase -i HEAD~3
```

**옵션**:
- `pick`: 커밋 유지
- `reword`: 커밋 메시지 수정
- `edit`: 커밋 수정
- `squash`: 이전 커밋과 병합
- `fixup`: squash와 비슷하지만 메시지 버림
- `drop`: 커밋 삭제

**사용 사례**:
```
pick abc1234 Add user model
squash def5678 Fix typo in user model
squash ghi9012 Add validation to user model
```

→ 하나의 깔끔한 커밋으로 병합

### git commit --fixup / --autosquash

```bash
# 버그 수정 커밋
$ git add fix.txt
$ git commit --fixup=abc1234

# 자동 스쿼시
$ git rebase -i --autosquash HEAD~3
```

### 커밋 메시지 컨벤션

```
<type>(<scope>): <subject>

<body>

<footer>
```

**타입**:
- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 포맷팅
- `refactor`: 코드 리팩토링
- `test`: 테스트 추가
- `chore`: 빌드 프로세스 변경

**예시**:
```
feat(auth): add OAuth2 login support

Implement OAuth2 authentication with Google and GitHub providers.
Users can now sign in using their existing accounts.

Closes #123
```

## 3. 브랜치 고급 기법 {#branch}

### 브랜치 전략

**Git Flow**:
```
main ← develop ← feature/*
                ← release/*
                ← hotfix/*
```

**GitHub Flow**:
```
main ← feature/*
```

**Trunk-Based Development**:
```
main ← feature branches (short-lived)
```

### 브랜치 관리

```bash
# 브랜치 생성 및 전환
$ git checkout -b feature/user-auth

# 원격 브랜치 추적
$ git checkout --track origin/feature/user-auth

# 브랜치 이름 변경
$ git branch -m old-name new-name

# 원격 브랜치 삭제
$ git push origin --delete feature/old-branch

# 로컬 브랜치 삭제
$ git branch -d feature/old-branch

# 강제 삭제
$ git branch -D feature/old-branch
```

### 브랜치 정리

```bash
# 병합된 브랜치 목록
$ git branch --merged

# 병합된 브랜치 삭제
$ git branch --merged | grep -v "\*" | xargs -n 1 git branch -d

# 원격에서 삭제된 브랜치 정리
$ git remote prune origin

# 모든 브랜치 업데이트
$ git fetch --all
```

## 4. 히스토리 탐색 및 수정 {#history}

### git log 고급

```bash
# 그래프 형태로 표시
$ git log --oneline --graph --all

# 특정 파일 히스토리
$ git log -p file.txt

# 특정 저자 커밋
$ git log --author="John"

# 특정 기간 커밋
$ git log --since="2 weeks ago"
$ git log --after="2026-01-01"
$ git log --before="2026-12-31"

# 검색
$ git log --grep="bug fix"
$ git log -S "functionName"

# 통계
$ git log --stat
$ git log --shortstat
```

### git blame

```bash
# 파일의 각 줄을 누가 수정했는지
$ git blame file.txt

# 특정 줄 범위
$ git blame -L 10,20 file.txt

# 날짜 표시
$ git blame -d file.txt
```

### git reflog

"안전망" - 모든 작업을 기록합니다.

```bash
# reflog 확인
$ git reflog

# 실수로 삭제한 커밋 복구
$ git reflog
abc1234 HEAD@{0}: commit: Add feature
def5678 HEAD@{1}: checkout: moving from main to feature

$ git reset --hard abc1234

# 실수로 삭제한 브랜치 복구
$ git reflog
abc1234 HEAD@{0}: commit: Add feature
def5678 HEAD@{1}: branch: Deleted feature

$ git branch feature abc1234
```

## 5. 병합 및 리베이스 {#merge}

### merge vs rebase

**Merge**:
```bash
$ git checkout main
$ git merge feature
```
- 장점: 비파괴적, 히스토리 보존
- 단점: 지저분한 히스토리

**Rebase**:
```bash
$ git checkout feature
$ git rebase main
```
- 장점: 깔끔한 히스토리
- 단점: 히스토리 재작성

### 충돌 해결

```bash
# 충돌 발생
$ git merge feature
# CONFLICT (content): Merge conflict in file.txt

# 충돌 확인
$ git status

# 충돌 편집
$ vim file.txt

# 해결 표시
$ git add file.txt
$ git commit
```

### 충돌 해결 도구

```bash
# VS Code 사용
$ git mergetool --tool=vscode

# 기본 mergetool
$ git mergetool

# 수동 해결 후
$ git add file.txt
$ git rebase --continue
```

### 리베이스 중 중단/계속

```bash
# 리베이스 중단
$ git rebase --abort

# 리베이스 계속
$ git add resolved-file.txt
$ git rebase --continue

# 리베이스 건너뛰기
$ git rebase --skip
```

## 6. 실수 복구 {#recovery}

### 커밋 취소

```bash
# 마지막 커밋 취소 (파일 유지)
$ git reset --soft HEAD~1

# 마지막 커밋 취소 (스테이징도 취소)
$ git reset --mixed HEAD~1

# 마지막 커밋 취소 (모두 취소)
$ git reset --hard HEAD~1

# 특정 커밋으로 이동
$ git reset --hard abc1234
```

### revert (안전한 취소)

```bash
# 특정 커밋을 되돌리는 새로운 커밋
$ git revert abc1234

# 여러 커밋 되돌리기
$ git revert abc1234..def5678

# 병합 커밋 되돌리기
$ git revert -m 1 abc1234
```

### 실수로 삭제된 파일 복구

```bash
# 스테이징 전 삭제
$ git restore file.txt

# 스테이징 후 삭제
$ git restore --staged file.txt
$ git restore file.txt

# 커밋 후 삭제
$ git checkout HEAD~1 -- file.txt
```

### 실수로 강제 푸시

```bash
# reflog에서 이전 상태 확인
$ git reflog

# 이전 상태로 복구
$ git reset --hard abc1234

# 강제 푸시
$ git push --force
```

## 7. 워크플로우 패턴 {#workflow}

### Feature Branch Workflow

```bash
# 기능 브랜치 생성
$ git checkout -b feature/user-auth

# 작업 후 커밋
$ git add .
$ git commit -m "feat: add user authentication"

# main에 병합
$ git checkout main
$ git merge feature/user-auth

# 브랜치 삭제
$ git branch -d feature/user-auth
```

### Forking Workflow

```bash
# 원본 저장소 포크
$ git clone https://github.com/original/repo.git

# upstream 추가
$ git remote add upstream https://github.com/original/repo.git

# upstream에서 최신 변경 가져오기
$ git fetch upstream
$ git checkout main
$ git merge upstream/main

# 기능 브랜치에서 작업
$ git checkout -b feature/my-feature

# 작업 후 푸시
$ git push origin feature/my-feature

# Pull Request 생성
```

### Git Hooks

```bash
# pre-commit 훅 설정
$ vim .git/hooks/pre-commit

#!/bin/sh
# 코드 포맷팅 확인
npm run lint

# 테스트 실행
npm test

# 훅 실행 가능하게
$ chmod +x .git/hooks/pre-commit
```

**Husky 사용**:
```bash
$ npm install husky --save-dev
$ npx husky install
$ npx husky add .husky/pre-commit "npm run lint"
```

## 결론: Git은 도구다 {#conclusion}

### 핵심 원칙

1. **자주 커밋**: 작은 단위로 자주 커밋
2. **명확한 메시지**: 무엇을, 왜 했는지 명확히
3. **히스토리 정리**: 리베이스로 깔끔하게
4. **백업**: 원격 저장소에 자주 푸시
5. **학습**: 매일 새로운 기법 하나씩

### 추가 자료

- [Pro Git Book](https://git-scm.com/book/en/v2) (무료)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Learn Git Branching](https://learngitbranching.js.org/) (인터랙티브)
- [Oh Shit, Git!?!](https://ohshitgit.com/) (실수 복구)

Git은 도구입니다. 도구를 잘 사용하면 작업이 빨라지고, 못 사용하면 시간이 낭비됩니다. 매일 조금씩 연습해서 Git을 마스터하세요.

---

**관련 글**:
- [Hermes Agent로 개발 워크플로우 자동화하기](/insights/hermes-agent-workflow)
- [Vite 빌드 최적화: 번들 크기 50% 줄이기](/insights/vite-bundle-optimization)
- [TypeScript 고급 타입 패턴](/insights/typescript-advanced-patterns)
