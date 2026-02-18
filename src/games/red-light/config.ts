import { lazy } from 'react';
import { gameRegistry } from '../../engine/GameRegistry';
import type { MiniGameDefinition } from '../../types/game';
import { createInitialState, reducer, isGameOver, getResult } from './logic';
import type { RedLightState, RedLightAction } from './logic';

const redLightGame: MiniGameDefinition<RedLightState, RedLightAction> = {
  id: 'red-light',
  name: '신호등',
  description: '초록불에 가장 빨리 탭! 부정출발 주의!',
  icon: '🚦',
  category: 'reaction',
  playerCount: { min: 2, max: 10 },
  roundDuration: 10,
  supportedModes: ['local', 'online'],
  createInitialState,
  reducer,
  isGameOver,
  getResult,
  component: lazy(() => import('./RedLight')),
};

gameRegistry.register(redLightGame);
