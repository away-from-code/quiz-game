# 🏥 보험 퀴즈 게임

Phaser 3 기반 웹 퀴즈 게임입니다. 보험(보상/계약/청구) 관련 지식을 일상생활 시나리오로 쉽게 학습할 수 있습니다.

## 🎮 게임 방식

- 30문제 풀에서 **매 세션 10문제**를 랜덤 출제
- 한 세션 내 동일 문제 중복 없음
- **객관식** (4지선다) + **OX 퀴즈** 혼합
- 정답 시 폭죽 이펙트 🎉, 오답 시 빨간 피드백
- 세션 종료 후 채점표에서 내 답/정답 비교 확인
- 최고점수 랭킹 (브라우저 localStorage 저장)

## 🖥️ 스크린 구성

| 화면 | 설명 |
|------|------|
| Boot | 퀴즈 데이터 로드 (로딩 화면) |
| Menu | 게임 타이틀, 최고점수, 시작 버튼 |
| Quiz | 문제 출제 (카테고리/난이도 표시, 프로그레스 바, 정답/오답 애니메이션) |
| Result | 채점표 (번호/결과/분류/문제/내 답/정답), 랭킹 TOP 3, 다시하기 |

## 🚀 시작하기

### 필수 조건
- Node.js 18+

### 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# 테스트 실행
npm test
```

## 📁 프로젝트 구조

```
quiz-game/
├── index.html                  # HTML 엔트리 (폰트 로드 포함)
├── package.json
├── vite.config.js
├── public/
│   └── data/
│       └── quizzes.json        # 퀴즈 데이터 (30문제)
├── src/
│   ├── main.js                 # Phaser Game 인스턴스 생성
│   ├── config.js               # 게임 설정 (해상도, 씬, 폰트)
│   ├── scenes/
│   │   ├── BootScene.js        # 데이터 로드
│   │   ├── MenuScene.js        # 메인 메뉴
│   │   ├── QuizScene.js        # 퀴즈 플레이
│   │   └── ResultScene.js      # 결과 채점표
│   └── utils/
│       └── QuizManager.js      # 핵심 로직 (출제/채점/랭킹)
├── tests/
│   └── QuizManager.test.js     # 단위 테스트 + PBT (11개)
└── aidlc-docs/                 # AI-DLC 워크플로우 문서
```

## 📝 퀴즈 데이터 형식

`public/data/quizzes.json`에 아래 형식으로 문제를 추가/수정할 수 있습니다:

```json
{
  "id": 1,
  "category": "보상",
  "difficulty": 2,
  "question": "감기로 동네 병원에 갔을 때, 실손보험으로 돌려받을 수 있는 금액 계산 시 공제되는 본인부담금은?",
  "type": "multiple",
  "answer": "1만원",
  "options": ["5천원", "1만원", "2만원", "공제 없이 전액 보상"]
}
```

| 필드 | 설명 | 값 |
|------|------|-----|
| `id` | 고유 번호 | 숫자 |
| `category` | 분류 | "보상", "계약", "청구" 등 |
| `difficulty` | 난이도 | 1(★☆☆), 2(★★☆), 3(★★★) |
| `question` | 문제 텍스트 | 문자열 |
| `type` | 퀴즈 유형 | "multiple" 또는 "ox" |
| `answer` | 정답 | 문자열 (options 중 하나 또는 "O"/"X") |
| `options` | 선택지 | 배열 (객관식: 4개, OX: ["O","X"]) |

## 🎨 디자인

- **해상도**: 1280×720 (데스크톱 전용)
- **배경**: 그라데이션 (다크 퍼플 계열)
- **폰트**: 
  - 타이틀/버튼: Gamja Flower (카카오 스타일 손글씨)
  - 문제/답/본문: Noto Sans KR (가독성 우선)
- **애니메이션**: 
  - 씬 전환 페이드
  - 버튼 hover 확대 효과
  - 선택지 순차 입장 (staggered)
  - 정답 시 폭죽 파티클
  - 오답 시 어두운 오버레이 + 빨간 피드백
  - 결과 점수 카운트업

## 🧪 테스트

```bash
npm test
```

11개 테스트 (Vitest + fast-check PBT):
- 데이터 로드
- 리셋
- 중복 방지 출제 (2개)
- 정답 확인 (3개)
- 결과 조회
- PBT: 점수 ≤ 총 답변 수
- PBT: 점수 ≥ 0
- PBT: 정답 시 점수 정확히 +1

## ⚙️ 기술 스택

| 항목 | 기술 |
|------|------|
| 게임 엔진 | Phaser 3.87.0 |
| 빌드 도구 | Vite 6.3.5 |
| 언어 | JavaScript (ES Modules) |
| 테스트 | Vitest 3.1.3 |
| PBT | fast-check 4.1.1 |
| 폰트 | Google Fonts (Gamja Flower, Noto Sans KR) |
| 데이터 저장 | localStorage (랭킹) |

## 📋 세션당 출제 수 변경

`src/utils/QuizManager.js` 상단의 상수를 수정:

```js
const QUIZ_PER_SESSION = 10; // 원하는 숫자로 변경
```

## 📄 라이선스

이 프로젝트는 학습/교육 목적으로 제작되었습니다.
