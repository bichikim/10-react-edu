# React 교육 프로젝트

React + TypeScript + Vite를 사용한 React 학습 프로젝트입니다.

## 기술 스택

- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite** - 빌드 도구 및 개발 서버
- **React Router 7** - 라우팅
- **TanStack Query** - 데이터 페칭 및 상태 관리
- **Tailwind CSS 4** - 스타일링
- **Vitest** - 테스트 프레임워크
- **Immer** - 불변성 관리
- **React Error Boundary** - 에러 처리

## 프로젝트 구조

```
src/
├── routes/
│   ├── content1/     # JSX 기초, Props, 이벤트 처리
│   ├── content2/     # 렌더링, State, useReducer
│   ├── content3/     # Hooks (useEffect, useRef 등)
│   ├── content4/     # Context, Suspense, Error Boundary
│   ├── content6/     # Immer
│   └── mini-project/ # 영화 검색 프로젝트
├── utils/
│   └── api/          # API 유틸리티
└── App.tsx           # 메인 앱 컴포넌트
```

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

개발 서버는 `http://localhost:5173`에서 실행됩니다.

### 빌드

```bash
npm run build
```

### 미리보기

```bash
npm run preview
```

### 테스트

```bash
npm test
```

### 린트

```bash
npm run lint
```

## 주요 학습 내용

### Content 1: JSX 기초
- JSX 요소 생성
- 조건부 렌더링
- 리스트 렌더링
- Props 전달 및 타입 정의
- 이벤트 처리

### Content 2: State & 렌더링
- 컴포넌트 렌더링
- State 업데이트
- useReducer
- 상태 끌어올리기 (Lifting State Up)

### Content 3: Hooks
- useEffect
- useRef
- 의존성 배열 관리
- 커스텀 훅

### Content 4: 고급 기능
- Context API
- Suspense
- Error Boundary
- Debounce & Throttle

### Content 6: 상태 관리
- Immer를 활용한 불변성 관리

## 미니 프로젝트

영화 검색 애플리케이션을 포함하고 있습니다.

## 개발 환경

- Node.js
- npm
- TypeScript 5.7
- Vite 6
