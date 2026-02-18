import { lazy } from 'react';
import { gameRegistry } from '../../engine/GameRegistry';
import type { MiniGameDefinition } from '../../types/game';
import { createInitialState, reducer, isGameOver, getResult } from './logic';
import type { BombPassState, BombPassAction } from './logic';

const bombPassGame: MiniGameDefinition<BombPassState, BombPassAction> = {
  id: 'bomb-pass',
  name: '폭탄 돌리기',
  description: '폭탄이 터지기 전에 미션 완료 후 넘겨라!',
  icon: '💣',
  category: 'reaction',
  playerCount: { min: 2, max: 20 },
  roundDuration: 15,
  supportedModes: ['local', 'online'],
  createInitialState,
  reducer,
  isGameOver,
  getResult,
  component: lazy(() => import('./BombPass')),
};

gameRegistry.register(bombPassGame);
