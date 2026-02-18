import { lazy } from 'react';
import { gameRegistry } from '../../engine/GameRegistry';
import type { MiniGameDefinition } from '../../types/game';
import { createInitialState, reducer, isGameOver, getResult } from './logic';
import type { CardFlipState, CardFlipAction } from './logic';

const cardFlipGame: MiniGameDefinition<CardFlipState, CardFlipAction> = {
  id: 'card-flip',
  name: '카드 뒤집기',
  description: '인원수만큼 카드, 1장이 폭탄! 운을 시험하라!',
  icon: '🃏',
  category: 'luck',
  playerCount: { min: 2, max: 8 },
  roundDuration: 30,
  supportedModes: ['local', 'online'],
  createInitialState,
  reducer,
  isGameOver,
  getResult,
  component: lazy(() => import('./CardFlip')),
};

gameRegistry.register(cardFlipGame);
