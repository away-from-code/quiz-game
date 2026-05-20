import Phaser from 'phaser';
import { FONT, FONT_BODY } from '../config.js';

export class QuizScene extends Phaser.Scene {
  constructor() {
    super('Quiz');
  }

  create() {
    const { width, height } = this.scale;
    this.manager = this.registry.get('quizManager');
    this.elements = [];

    // Gradient background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0f0c29, 0x0f0c29, 0x302b63, 0x24243e, 1);
    bg.fillRect(0, 0, width, height);

    // Progress bar background (persistent)
    this.progressBg = this.add.rectangle(width / 2, 20, width - 80, 8, 0xffffff, 0.1);
    this.progressFill = this.add.rectangle(40, 20, 0, 8, 0x6c63ff).setOrigin(0, 0.5);

    this.cameras.main.fadeIn(300);
    this.showNextQuiz();
  }

  clearElements() {
    this.elements.forEach(el => el.destroy());
    this.elements = [];
  }

  updateProgress() {
    const { width } = this.scale;
    const progress = this.manager.totalAnswered / this.manager.totalQuizzes;
    const targetWidth = (width - 80) * progress;
    this.tweens.add({
      targets: this.progressFill,
      displayWidth: targetWidth,
      duration: 300,
      ease: 'Cubic.easeOut',
    });
  }

