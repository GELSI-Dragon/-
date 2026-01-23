# 보안 정리 가이드

이 문서는 민감한 정보를 Git 저장소에서 제거하기 위한 절차를 안내합니다.

## ⚠️ 중요: 이 절차를 반드시 따라주세요

### 1단계: PowerShell에서 실행할 명령어

프로젝트 폴더에서 다음 명령어를 순서대로 실행하세요:

```powershell
# 프로젝트 폴더로 이동
cd c:\ged-test-tutor

# Git 캐시에서 모든 파일 제거 (파일 자체는 삭제되지 않음)
git rm -r --cached .

# .gitignore가 적용된 상태로 다시 모든 파일 추가
git add .

# 변경 사항 확인
git status

# 커밋 생성
git commit -m "chore: .gitignore 업데이트 및 민감 정보 제거

- .env 파일 제외
- userSettings.json 제외
- *.log 파일 제외
- node_modules 제외
- 로컬 스토리지 파일 제외
- 인증 키 및 시크릿 파일 제외"

# 원격 저장소에 반영
git push origin main
```

### 2단계: 확인

`git status`를 실행했을 때 "nothing to commit, working tree clean"이 나오면 성공입니다.

### 3단계: 이미 커밋된 민감 정보가 있다면

만약 민감한 정보가 이미 이전 커밋에 포함되어 있다면, Git 히스토리에서 완전히 제거해야 합니다:

```powershell
# Git 히스토리에서 파일 제거 (주의: 이 작업은 되돌릴 수 없습니다)
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch .env userSettings.json *.log" --prune-empty --tag-name-filter cat -- --all

# 강제 푸시 (팀원과 협의 후 진행)
git push origin --force --all
```

**주의**: `git filter-branch`는 히스토리를 재작성하므로 팀 프로젝트인 경우 반드시 팀원들과 협의 후 진행하세요.

## 제외된 파일 목록

다음 파일들은 .gitignore에 추가되어 Git에 포함되지 않습니다:

- `.env*` - 환경 변수 및 API 키
- `userSettings.json` - 개인 설정 파일
- `*.log` - 로그 파일
- `node_modules/` - npm 패키지
- `localStorage.json` - 로컬 스토리지 데이터
- `storage/` - 저장소 디렉토리
- `*.key`, `*.pem`, `*.p12`, `*.keystore` - 인증 키 파일
- `secrets/`, `.secrets/` - 시크릿 디렉토리
- `.cache/` - 캐시 디렉토리
