# Unit Test Execution

## Run Unit Tests

### 1. Execute All Unit Tests
```bash
npm test
```

### 2. Run in Watch Mode (Development)
```bash
npx vitest
```

### 3. Review Test Results
- **Expected**: 11 tests pass, 0 failures
- **Test File**: `tests/QuizManager.test.js`
- **Coverage Areas**:
  - 데이터 로드 (1 test)
  - 리셋 (1 test)
  - 중복 방지 출제 (2 tests)
  - 정답 확인 (3 tests)
  - 결과 조회 (1 test)
  - PBT 속성 테스트 (3 tests)

### 4. Fix Failing Tests
If tests fail:
1. 터미널 출력에서 실패한 테스트 확인
2. `tests/QuizManager.test.js`에서 해당 테스트 케이스 확인
3. `src/utils/QuizManager.js` 로직 수정
4. `npm test`로 재실행
