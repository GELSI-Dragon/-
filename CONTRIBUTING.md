# 기여 가이드

검정고시 튜터 프로젝트에 기여해주셔서 감사합니다!

## 개발 환경 설정

1. 저장소 클론:
```bash
git clone https://github.com/GELSI-Dragon/ged-test-tutor.git
cd ged-test-tutor
```

2. 의존성 설치:
```bash
npm install
```

3. 개발 서버 실행:
```bash
npm run dev
```

## 코드 스타일

- TypeScript 사용
- ESLint 규칙 준수
- 컴포넌트는 함수형 컴포넌트 사용
- 상태 관리는 Zustand 사용
- UI 컴포넌트는 `components/ui/` 디렉토리에 위치

## 커밋 메시지 규칙

- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 포맷팅, 세미콜론 누락 등
- `refactor`: 코드 리팩토링
- `test`: 테스트 코드 추가
- `chore`: 빌드 업무 수정, 패키지 매니저 설정 등

예시:
```
feat: 검정고시 문제 데이터 로딩 기능 추가
fix: 시험 결과 저장 시 오류 수정
```

## Pull Request

1. 새로운 브랜치 생성:
```bash
git checkout -b feature/your-feature-name
```

2. 변경사항 커밋:
```bash
git add .
git commit -m "feat: 기능 설명"
```

3. GitHub에 푸시:
```bash
git push origin feature/your-feature-name
```

4. GitHub에서 Pull Request 생성

## 이슈 리포트

버그를 발견하셨거나 개선 사항이 있으시면 이슈를 생성해주세요.
