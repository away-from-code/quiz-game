import Phaser from 'phaser';
import { FONT, FONT_BODY } from '../config.js';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super('Result');
  }

  create() {
    const manager = this.registry.get('quizManager');
    const { score, total, history } = manager.getResults();
    const { width, height } = this.scale;

    // Gradient background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0f0c29, 0x0f0c29, 0x302b63, 0x24243e, 1);
    bg.fillRect(0, 0, width, height);

    // Score header
    const percent = Math.round((score / total) * 100);
    const scoreColor = percent >= 80 ? '#22c55e' : percent >= 50 ? '#fbbf24' : '#ef4444';

    this.add.text(width / 2, 30, '📋 채점표', {
      fontSize: '30px', color: '#ffffff', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);

    const scoreDisplay = this.add.text(width / 2, 70, `${score} / ${total} (${percent}%)`, {
      fontSize: '24px', color: scoreColor, fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);

    this.tweens.addCounter({
      from: 0, to: score, duration: 600, ease: 'Cubic.easeOut',
      onUpdate: (t) => scoreDisplay.setText(`${Math.round(t.getValue())} / ${total} (${Math.round(t.getValue() / total * 100)}%)`),
      onComplete: () => scoreDisplay.setText(`${score} / ${total} (${percent}%)`),
    });

    // Table header
    const tableY = 108;
    const col = { num: 40, result: 75, category: 115, question: 195, myAnswer: 750, correctAnswer: 950 };

    this.add.rectangle(width / 2, tableY, width - 50, 28, 0xffffff, 0.08);
    this.add.text(col.num, tableY, '#', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);
    this.add.text(col.result, tableY, '결과', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);
    this.add.text(col.category, tableY, '분류', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);
    this.add.text(col.question, tableY, '문제', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);
    this.add.text(col.myAnswer, tableY, '내 답', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);
    this.add.text(col.correctAnswer, tableY, '정답', { fontSize: '14px', color: '#888', fontFamily: FONT }).setOrigin(0, 0.5);

    // Table rows
    const rowH = 36;
    const startY = tableY + 28;
    const maxRows = Math.min(history.length, 12);

    for (let i = 0; i < maxRows; i++) {
      const { quiz, userAnswer, correct } = history[i];
      const y = startY + i * rowH;

      // Alternating row bg
      if (i % 2 === 0) {
        this.add.rectangle(width / 2, y, width - 50, rowH, 0xffffff, 0.03);
      }

      // Number
      this.add.text(col.num, y, `${i + 1}`, { fontSize: '14px', color: '#666', fontFamily: FONT }).setOrigin(0, 0.5);

      // Result icon
      this.add.text(col.result, y, correct ? '✅' : '❌', { fontSize: '15px' }).setOrigin(0, 0.5);

      // Category
      this.add.text(col.category, y, quiz.category, {
        fontSize: '13px', color: '#a78bfa', backgroundColor: '#a78bfa18', padding: { x: 4, y: 2 }, fontFamily: FONT_BODY,
      }).setOrigin(0, 0.5);

      // Question (truncated)
      const qText = quiz.question.length > 30 ? quiz.question.slice(0, 30) + '...' : quiz.question;
      this.add.text(col.question, y, qText, {
        fontSize: '15px', color: correct ? '#cccccc' : '#ff8888', fontFamily: FONT_BODY,
      }).setOrigin(0, 0.5);

      // My answer
      const myAnsColor = correct ? '#22c55e' : '#ef4444';
      const myAnsText = String(userAnswer).length > 12 ? String(userAnswer).slice(0, 12) + '...' : String(userAnswer);
      this.add.text(col.myAnswer, y, myAnsText, {
        fontSize: '14px', color: myAnsColor, fontFamily: FONT_BODY,
      }).setOrigin(0, 0.5);

      // Correct answer (only for wrong answers)
      if (!correct) {
        const correctText = String(quiz.answer).length > 12 ? String(quiz.answer).slice(0, 12) + '...' : String(quiz.answer);
        this.add.text(col.correctAnswer, y, correctText, {
          fontSize: '14px', color: '#22c55e', fontStyle: 'bold', fontFamily: FONT_BODY,
        }).setOrigin(0, 0.5);
      }
    }

    if (history.length > maxRows) {
      this.add.text(width / 2, startY + maxRows * rowH + 10, `... 외 ${history.length - maxRows}문제`, {
        fontSize: '13px', color: '#666', fontFamily: FONT,
      }).setOrigin(0.5);
    }

    // Bottom: Rankings + Retry
    const bottomY = height - 90;
    this.add.rectangle(width / 2, bottomY - 20, 600, 1, 0xffffff, 0.1);

    const rankings = manager.getRankings();
    if (rankings.length > 0) {
      const medals = ['🥇', '🥈', '🥉'];
      const rankText = rankings.slice(0, 3).map((r, i) => `${medals[i]} ${r.score}/${r.total}`).join('    ');
      this.add.text(width / 2, bottomY + 5, rankText, {
        fontSize: '20px', color: '#ffd700', fontFamily: FONT,
      }).setOrigin(0.5);
    }

    // Retry button
    const btnY = height - 38;
    const btnBg = this.add.rectangle(width / 2, btnY, 220, 48, 0x6c63ff)
      .setInteractive({ useHandCursor: true });
    this.add.text(width / 2, btnY, '🔄 다시하기', {
      fontSize: '24px', color: '#ffffff', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);
    btnBg.setData('testid', 'result-retry-button');

    btnBg.on('pointerover', () => { btnBg.setFillStyle(0x7c73ff); });
    btnBg.on('pointerout', () => { btnBg.setFillStyle(0x6c63ff); });
    btnBg.on('pointerdown', () => {
      this.cameras.main.fadeOut(300);
      this.time.delayedCall(300, () => this.scene.start('Menu'));
    });

    this.cameras.main.fadeIn(400);
  }
}
