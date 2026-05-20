# Code Generation Plan - quiz-game

## Unit Context
- **Unit**: quiz-game (단일 유닛)
- **Tech Stack**: Phaser 3 + Vite + Vitest + JavaScript
- **Target**: 데스크톱 브라우저 (1280x720)
- **Data**: 로컬 JSON 파일, 런타임 fetch 로드

## Project Structure
```
quiz-game/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── data/
│       └── quizzes.json
├── src/
│   ├── main.js
│   ├── config.js
│   ├── scenes/
│   │   ├── BootScene.js
│   │   ├── MenuScene.js
│   │   ├── QuizScene.js
│   │   └── ResultScene.js
│   └── utils/
│       └── QuizManager.js
└── tests/
    └── QuizManager.test.js
```

## Generation Steps

### Step 1: Project Setup
- [x] Create `package.json` (phaser, vite, vitest dependencies)
- [x] Create `vite.config.js`
- [x] Create `index.html`

### Step 2: Quiz Data (JSON)
- [x] Create `public/data/quizzes.json` (샘플 보험 퀴즈 데이터)

### Step 3: Game Configuration & Entry Point
- [x] Create `src/config.js` (Phaser 게임 설정 - 1280x720)
- [x] Create `src/main.js` (Phaser 게임 인스턴스 생성)

### Step 4: QuizManager (핵심 비즈니스 로직)
- [x] Create `src/utils/QuizManager.js`

### Step 5: BootScene (에셋 로드)
- [x] Create `src/scenes/BootScene.js`

### Step 6: MenuScene (메인 메뉴)
- [x] Create `src/scenes/MenuScene.js`

### Step 7: QuizScene (퀴즈 플레이)
- [x] Create `src/scenes/QuizScene.js`

### Step 8: ResultScene (결과 화면)
- [x] Create `src/scenes/ResultScene.js`

### Step 9: Unit Tests
- [x] Create `tests/QuizManager.test.js`

### Step 10: Documentation
- [x] Create `aidlc-docs/construction/quiz-game/code/code-summary.md`
