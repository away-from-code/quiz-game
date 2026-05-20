# Requirements Document

## Intent Analysis

- **User Request**: Phaser 기반 웹 퀴즈 게임. JSON으로 퀴즈 데이터(분류, 난이도, 퀴즈명, 객관식/OX여부, 답, 선택지목록) 관리
- **Request Type**: New Project (Greenfield)
- **Scope Estimate**: Single Component (단일 웹 애플리케이션)
- **Complexity Estimate**: Moderate (Phaser 게임 엔진 + 퀴즈 로직 + 애니메이션)

---

## Functional Requirements

### FR-1: 게임 플로우
- 랜덤 퀴즈 무한 반복 방식 (점수 누적)
- 한 세션 내에서 이미 출제된 퀴즈는 다시 나오지 않음
- 모든 퀴즈를 소진하면 세션 종료

### FR-2: 퀴즈 유형
- **객관식**: 복수 선택지 중 정답 선택
- **OX 퀴즈**: O / X 두 개의 큰 버튼으로 표시

### FR-3: 퀴즈 데이터 구조 (JSON)
- **분류(category)**: 보험 종류 기반 (보상, 계약, 청구 등)
- **난이도(difficulty)**: 3단계, 별(★)로 표기
- **퀴즈명(question)**: 문제 텍스트
- **유형(type)**: 객관식 / OX
- **답(answer)**: 정답
- **선택지목록(options)**: 객관식일 경우 선택지 배열

### FR-4: 데이터 로드
- 로컬 JSON 파일을 런타임에 fetch로 로드

### FR-5: 결과 화면
- 점수 표시 (맞은 개수 / 전체 개수)
- 정답/오답 리뷰 (각 문제별 정답 확인)
- 랭킹/최고점수 표시 (로컬 스토리지 기반)

### FR-6: 애니메이션 효과
- 정답/오답 시 이펙트
- 화면 전환 애니메이션

---

## Non-Functional Requirements

### NFR-1: 기술 스택
- **게임 엔진**: Phaser 3
- **빌드 도구**: Vite
- **언어**: JavaScript
- **테스트**: Vitest

### NFR-2: 화면 해상도
- 데스크톱 브라우저 전용
- 고정 해상도 (1280x720)

### NFR-3: 데이터 저장
- 최고점수/랭킹: 브라우저 localStorage 사용

---

## Extension Configuration

| Extension | Enabled | Decided At |
|---|---|---|
| Security Baseline | No | Requirements Analysis |
| Property-Based Testing | Partial (순수 함수 + 직렬화 round-trip만) | Requirements Analysis |
