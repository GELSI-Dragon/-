# Git 설정 가이드

프로젝트를 GitHub에 연결하기 위한 단계별 가이드입니다.

## 1. Git 설치 확인

PowerShell에서 다음 명령어로 Git이 설치되어 있는지 확인:

```powershell
git --version
```

Git이 설치되어 있지 않다면:
1. [Git 공식 사이트](https://git-scm.com/download/win)에서 다운로드
2. 설치 후 PowerShell 재시작
3. `git --version` 명령어로 확인

## 2. Git 초기화

프로젝트 폴더에서:

```powershell
cd c:\ged-test-tutor
git init
```

## 3. 원격 저장소 설정

GitHub 레포지토리 URL을 설정합니다:

```powershell
git remote add origin https://github.com/GELSI-Dragon/ged-test-tutor.git
```

또는 이미 원격 저장소가 있다면:

```powershell
git remote set-url origin https://github.com/GELSI-Dragon/ged-test-tutor.git
```

## 4. 원격 저장소 확인

```powershell
git remote -v
```

다음과 같이 표시되어야 합니다:
```
origin  https://github.com/GELSI-Dragon/ged-test-tutor.git (fetch)
origin  https://github.com/GELSI-Dragon/ged-test-tutor.git (push)
```

## 5. 파일 추가 및 커밋

```powershell
# 모든 파일 추가
git add .

# 커밋
git commit -m "feat: 검정고시 자동 학습 추적 및 평가 시스템 초기 설정

- Next.js 16 + TypeScript + Tailwind CSS 프로젝트 구성
- Tauri 2.x 데스크톱 앱 설정
- Zustand 상태 관리 (시험, 진행상황, 진단)
- 모던 UI 컴포넌트 (Button, Card, Badge)
- 검정고시 데이터 타입 정의
- 대시보드, 시험, 학습 페이지 구현
- Framer Motion 애니메이션 적용"
```

## 6. GitHub에 푸시

```powershell
# main 브랜치로 푸시
git branch -M main
git push -u origin main
```

## 7. 인증 문제 해결

GitHub에 푸시하려면 인증이 필요합니다:

### 방법 1: Personal Access Token 사용 (권장)

1. GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
2. "Generate new token (classic)" 클릭
3. 토큰 이름 입력 및 `repo` 권한 선택
4. 토큰 생성 후 복사
5. 푸시 시 비밀번호 대신 토큰 사용

### 방법 2: SSH 키 사용

```powershell
# SSH URL로 변경
git remote set-url origin git@github.com:GELSI-Dragon/ged-test-tutor.git
```

SSH 키가 없다면:
1. `ssh-keygen -t ed25519 -C "your_email@example.com"` 실행
2. 생성된 공개 키를 GitHub에 등록

## 8. 문제 해결

### "git이 인식되지 않습니다" 오류

- Git이 설치되어 있는지 확인
- PowerShell 재시작
- PATH 환경 변수에 Git 경로가 포함되어 있는지 확인

### "Permission denied" 오류

- Personal Access Token 또는 SSH 키 설정 확인
- GitHub 계정 권한 확인

### "remote origin already exists" 오류

```powershell
git remote remove origin
git remote add origin https://github.com/GELSI-Dragon/ged-test-tutor.git
```

## 다음 단계

- GitHub Actions를 통한 CI/CD 설정 (이미 `.github/workflows/ci.yml` 파일 생성됨)
- 프로젝트 설명 및 사용법 README 업데이트
- 이슈 템플릿 및 PR 템플릿 추가
