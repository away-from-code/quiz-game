import { describe, it, expect, beforeEach } from 'vitest';
import fc from 'fast-check';
import { QuizManager } from '../src/utils/QuizManager.js';

const sampleData = {
  quizzes: [
    { id: 1, category: '보상', difficulty: 1, question: 'Q1', type: 'ox', answer: 'O', options: ['O', 'X'] },
    { id: 2, category: '계약', difficulty: 2, question: 'Q2', type: 'multiple', answer: 'B', options: ['A', 'B', 'C', 'D'] },
    { id: 3, category: '청구', difficulty: 3, question: 'Q3', type: 'ox', answer: 'X', options: ['O', 'X'] },
  ],
};

describe('QuizManager', () => {
  let manager;

  beforeEach(() => {
    manager = new QuizManager();
    manager.load(sampleData);
  });

  describe('load', () => {
    it('loads quiz data', () => {
      expect(manager.quizzes).toHaveLength(3);
    });
  });

  describe('reset', () => {
    it('resets score and history', () => {
      manager.checkAnswer(sampleData.quizzes[0], 'O');
      manager.reset();
      expect(manager.score).toBe(0);
      expect(manager.history).toHaveLength(0);
      expect(manager.hasNext).toBe(true);
    });
  });

  describe('next (no-repeat)', () => {
    it('returns all quizzes without repetition', () => {
      const seen = new Set();
      for (let i = 0; i < 3; i++) {
        const quiz = manager.next();
        expect(quiz).not.toBeNull();
        expect(seen.has(quiz.id)).toBe(false);
        seen.add(quiz.id);
      }
      expect(manager.next()).toBeNull();
    });

    it('hasNext is false when all quizzes exhausted', () => {
      manager.next();
      manager.next();
      manager.next();
      expect(manager.hasNext).toBe(false);
    });
  });

  describe('checkAnswer', () => {
    it('returns true for correct answer', () => {
      expect(manager.checkAnswer(sampleData.quizzes[0], 'O')).toBe(true);
      expect(manager.score).toBe(1);
    });

    it('returns false for wrong answer', () => {
      expect(manager.checkAnswer(sampleData.quizzes[0], 'X')).toBe(false);
      expect(manager.score).toBe(0);
    });

    it('records history', () => {
      manager.checkAnswer(sampleData.quizzes[0], 'O');
      expect(manager.history).toHaveLength(1);
      expect(manager.history[0].correct).toBe(true);
    });
  });

  describe('getResults', () => {
    it('returns score, total, and history', () => {
      manager.checkAnswer(sampleData.quizzes[0], 'O');
      manager.checkAnswer(sampleData.quizzes[1], 'A');
      const results = manager.getResults();
      expect(results.score).toBe(1);
      expect(results.total).toBe(2);
      expect(results.history).toHaveLength(2);
    });
  });

  // Property-Based Tests
  describe('PBT: checkAnswer properties', () => {
    it('score never exceeds total answered', () => {
      fc.assert(
        fc.property(
          fc.array(fc.oneof(fc.constant('O'), fc.constant('X')), { minLength: 1, maxLength: 3 }),
          (answers) => {
            const m = new QuizManager();
            m.load(sampleData);
            answers.forEach((ans, i) => {
              if (i < sampleData.quizzes.length) {
                m.checkAnswer(sampleData.quizzes[i], ans);
              }
            });
            return m.score <= m.totalAnswered;
          }
        )
      );
    });

    it('score is non-negative', () => {
      fc.assert(
        fc.property(
          fc.array(fc.string(), { minLength: 0, maxLength: 3 }),
          (answers) => {
            const m = new QuizManager();
            m.load(sampleData);
            answers.forEach((ans, i) => {
              if (i < sampleData.quizzes.length) {
                m.checkAnswer(sampleData.quizzes[i], ans);
              }
            });
            return m.score >= 0;
          }
        )
      );
    });

    it('correct answer always increments score by exactly 1', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: 2 }),
          (idx) => {
            const m = new QuizManager();
            m.load(sampleData);
            const quiz = sampleData.quizzes[idx];
            const before = m.score;
            m.checkAnswer(quiz, quiz.answer);
            return m.score === before + 1;
          }
        )
      );
    });
  });
});
