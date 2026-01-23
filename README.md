# 검정고시 튜터 (GED Test Tutor)

한국교육과정평가원 기출문제 기반의 검정고시 자동 학습 추적 및 평가 시스템입니다.

대안교육기관, 대안학교, 대안학교 위탁교육기관 등에서 라이선스만 준수하면 사용하실 수 있습니다.

## 🎯 주요 기능

- **기출문제 학습**: 초졸, 중졸, 고졸 검정고시 기출문제 체계적 학습
- **자동 채점**: 답안 입력 시 즉시 자동 채점 및 상세 해설 제공
- **학습 추적**: 학습 진행 상황 실시간 추적 및 시각화
- **진단 및 평가**: 취약 영역 분석 및 개인 맞춤형 학습 계획 제안
- **랭킹 시스템**: 선의의 경쟁을 통한 학습 동기 부여
- **교사 대시보드**: 학생들의 학습 진행 상태, 숙련도, 채점 상태, 진단 평가 결과 확인
- **데스크톱 앱**: Tauri 기반 네이티브 데스크톱 애플리케이션

## 🛠 기술 스택

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Animation**: Framer Motion
- **Desktop**: Tauri 2.x, Rust
- **Icons**: Lucide React

## 📦 설치 및 실행

### 사전 요구사항

- Node.js 18 이상
- Rust (Tauri 개발용)
- npm 또는 yarn

### 개발 환경 설정

1. 의존성 설치:
```bash
npm install
```

2. 개발 서버 실행 (웹):
```bash
npm run dev
```

3. Tauri 개발 모드 실행:
```bash
npm run tauri:dev
```

### 빌드

1. 웹 빌드:
```bash
npm run build
```

2. Tauri 데스크톱 앱 빌드:
```bash
npm run tauri:build
```

## 📁 프로젝트 구조

```
ged-test-tutor/
├── app/                    # Next.js App Router 페이지
│   ├── page.tsx            # 메인 페이지
│   ├── layout.tsx          # 루트 레이아웃
│   └── globals.css         # 전역 스타일
├── components/             # React 컴포넌트
│   └── ui/                # UI 컴포넌트
├── store/                  # Zustand 상태 관리
│   ├── exam-store.ts      # 시험 결과 관리
│   ├── progress-store.ts  # 학습 진행 상황 관리
│   └── diagnostic-store.ts # 진단 결과 관리
├── types/                  # TypeScript 타입 정의
│   └── ged.ts             # 검정고시 관련 타입
├── data/                   # 데이터 파일
│   └── sample-questions.ts # 샘플 문제 데이터
├── lib/                    # 유틸리티 함수
│   └── utils.ts           # 공통 유틸리티
└── src-tauri/             # Tauri Rust 백엔드
    ├── src/
    ├── Cargo.toml
    └── tauri.conf.json
```

## 🎨 UI/UX 특징

- **모던 디자인**: 그라데이션, 그림자, 애니메이션을 활용한 현대적인 UI
- **반응형 디자인**: 다양한 화면 크기에 최적화
- **다크 모드 지원**: 시스템 설정에 따른 자동 다크 모드
- **부드러운 애니메이션**: Framer Motion을 활용한 자연스러운 전환 효과
- **직관적인 네비게이션**: 사용자 친화적인 인터페이스

## 📊 검정고시 유형 및 과목

### 초졸 검정고시
- 국어, 수학, 사회, 과학, 영어, 도덕

### 중졸 검정고시
- 국어, 수학, 사회, 과학, 영어, 도덕

### 고졸 검정고시
- 국어, 수학, 사회, 과학, 영어, 도덕, 한국사

## 🔄 개발 환경 추천

이 프로젝트는 **로컬 개발 환경**을 권장합니다:

- Tauri는 네이티브 바이너리를 빌드해야 하므로 로컬 환경이 더 편리합니다
- Rust와 Node.js를 모두 사용하므로 로컬에서 직접 관리하는 것이 효율적입니다
- 디버깅과 개발 경험이 더 원활합니다

Docker는 프로덕션 빌드나 CI/CD 파이프라인에서 사용하는 것을 권장합니다.

## 📝 라이선스

MIT License - 이 프로젝트는 개인 학습 및 교육 목적으로 제작되었습니다.

## 🤝 기여

이슈 및 개선 사항은 언제든 환영합니다!

자세한 기여 가이드는 [CONTRIBUTING.md](./CONTRIBUTING.md)를 참고해주세요.

## 📚 관련 문서

- [Git 설정 가이드](./GIT_SETUP.md) - Git 초기 설정 방법
- [기여 가이드](./CONTRIBUTING.md) - 프로젝트 기여 방법

## 🚀 빠른 시작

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

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📝 Git 설정

프로젝트를 GitHub에 연결하려면 [GIT_SETUP.md](./GIT_SETUP.md) 파일을 참고하세요.
