import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { QuizScene } from './scenes/QuizScene.js';
import { ResultScene } from './scenes/ResultScene.js';

export const FONT = '"Gamja Flower", cursive';
export const FONT_BODY = '"Noto Sans KR", sans-serif';

export const config = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game',
  backgroundColor: '#1a1a2e',
  scene: [BootScene, MenuScene, QuizScene, ResultScene],
};
