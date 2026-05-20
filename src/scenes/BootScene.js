import Phaser from 'phaser';
import { QuizManager } from '../utils/QuizManager.js';
import { FONT } from '../config.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload() {
    const text = this.add.text(640, 360, '로딩 중...', {
      fontSize: '32px', color: '#ffffff', fontFamily: FONT,
    }).setOrigin(0.5);

    this.load.on('complete', () => text.destroy());
  }

  async create() {
    const res = await fetch('/data/quizzes.json');
    const data = await res.json();

    const manager = new QuizManager();
    manager.load(data);

    this.registry.set('quizManager', manager);
    this.scene.start('Menu');
  }
}
