import Phaser from 'phaser';
import { FONT } from '../config.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  create() {
    const { width, height } = this.scale;
    const manager = this.registry.get('quizManager');

    // Gradient background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0f0c29, 0x0f0c29, 0x302b63, 0x24243e, 1);
    bg.fillRect(0, 0, width, height);

    // Decorative circles
    for (let i = 0; i < 6; i++) {
      const circle = this.add.circle(
        Phaser.Math.Between(100, width - 100),
        Phaser.Math.Between(100, height - 100),
        Phaser.Math.Between(30, 80),
        0xffffff, 0.03
      );
      this.tweens.add({
        targets: circle,
        y: circle.y - 20,
        duration: Phaser.Math.Between(2000, 4000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    }

    // Title with shadow
    this.add.text(width / 2 + 3, 143, '🏥 보험 퀴즈 게임', {
      fontSize: '52px', color: '#000000', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5).setAlpha(0.3);

    const title = this.add.text(width / 2, 140, '🏥 보험 퀴즈 게임', {
      fontSize: '52px', color: '#ffffff', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);

    // Title entrance animation
    title.setAlpha(0).setScale(0.8);
    this.tweens.add({
      targets: title,
      alpha: 1,
      scale: 1,
      duration: 600,
      ease: 'Back.easeOut',
    });

    // Subtitle
    const subtitle = this.add.text(width / 2, 210, '보상 · 계약 · 청구', {
      fontSize: '22px', color: '#a78bfa', fontFamily: FONT,
    }).setOrigin(0.5).setAlpha(0);

    this.tweens.add({
      targets: subtitle,
      alpha: 0.8,
      duration: 800,
      delay: 300,
    });

    // High score card
    const rankings = manager.getRankings();
    if (rankings.length > 0) {
      const cardY = 300;
      this.add.rectangle(width / 2, cardY, 320, 70, 0xffffff, 0.05).setStrokeStyle(1, 0xffd700, 0.3);
      this.add.text(width / 2, cardY, `🏆 최고점수: ${rankings[0].score}점`, {
        fontSize: '26px', color: '#ffd700', fontFamily: FONT,
      }).setOrigin(0.5);
    }

    // Start button with rounded style
    const btnY = height / 2 + 80;
    const btnBg = this.add.rectangle(width / 2, btnY, 280, 64, 0x6c63ff)
      .setInteractive({ useHandCursor: true });
    const btnText = this.add.text(width / 2, btnY, '▶  게임 시작', {
      fontSize: '30px', color: '#ffffff', fontStyle: 'bold', fontFamily: FONT,
    }).setOrigin(0.5);

    btnBg.setData('testid', 'menu-start-button');

    // Button hover effects
    btnBg.on('pointerover', () => {
      this.tweens.add({ targets: btnBg, scaleX: 1.05, scaleY: 1.05, duration: 100 });
      btnBg.setFillStyle(0x7c73ff);
    });
    btnBg.on('pointerout', () => {
      this.tweens.add({ targets: btnBg, scaleX: 1, scaleY: 1, duration: 100 });
      btnBg.setFillStyle(0x6c63ff);
    });
    btnBg.on('pointerdown', () => {
      manager.reset();
      this.cameras.main.fadeOut(300, 0, 0, 0);
      this.time.delayedCall(300, () => this.scene.start('Quiz'));
    });

    // Button entrance animation
    btnBg.setAlpha(0).setScale(0.8);
    btnText.setAlpha(0).setScale(0.8);
    this.tweens.add({
      targets: [btnBg, btnText],
      alpha: 1,
      scale: 1,
      duration: 500,
      delay: 500,
      ease: 'Back.easeOut',
    });

    // Quiz count info
    this.add.text(width / 2, height - 60, `총 ${manager.quizzes.length}문제 중 ${manager.totalQuizzes}문제 출제`, {
      fontSize: '16px', color: '#666666', fontFamily: FONT,
    }).setOrigin(0.5);

    // Fade in
    this.cameras.main.fadeIn(300);
  }
}
