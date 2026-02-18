import { lazy } from 'react';
import { gameRegistry } from '../../engine/GameRegistry';
import type { MiniGameDefinition } from '../../types/game';
import { createInitialState, reducer, isGameOver, getResult } from './logic';
import type { SpinDrinkState, SpinDrinkAction } from './logic';

const spinDrinkGame: MiniGameDefinition<SpinDrinkState, SpinDrinkAction> = {
  id: 'spin-drink',
  name: '룰렛 지목',
  description: '룰렛이 가리키는 사람이 벌칙!',
  icon: '🎰',
  category: 'luck',
  playerCount: { min: 2, max: 20 },
  roundDuration: 15,
  supportedModes: ['local', 'online'],
  createInitialState,
  reducer,
  isGameOver,
  getResult,
  component: lazy(() => import('./SpinDrink')),
};

gameRegistry.register(spinDrinkGame);
