# Requirements Verification Questions

아래 질문에 답변해 주세요. 각 질문의 [Answer]: 뒤에 선택지 문자를 입력해 주세요.

## Question 1
퀴즈 게임의 주요 게임 플로우는 어떤 형태인가요?

A) 카테고리 선택 → 퀴즈 풀기 → 결과 확인 (단일 세션)
B) 스테이지/레벨 기반 진행 (레벨 클리어 방식)
C) 타이머 기반 (제한 시간 내 최대한 많이 풀기)
D) 랜덤 퀴즈 무한 반복 (점수 누적)
X) Other (please describe after [Answer]: tag below)

[Answer]: D 한 세션에서 나온 퀴즈는 다시 나오면 안됨 

## Question 2
퀴즈 화면에서 Phaser를 어떤 용도로 사용하려고 하나요?

A) 단순 UI 렌더링 (텍스트 + 버튼 형태의 퀴즈 화면)
B) 애니메이션 효과 포함 (정답/오답 시 이펙트, 전환 애니메이션 등)
C) 캐릭터/게임 요소 포함 (캐릭터가 이동하며 퀴즈를 풀거나, 보상 연출 등)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question 3
JSON 퀴즈 데이터의 "분류(카테고리)"는 어떤 종류를 예상하나요?

A) 학과목 기반 (수학, 과학, 영어, 역사 등)
B) 일반 상식 기반 (스포츠, 연예, IT, 음식 등)
C) 사용자 정의 (관리자가 자유롭게 카테고리 생성)
D) 아직 미정 (유연하게 어떤 분류든 가능하도록)
X) Other (please describe after [Answer]: tag below)

[Answer]: X 보험 종류. ex) 보상, 계약, 청구 등..

## Question 4
난이도는 몇 단계로 구분하나요?

A) 2단계 (쉬움/어려움)
B) 3단계 (쉬움/보통/어려움)
C) 5단계 (1~5 숫자 기반)
D) 자유 정의 (문자열로 자유롭게)
X) Other (please describe after [Answer]: tag below)

[Answer]: 3단계. 난이도는 별로 표기.

## Question 5
OX 퀴즈의 경우 선택지는 어떻게 표시하나요?

A) O / X 두 개의 큰 버튼
B) "맞다" / "틀리다" 텍스트 버튼
C) True / False 영문 표시
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question 6
퀴즈 결과 화면에서 보여줄 정보는?

A) 점수만 (맞은 개수 / 전체 개수)
B) 점수 + 정답/오답 리뷰 (각 문제별 정답 확인)
C) 점수 + 리뷰 + 랭킹/최고점수
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 7
퀴즈 데이터(JSON)는 어디에 저장/로드하나요?

A) 프로젝트 내 정적 JSON 파일 (빌드 시 포함)
B) 외부 서버/API에서 fetch
C) 로컬 파일이지만 런타임에 fetch로 로드
X) Other (please describe after [Answer]: tag below)

[Answer]: C

## Question 8
화면 해상도/타겟 디바이스는?

A) 데스크톱 브라우저 전용 (1280x720 등 고정)
B) 모바일 브라우저 전용 (세로 모드)
C) 반응형 (데스크톱 + 모바일 모두 지원)
X) Other (please describe after [Answer]: tag below)

[Answer]: A

## Question: Security Extensions
이 프로젝트에 보안 확장 규칙을 적용할까요?

A) Yes — 모든 보안 규칙을 blocking constraint로 적용 (프로덕션 수준 애플리케이션에 권장)
B) No — 보안 규칙 건너뛰기 (PoC, 프로토타입, 실험적 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B

## Question: Property-Based Testing Extension
이 프로젝트에 속성 기반 테스트(PBT) 규칙을 적용할까요?

A) Yes — 모든 PBT 규칙을 blocking constraint로 적용
B) Partial — 순수 함수와 직렬화 round-trip에만 PBT 규칙 적용
C) No — PBT 규칙 건너뛰기 (단순 CRUD, UI 전용 프로젝트에 적합)
X) Other (please describe after [Answer]: tag below)

[Answer]: B
