import { lazy } from 'react';
import { gameRegistry } from '../../engine/GameRegistry';
import type { MiniGameDefinition } from '../../types/game';
import { createInitialState, reducer, isGameOver, getResult } from './logic';
import type { LiarVoteState, LiarVoteAction } from './logic';

const liarVoteGame: MiniGameDefinition<LiarVoteState, LiarVoteAction> = {
  id: 'liar-vote',
  name: '라이어 투표',
  description: '라이어는 누구? 투표로 찾아내라!',
  icon: '🎭',
  category: 'quiz',
  playerCount: { min: 3, max: 10 },
  roundDuration: 30,
  supportedModes: ['local'],
  createInitialState,
  reducer,
  isGameOver,
  getResult,
  component: lazy(() => import('./LiarVote')),
};

gameRegistry.register(liarVoteGame);
