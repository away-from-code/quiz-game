const STORAGE_KEY = 'quiz-game-rankings';
const QUIZ_PER_SESSION = 10;

export class QuizManager {
  constructor() {
    this.quizzes = [];
    this.sessionQuizzes = [];
    this.remaining = [];
    this.history = [];
    this.score = 0;
  }

  load(data) {
    this.quizzes = data.quizzes || [];
    this.reset();
  }

  reset() {
    // Pick QUIZ_PER_SESSION random quizzes from the pool
    const indices = this.quizzes.map((_, i) => i);
    const shuffled = indices.sort(() => Math.random() - 0.5);
    this.sessionQuizzes = shuffled.slice(0, Math.min(QUIZ_PER_SESSION, this.quizzes.length));
    this.remaining = [...this.sessionQuizzes];
    this.history = [];
    this.score = 0;
  }

  get totalQuizzes() {
    return this.sessionQuizzes.length;
  }

  get totalAnswered() {
    return this.history.length;
  }

  get hasNext() {
    return this.remaining.length > 0;
  }

  next() {
    if (!this.hasNext) return null;
    const idx = Math.floor(Math.random() * this.remaining.length);
    const quizIndex = this.remaining.splice(idx, 1)[0];
    return this.quizzes[quizIndex];
  }

  checkAnswer(quiz, userAnswer) {
    const correct = String(quiz.answer) === String(userAnswer);
    this.history.push({ quiz, userAnswer, correct });
    if (correct) this.score += 1;
    return correct;
  }

  getResults() {
    return { score: this.score, total: this.history.length, history: this.history };
  }

  // localStorage rankings
  getRankings() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  saveScore(name = 'Player') {
    const rankings = this.getRankings();
    rankings.push({ name, score: this.score, total: this.history.length, date: Date.now() });
    rankings.sort((a, b) => b.score - a.score);
    const top10 = rankings.slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top10));
    return top10;
  }
}