  showNextQuiz() {
    this.clearElements();
    this.updateProgress();
    const quiz = this.manager.next();

    if (!quiz) {
      this.manager.saveScore();
      this.cameras.main.fadeOut(300);
      this.time.delayedCall(300, () => this.scene.start('Result'));
      return;
    }

    this.currentQuiz = quiz;
    const { width, height } = this.scale;

    // Score display
    const scoreText = this.add.text(width - 50, 50, `${this.manager.score}`, {
      fontSize: '32px', color: '#ffd700', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(1, 0);
    this.elements.push(scoreText);

    const scoreLabel = this.add.text(width - 50, 85, 'SCORE', {
      fontSize: '12px', color: '#888888', fontFamily: FONT,
    }).setOrigin(1, 0);
    this.elements.push(scoreLabel);

    // Question count
    const countText = this.add.text(50, 55, `${this.manager.totalAnswered + 1} / ${this.manager.totalQuizzes}`, {
      fontSize: '18px', color: '#888888', fontFamily: FONT,
    });
    this.elements.push(countText);

    // Category + Difficulty badge
    const stars = '★'.repeat(quiz.difficulty) + '☆'.repeat(3 - quiz.difficulty);
    const badge = this.add.text(width / 2, 70, `${quiz.category}  ${stars}`, {
      fontSize: '16px', color: '#a78bfa', backgroundColor: '#ffffff10', fontFamily: FONT,
      padding: { x: 16, y: 6 },
    }).setOrigin(0.5);
    this.elements.push(badge);

    // Question card
    const cardW = 900;
    const cardH = 120;
    const cardY = 170;
    const card = this.add.rectangle(width / 2, cardY, cardW, cardH, 0xffffff, 0.05)
      .setStrokeStyle(1, 0xffffff, 0.1);
    this.elements.push(card);

    const question = this.add.text(width / 2, cardY, quiz.question, {
      fontSize: '26px', color: '#ffffff', fontFamily: FONT_BODY, wordWrap: { width: cardW - 60 }, align: 'center',
      lineSpacing: 8,
    }).setOrigin(0.5);
    this.elements.push(question);

    // Entrance animation for card
    card.setAlpha(0).setScale(0.95);
    question.setAlpha(0);
    this.tweens.add({
      targets: [card, question],
      alpha: 1,
      scale: 1,
      duration: 300,
      ease: 'Cubic.easeOut',
    });

    // Options
    if (quiz.type === 'ox') {
      this.createOXButtons(quiz);
    } else {
      this.createMultipleButtons(quiz);
    }
  }

  createOXButtons(quiz) {
    const { width, height } = this.scale;
    const y = height / 2 + 100;
    const gap = 180;

    // O button
    const oBg = this.add.circle(width / 2 - gap, y, 70, 0x22c55e, 0.15)
      .setStrokeStyle(3, 0x22c55e, 0.8)
      .setInteractive({ useHandCursor: true });
    const oText = this.add.text(width / 2 - gap, y, 'O', {
      fontSize: '64px', color: '#22c55e', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);
    oBg.setData('testid', 'quiz-option-O');

    // X button
    const xBg = this.add.circle(width / 2 + gap, y, 70, 0xef4444, 0.15)
      .setStrokeStyle(3, 0xef4444, 0.8)
      .setInteractive({ useHandCursor: true });
    const xText = this.add.text(width / 2 + gap, y, 'X', {
      fontSize: '64px', color: '#ef4444', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);
    xBg.setData('testid', 'quiz-option-X');

    // Hover effects
    oBg.on('pointerover', () => { oBg.setFillStyle(0x22c55e, 0.3); });
    oBg.on('pointerout', () => { oBg.setFillStyle(0x22c55e, 0.15); });
    xBg.on('pointerover', () => { xBg.setFillStyle(0xef4444, 0.3); });
    xBg.on('pointerout', () => { xBg.setFillStyle(0xef4444, 0.15); });

    oBg.on('pointerdown', () => this.submitAnswer(quiz, 'O'));
    xBg.on('pointerdown', () => this.submitAnswer(quiz, 'X'));

    // Entrance animation
    [oBg, oText, xBg, xText].forEach((el, i) => {
      el.setAlpha(0).setScale(0.5);
      this.tweens.add({
        targets: el,
        alpha: 1,
        scale: 1,
        duration: 300,
        delay: 200 + i * 50,
        ease: 'Back.easeOut',
      });
    });

    this.elements.push(oBg, oText, xBg, xText);
  }

  createMultipleButtons(quiz) {
    const { width } = this.scale;
    const startY = 300;
    const btnW = 700;
    const btnH = 56;
    const gap = 72;

    quiz.options.forEach((option, i) => {
      const y = startY + i * gap;
      const btnBg = this.add.rectangle(width / 2, y, btnW, btnH, 0xffffff, 0.05)
        .setStrokeStyle(1, 0xffffff, 0.15)
        .setInteractive({ useHandCursor: true });
      const btnText = this.add.text(width / 2, y, option, {
        fontSize: '22px', color: '#e2e8f0', fontFamily: FONT_BODY,
      }).setOrigin(0.5);

      btnBg.setData('testid', `quiz-option-${i}`);

      btnBg.on('pointerover', () => {
        btnBg.setFillStyle(0x6c63ff, 0.3);
        btnBg.setStrokeStyle(1, 0x6c63ff, 0.6);
        btnText.setColor('#ffffff');
      });
      btnBg.on('pointerout', () => {
        btnBg.setFillStyle(0xffffff, 0.05);
        btnBg.setStrokeStyle(1, 0xffffff, 0.15);
        btnText.setColor('#e2e8f0');
      });
      btnBg.on('pointerdown', () => this.submitAnswer(quiz, option));

      // Staggered entrance
      btnBg.setAlpha(0).setX(width / 2 + 30);
      btnText.setAlpha(0).setX(width / 2 + 30);
      this.tweens.add({
        targets: [btnBg, btnText],
        alpha: 1,
        x: width / 2,
        duration: 300,
        delay: 200 + i * 80,
        ease: 'Cubic.easeOut',
      });

      this.elements.push(btnBg, btnText);
    });
  }

  submitAnswer(quiz, answer) {
    const correct = this.manager.checkAnswer(quiz, answer);
    this.showFeedback(correct);
  }

  showFeedback(correct) {
    const { width, height } = this.scale;

    // Disable all interactions
    this.elements.forEach(el => {
      if (el.disableInteractive) el.disableInteractive();
    });

    // Dark overlay for emphasis
    const darkOverlay = this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.6);
    this.elements.push(darkOverlay);

    // Confetti explosion on correct answer
    if (correct) {
      this.spawnConfetti(width / 2, height / 2);
    }

    // Flash overlay
    const overlay = this.add.rectangle(width / 2, height / 2, width, height,
      correct ? 0x22c55e : 0xef4444, 0.12);
    this.elements.push(overlay);
    this.tweens.add({ targets: overlay, alpha: 0, duration: 600 });

    // Feedback text
    const text = correct ? '✓ 정답!' : '✗ 오답';
    const color = correct ? '#22c55e' : '#ef4444';
    const feedback = this.add.text(width / 2, height / 2 + 50, text, {
      fontSize: '48px', color, fontStyle: 'bold', fontFamily: FONT_BODY,
    }).setOrigin(0.5).setAlpha(0).setScale(0.5);
    this.elements.push(feedback);

    this.tweens.add({
      targets: feedback,
      alpha: 1,
      scale: 1,
      duration: 250,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.time.delayedCall(600, () => this.showNextQuiz());
      },
    });
  }

  spawnConfetti(x, y) {
    const colors = [0xffd700, 0xff6b6b, 0x6c63ff, 0x22c55e, 0xff9f43, 0x00cec9];
    const count = 40;

    for (let i = 0; i < count; i++) {
      const color = Phaser.Utils.Array.GetRandom(colors);
      const size = Phaser.Math.Between(4, 10);
      const particle = this.add.rectangle(x, y, size, size * Phaser.Math.FloatBetween(1, 2.5), color);
      particle.setAngle(Phaser.Math.Between(0, 360));
      this.elements.push(particle);

      const angle = Phaser.Math.FloatBetween(-Math.PI, Math.PI);
      const speed = Phaser.Math.Between(200, 500);
      const targetX = x + Math.cos(angle) * speed;
      const targetY = y + Math.sin(angle) * speed;

      this.tweens.add({
        targets: particle,
        x: targetX,
        y: targetY + Phaser.Math.Between(100, 250),
        angle: Phaser.Math.Between(-360, 360),
        alpha: 0,
        scale: Phaser.Math.FloatBetween(0.2, 0.6),
        duration: Phaser.Math.Between(700, 1200),
        ease: 'Cubic.easeOut',
      });
    }
  }
}
