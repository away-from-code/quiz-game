# Code Summary - quiz-game

## Architecture
Phaser 3 기반 단일 페이지 웹 퀴즈 게임. 4개 씬으로 구성.

## Files Generated

| File | Purpose |
|------|---------|
| `src/main.js` | Phaser Game 인스턴스 생성 |
| `src/config.js` | 게임 설정 (1280x720, 씬 등록) |
| `src/utils/QuizManager.js` | 퀴즈 로직 (랜덤 출제, 중복 방지, 점수, 랭킹) |
| `src/scenes/BootScene.js` | JSON 데이터 fetch 로드 |
| `src/scenes/MenuScene.js` | 메인 메뉴 (시작, 최고점수) |
| `src/scenes/QuizScene.js` | 퀴즈 플레이 (OX/객관식, 애니메이션) |
| `src/scenes/ResultScene.js` | 결과 (점수, 리뷰, 랭킹) |
| `public/data/quizzes.json` | 샘플 보험 퀴즈 12문제 |
| `tests/QuizManager.test.js` | 11개 테스트 (단위 + PBT) |

## Test Results
- 11 tests passed (8 unit + 3 PBT)
- Vite build successful
