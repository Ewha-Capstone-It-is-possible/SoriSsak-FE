# 소리싹 (SoriSsak) — Frontend

> 무발화 자폐 아동의 의사표현을 지원하는 **AI 기반 개인맞춤형 의사소통(AAC) 모바일 앱**의 프론트엔드 레포지토리입니다.
>
> 단어 확장 · 문장 생성 · 이미지 생성 · 음성 출력 · 데이터 분석을 하나의 흐름으로 연결하여, 아동이 자신의 표현을 직관적으로 경험하고 보호자가 발달 추이를 데이터로 확인할 수 있도록 합니다.

---

## 목차

1. [프로젝트 설명](#1-프로젝트-설명)
2. [Repository 구성](#2-repository-구성)
3. [Source code 설명](#3-source-code-설명)
4. [How to build (개발 환경 구축)](#4-how-to-build-개발-환경-구축)
5. [How to install (의존성 설치 및 실행)](#5-how-to-install-의존성-설치-및-실행)
6. [How to test](#6-how-to-test)
7. [Sample data 설명](#7-sample-data-설명)
8. [Database 및 사용 데이터 설명](#8-database-및-사용-데이터-설명)
9. [사용한 오픈소스 설명](#9-사용한-오픈소스-설명)

---

## 1. 프로젝트 설명

### 1.1 과제 개요

- **과제명**: 무발화 자폐 아동의 의사표현 어려움 해소를 위한 AI 기반 개인맞춤형 의사소통 어플리케이션
- **팀명**: 36팀 _이게되네_ (이화여자대학교 캡스톤디자인)
- **서비스명**: 소리싹 (SoriSsak)

### 1.2 해결하고자 하는 문제

자폐 스펙트럼 장애 아동 중 약 25~35%가 언어로 의사를 표현하기 어려운 **무발화(minimally verbal)** 상태에 놓여 있습니다. 기존 PECS(그림 카드) 및 AAC 앱은 다음과 같은 한계를 가집니다.

- 아동 개인차(언어 수준·선호 단어) 반영 부족
- 정적인 콘텐츠로 인한 흥미·동기 부족
- 카드 제작·휴대 등 물리적 제약
- 사용 기록이 축적·분석되지 않아 발달 추이를 객관적으로 파악하기 어려움

### 1.3 핵심 기능

| 기능 | 설명 |
| --- | --- |
| AI 기반 단어 확장 · 문장 생성 | 단어 선택 시 연관 명사/동사/형용사를 추천하고 자연스러운 문장으로 자동 조합 |
| 이미지 · 음성 통합 출력 | Stable Diffusion 이미지 + Clova Voice TTS로 멀티모달 피드백 제공 |
| 개인 맞춤 온보딩 | 아동·보호자 정보, 발달 수준, 선호 단어를 입력받아 초기 환경 구성 |
| 사용 데이터 자동 축적 · 분석 | 단어 빈도, 문장 길이, 감정 표현 등을 분석해 발달 리포트 제공 |
| 리포트 PDF 공유 | 보호자가 교사·치료사에게 PDF로 발달 리포트 공유 |
| 보상 시스템(게이미피케이션) | 캐릭터·배지·애니메이션으로 자발적 참여 유도 |

### 1.4 기술 스택

- **Framework**: React Native 0.81.5 + Expo SDK 54 + Expo Router v6 (typed routes)
- **Language**: TypeScript 5.9
- **Styling**: NativeWind 4 (Tailwind CSS for RN) + 토큰 기반 스타일 시스템
- **State / Data**: TanStack React Query 5, Axios
- **Tooling**: pnpm 10.20.0, ESLint 9, Prettier 3
- **Native 기능**: expo-speech(TTS), expo-image-picker, expo-print, expo-sharing, expo-file-system 등

---

## 2. Repository 구성

소리싹 프로젝트는 다음 **3개의 GitHub Repository**로 구성되어 있습니다. 본 레포는 그중 **Frontend** 입니다.

| Repository | 역할 | URL |
| --- | --- | --- |
| **SoriSsak-FE** _(현재 레포)_ | React Native(Expo) 기반 모바일 앱 클라이언트 | https://github.com/Ewha-Capstone-It-is-possible/SoriSsak-FE |
| **SoriSsack-Back** | FastAPI 기반 백엔드 서버, DB 및 AI 모듈 연동 | https://github.com/Ewha-Capstone-It-is-possible/SoriSsack-Back |
| **Docs** | 기획서, 보고서, API 명세, 디자인 산출물 등 문서 | https://github.com/Ewha-Capstone-It-is-possible/Docs |

> 앱을 **End-to-End**로 실행하려면 `SoriSsack-Back`을 함께 띄우거나, 본 레포의 `.env`에 배포된 백엔드 URL을 지정해야 합니다(아래 [4. How to build](#4-how-to-build-개발-환경-구축) 참고).

---

## 3. Source code 설명

본 레포는 React Native에 적합하게 단순화한 **Feature-Sliced Design(FSD)** 구조를 따릅니다.

```
SoriSsak-FE/
├── app.json                 # Expo 앱 설정 (이름/아이콘/플러그인/스플래시)
├── babel.config.js          # Babel 설정 (NativeWind, module-resolver)
├── metro.config.js          # Metro 번들러 설정 (svg transformer 포함)
├── tailwind.config.js       # Tailwind/NativeWind 토큰 정의
├── tsconfig.json            # TypeScript 설정 (path alias 포함)
├── eslint.config.js         # ESLint 9 Flat Config
├── package.json             # 의존성 및 스크립트
├── pnpm-lock.yaml           # 의존성 잠금 파일 (pnpm)
├── .env                     # 환경 변수 (커밋되지 않음, 직접 생성 필요)
├── assets/                  # 이미지 등 정적 리소스
├── docs/                    # 명세, 보고서, 아키텍처 문서
└── src/
    ├── app/                 # Expo Router 라우트 (= Pages)
    │   ├── _layout.tsx
    │   ├── index.tsx
    │   ├── (auth)/          # 로그인 / 스플래시
    │   ├── onboarding/      # 온보딩 스텝 라우트
    │   ├── children/        # 아동 모드 화면
    │   └── parents/         # 보호자 모드 화면
    ├── pages/               # 페이지 모듈 (라우트 전용 컴포지션)
    ├── widgets/             # 도메인 단위 UI 블록 (홈, 통계, 리포트 등)
    ├── features/            # 사용자 행위 단위 (단어 추천, 표현 생성 등)
    │   ├── child-profile/
    │   ├── expression-creation/
    │   ├── health-check/
    │   ├── onboarding/
    │   ├── word-card/
    │   ├── word-recommendation/
    │   └── word-usage-log/
    └── shared/              # 도메인 비종속 공통 모듈
        ├── apis/            # axios 클라이언트, 에러/응답 표준화
        ├── assets/          # 공유 아이콘/이미지
        ├── configs/         # 앱 전역 설정
        ├── libs/            # 외부 라이브러리 래퍼
        ├── providers/       # React Query, Theme 등 Provider
        ├── styles/          # 토큰/공통 스타일
        └── ui/              # 공통 UI 컴포넌트(Button, Header 등)
```

### 3.1 레이어별 책임

- **app (Pages/Screens)**: Expo Router 라우트. 비즈니스 로직 없이 widget/feature를 조합합니다.
- **widgets**: 페이지 안에서 재사용 가능한 큰 UI 블록 (예: `children-speaking-view`, `parents-report-view`).
- **features**: 사용자 행위 단위 기능 (예: `expression-creation`, `word-recommendation`).
- **shared**: 도메인과 무관한 재사용 모듈 (axios 인스턴스, 공용 버튼, 토큰 등).

자세한 코딩 컨벤션과 네이밍 규칙은 [`AGENTS.md`](./AGENTS.md)를 참고하세요.

### 3.2 백엔드 API 연동

- 모든 HTTP 요청은 `src/shared/apis/apiClient.ts`의 axios 인스턴스를 통해 전송합니다.
- Base URL은 `EXPO_PUBLIC_API_BASE_URL` 환경 변수로 주입되며, 미설정 시 `http://localhost:8000/api/v1`로 fallback 됩니다.
- API 명세 전문은 [`docs/API_SPEC.md`](./docs/API_SPEC.md) 참고.

---

## 4. How to build (개발 환경 구축)

처음 보는 사람도 그대로 따라 할 수 있도록 단계별로 안내합니다.

### 4.1 사전 요구 사항

| 도구 | 권장 버전 | 비고 |
| --- | --- | --- |
| **Node.js** | 20.x 이상 (LTS) | `node -v` 로 확인 |
| **pnpm** | 10.20.0 | 본 레포는 pnpm 잠금 파일을 사용합니다 |
| **Git** | 최신 | 레포 clone 용 |
| **Expo CLI** | 자동 (npx) | 별도 글로벌 설치 불필요 |
| **iOS 시뮬레이터** | Xcode 15+ (macOS) | iOS에서 실행할 경우 |
| **Android 에뮬레이터** | Android Studio + JDK 17 | Android에서 실행할 경우 |
| **Expo Go 앱** | 최신 | 실기기 테스트 시 (App Store / Play Store에서 설치) |

pnpm이 없다면 아래 명령으로 설치합니다.

```bash
# corepack(권장)
corepack enable
corepack prepare pnpm@10.20.0 --activate

# 또는 npm
npm install -g pnpm@10.20.0
```

### 4.2 레포 Clone

```bash
git clone https://github.com/Ewha-Capstone-It-is-possible/SoriSsak-FE.git
cd SoriSsak-FE
```

### 4.3 환경 변수 설정

루트에 `.env` 파일을 생성하고 아래 예시를 복사해 사용합니다. **이 파일은 `.gitignore`에 포함되어 있어 커밋되지 않습니다.**

```dotenv
# .env (예시)
# 백엔드 API Base URL — 끝에 슬래시는 자동으로 제거됩니다.
EXPO_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1
```

| 변수명 | 필수 | 설명 | 예시 |
| --- | --- | --- | --- |
| `EXPO_PUBLIC_API_BASE_URL` | 선택 | 백엔드 API Base URL. 미설정 시 `http://localhost:8000/api/v1`로 fallback | `http://3.26.181.63:8000/api/v1` |

> **주의**: Expo는 `EXPO_PUBLIC_` 접두사가 붙은 변수만 클라이언트 번들에 주입합니다. 새 변수 추가 시 동일 규칙을 따르세요.
>
> 외부 API Key(예: Clova Voice, OpenAI 등)는 **반드시 백엔드(SoriSsack-Back)**에서 관리합니다. 프론트엔드에 노출되어서는 안 됩니다.

### 4.4 백엔드 연결 옵션

| 옵션 | 사용 시점 | 설정 |
| --- | --- | --- |
| 로컬 백엔드 | `SoriSsack-Back`을 함께 띄울 때 | `EXPO_PUBLIC_API_BASE_URL=http://localhost:8000/api/v1` |
| 배포 백엔드 | 백엔드 없이 앱만 확인할 때 | `EXPO_PUBLIC_API_BASE_URL=http://3.26.181.63:8000/api/v1` |

> 실기기에서 로컬 백엔드를 사용하려면 `localhost` 대신 PC의 LAN IP(예: `http://192.168.0.10:8000/api/v1`)를 사용해야 합니다.

---

## 5. How to install (의존성 설치 및 실행)

### 5.1 의존성 설치

```bash
pnpm install
```

### 5.2 개발 서버 실행

```bash
# Expo 개발 서버 (QR 코드 출력)
pnpm start

# 플랫폼 지정 실행
pnpm ios       # iOS 시뮬레이터
pnpm android   # Android 에뮬레이터
pnpm web       # 웹 브라우저
```

### 5.3 실기기에서 실행하기

1. 휴대폰에 **Expo Go** 앱을 설치합니다.
2. PC와 휴대폰을 **같은 Wi-Fi**에 연결합니다.
3. `pnpm start`로 개발 서버를 실행합니다.
4. 터미널에 출력된 **QR 코드**를 휴대폰 카메라(iOS) 또는 Expo Go 앱(Android)으로 스캔합니다.

### 5.4 자주 만나는 문제 해결

| 증상 | 해결 |
| --- | --- |
| `Metro bundler` 캐시 오류 | `pnpm start --clear` |
| 실기기에서 API 호출 실패 | `.env`의 URL을 `localhost`가 아닌 PC LAN IP로 변경 |
| iOS 시뮬레이터가 열리지 않음 | Xcode → Preferences → Locations에서 Command Line Tools 지정 확인 |
| Android 빌드 실패 | JDK 17 사용 여부 확인, `ANDROID_HOME` 환경 변수 설정 확인 |
| 환경 변수가 반영되지 않음 | `.env` 수정 후 개발 서버 재시작 (`Ctrl+C` 후 `pnpm start`) |

---

## 6. How to test

### 6.1 정적 분석 (Lint & Format)

```bash
# ESLint 검사
pnpm lint

# Prettier 포맷팅
pnpm format
```

### 6.2 타입 검사

```bash
pnpm exec tsc --noEmit
```

### 6.3 수동 기능 테스트 시나리오

본 프로젝트는 자동화된 e2e 테스트 대신 다음 시나리오를 수동 검증합니다.

1. **앱 진입 → 스플래시 → 로그인** 화면이 정상적으로 표시되는가?
2. **온보딩** 단계에서 아동/보호자 정보 입력이 저장되는가?
3. **아동 모드**에서 단어 카드 선택 → 문장 생성 → 음성 출력(TTS)이 동작하는가?
4. **보호자 모드**에서 통계/리포트가 표시되는가?
5. **리포트 PDF 공유**가 정상 동작하는가? (`expo-print` + `expo-sharing`)
6. 백엔드와의 API 통신이 정상인가? `docs/API_SPEC.md`의 각 엔드포인트가 200 응답을 반환하는지 확인.

### 6.4 백엔드 헬스 체크

앱과 백엔드가 정상 연결되었는지 빠르게 확인하려면 다음을 호출합니다.

```bash
curl ${EXPO_PUBLIC_API_BASE_URL:-http://localhost:8000/api/v1}/health
# 기대 응답:
# {"success": true, "data": {"status": "ok"}, "message": "서버가 정상 동작 중입니다."}
```

---

## 7. Sample data 설명

본 프로젝트의 샘플 데이터는 **백엔드 레포(`SoriSsack-Back`)** 에서 관리됩니다. 백엔드를 띄우면 시드 데이터가 함께 적재되어, 프론트엔드는 별도의 mock 없이도 다음을 확인할 수 있습니다.

- 카테고리별 기본 단어 카드 세트 (음식, 감정, 행동 등)
- 샘플 아동 프로필(이름·연령·발달 수준)
- 단어 사용 로그 · 문장 생성 기록의 예시 데이터

샘플 데이터 사용 방법:

1. `SoriSsack-Back`을 README의 안내대로 띄웁니다.
2. 본 레포의 `.env`에서 `EXPO_PUBLIC_API_BASE_URL`을 해당 백엔드를 가리키도록 설정합니다.
3. 앱을 실행하면 시드된 데이터를 기반으로 화면이 구성됩니다.

> **백엔드를 띄우기 어려운 경우**에는 `.env`를 배포 서버(`http://3.26.181.63:8000/api/v1`)로 지정하면 시드 데이터를 그대로 사용할 수 있습니다(레포 유지 기간 동안 가용).

---

## 8. Database 및 사용 데이터 설명

### 8.1 데이터 저장 위치

- **서버 DB**: MySQL(관계형 DB) — 백엔드(`SoriSsack-Back`)에서 관리.
- **클라이언트 로컬 저장소**: 없음. 프론트엔드는 화면 상태와 React Query 캐시만 보관하며, 모든 영속 데이터는 서버로 전송됩니다.

### 8.2 주요 엔터티 (요약)

상세 스키마와 마이그레이션은 `SoriSsack-Back` 레포의 README와 모델 정의를 참고하세요. 프론트엔드 관점에서 다루는 핵심 엔터티는 다음과 같습니다.

| 엔터티 | 주요 필드 | 설명 |
| --- | --- | --- |
| `Child` | `baby_id`, `name`, `age`, `language_level` | 아동 프로필 |
| `Parent` | `parent_id`, `email`, `child_ids[]` | 보호자 프로필 |
| `WordCard` | `card_id`, `category`, `word`, `image_url` | 단어 카드 |
| `Expression` | `expression_id`, `baby_id`, `sentence`, `image_url`, `audio_url`, `created_at` | 생성된 표현(문장) 기록 |
| `WordUsageLog` | `log_id`, `baby_id`, `card_id`, `used_at` | 단어 선택 이력(분석 입력) |
| `Report` | `report_id`, `baby_id`, `period`, `metrics` | 발달 리포트 |

전체 API 명세는 [`docs/API_SPEC.md`](./docs/API_SPEC.md), 프론트엔드 관점 명세는 [`docs/FRONTEND_API_SPEC.md`](./docs/FRONTEND_API_SPEC.md)에 정리되어 있습니다.

### 8.3 응답 형식

모든 API는 다음 공통 래퍼를 사용합니다.

```json
{ "success": true,  "data": { /* ... */ }, "message": "..." }
{ "success": false, "error": { "code": "ERROR_CODE", "message": "..." } }
```

---

## 9. 사용한 오픈소스 설명

라이선스 전문은 각 패키지의 저장소를 참조하세요. 대부분 MIT 라이선스이며 상업적 사용이 허용됩니다.

### 9.1 핵심 프레임워크 · 런타임

| 패키지 | 버전 | 용도 | 라이선스 |
| --- | --- | --- | --- |
| [`react`](https://github.com/facebook/react) | 19.1.0 | UI 렌더링 코어 | MIT |
| [`react-native`](https://github.com/facebook/react-native) | 0.81.5 | iOS/Android 네이티브 런타임 | MIT |
| [`expo`](https://github.com/expo/expo) | 54 | RN 개발 워크플로 / SDK | MIT |
| [`expo-router`](https://docs.expo.dev/router/introduction/) | 6 | 파일 기반 네이티브 라우팅 | MIT |
| [`typescript`](https://github.com/microsoft/TypeScript) | 5.9 | 정적 타입 | Apache-2.0 |

### 9.2 UI · 스타일링

| 패키지 | 용도 |
| --- | --- |
| [`nativewind`](https://www.nativewind.dev/) | RN에서 Tailwind 유틸리티 클래스 사용 |
| [`tailwindcss`](https://tailwindcss.com/) | 디자인 토큰/유틸리티 |
| [`@expo/vector-icons`](https://docs.expo.dev/guides/icons/) | 아이콘 세트 |
| [`react-native-svg`](https://github.com/software-mansion/react-native-svg) | SVG 렌더링 |
| [`react-native-svg-transformer`](https://github.com/kristerkari/react-native-svg-transformer) | SVG import 지원 (Metro) |
| [`react-native-reanimated`](https://github.com/software-mansion/react-native-reanimated) | 애니메이션 |
| [`react-native-gesture-handler`](https://github.com/software-mansion/react-native-gesture-handler) | 제스처 |
| [`react-native-safe-area-context`](https://github.com/th3rdwave/react-native-safe-area-context) | Safe area 처리 |

### 9.3 네비게이션 · 데이터

| 패키지 | 용도 |
| --- | --- |
| [`@react-navigation/native`](https://reactnavigation.org/) | Expo Router 기반 네비게이션 코어 |
| [`@react-navigation/bottom-tabs`](https://reactnavigation.org/) | 하단 탭 |
| [`@react-navigation/stack`](https://reactnavigation.org/) | 스택 네비게이션 |
| [`@tanstack/react-query`](https://tanstack.com/query) | 서버 상태 / 캐싱 |
| [`@dev-plugins/react-query`](https://github.com/expo/dev-plugins) | Expo Devtools 연동 |
| [`axios`](https://github.com/axios/axios) | HTTP 클라이언트 |

### 9.4 Expo 모듈 (네이티브 기능)

| 패키지 | 용도 |
| --- | --- |
| `expo-speech` | TTS(음성 합성) |
| `expo-image` / `expo-image-picker` | 이미지 표시 및 선택 |
| `expo-print` + `expo-sharing` | 발달 리포트 PDF 변환 및 공유 |
| `expo-file-system` | 파일 입출력 |
| `expo-font` | 커스텀 폰트 |
| `expo-haptics` | 햅틱 피드백 |
| `expo-splash-screen` / `expo-status-bar` / `expo-system-ui` | 시스템 UI 제어 |
| `expo-linking` / `expo-web-browser` | 딥링크 / 외부 브라우저 |
| `expo-constants` / `expo-symbols` | 런타임 상수 / 심볼 아이콘 |

### 9.5 개발 도구

| 패키지 | 용도 |
| --- | --- |
| [`eslint`](https://eslint.org/) + `eslint-config-expo` + `typescript-eslint` | 정적 분석 |
| [`prettier`](https://prettier.io/) | 포맷팅 |
| [`babel-plugin-module-resolver`](https://github.com/tleunen/babel-plugin-module-resolver) | path alias 해석 |

전체 의존성 목록은 [`package.json`](./package.json)을 참고하세요.

---

## 부록: 빠른 시작 (TL;DR)

```bash
# 1. Clone
git clone https://github.com/Ewha-Capstone-It-is-possible/SoriSsak-FE.git
cd SoriSsak-FE

# 2. 환경 변수
echo "EXPO_PUBLIC_API_BASE_URL=http://3.26.181.63:8000/api/v1" > .env

# 3. 설치 & 실행
corepack enable && corepack prepare pnpm@10.20.0 --activate
pnpm install
pnpm start

# 4. QR 코드를 Expo Go 앱으로 스캔 → 실기기 실행
```

---

## 라이선스

본 프로젝트는 이화여자대학교 캡스톤디자인 산출물로, 별도 라이선스 명시 전까지 모든 권리는 팀 _이게되네_에 있습니다.
