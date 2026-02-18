import type { Player } from '../../types/player';
import type { GameResult } from '../../types/game';
import { randomInt } from '../../utils/random';

export interface RedLightState {
  phase: 'waiting' | 'red' | 'green' | 'done';
  currentPlayerIndex: number;
  greenTime: number; // timestamp when green appeared
  delayMs: number; // random delay before green
  results: { playerId: string; reactionMs: number; falseStart: boolean }[];
  players: Player[];
  startTimestamp: number;
}

export type RedLightAction =
  | { type: 'START_ROUND'; timestamp: number }
  | { type: 'GO_GREEN'; timestamp: number }
  | { type: 'TAP'; timestamp: number }
  | { type: 'NEXT_PLAYER' };

export function createInitialState(players: Player[]): RedLightState {
  return {
    phase: 'waiting',
    currentPlayerIndex: 0,
    greenTime: 0,
    delayMs: randomInt(1500, 4000),
    results: [],
    players,
    startTimestamp: 0,
  };
}

export function reducer(state: RedLightState, action: RedLightAction): RedLightState {
  switch (action.type) {
    case 'START_ROUND':
      return {
        ...state,
        phase: 'red',
        startTimestamp: action.timestamp,
        delayMs: randomInt(1500, 4000),
      };
    case 'GO_GREEN':
      return {
        ...state,
        phase: 'green',
        greenTime: action.timestamp,
      };
    case 'TAP': {
      if (state.phase === 'red') {
        // False start!
        const result = {
          playerId: state.players[state.currentPlayerIndex].id,
          reactionMs: 9999,
          falseStart: true,
        };
        return {
          ...state,
          phase: 'done',
          results: [...state.results, result],
        };
      }
      if (state.phase === 'green') {
        const reactionMs = action.timestamp - state.greenTime;
        const result = {
          playerId: state.players[state.currentPlayerIndex].id,
          reactionMs,
          falseStart: false,
        };
        return {
          ...state,
          phase: 'done',
          results: [...state.results, result],
        };
      }
      return state;
    }
    case 'NEXT_PLAYER': {
      const nextIndex = state.currentPlayerIndex + 1;
      if (nextIndex >= state.players.length) {
        return { ...state, currentPlayerIndex: nextIndex };
      }
      return {
        ...state,
        currentPlayerIndex: nextIndex,
        phase: 'waiting',
        greenTime: 0,
        delayMs: randomInt(1500, 4000),
        startTimestamp: 0,
      };
    }
    default:
      return state;
  }
}

export function isGameOver(state: RedLightState): boolean {
  return state.results.length >= state.players.length;
}

export function getResult(state: RedLightState): GameResult {
  const sorted = [...state.results].sort((a, b) => {
    if (a.falseStart && !b.falseStart) return 1;
    if (!a.falseStart && b.falseStart) return -1;
    return b.reactionMs - a.reactionMs;
  });

  const loserId = sorted[0]?.playerId;
  const loser = state.players.find(p => p.id === loserId)!;
  const falseStarters = state.results.filter(r => r.falseStart);
  const hasFalseStart = falseStarters.some(r => r.playerId === loserId);

  return {
    losers: [loser],
    winners: state.players.filter(p => p.id !== loserId),
    message: hasFalseStart ? '부정출발! 🚫' : '꼴찌는 마셔라! 🐢',
    punishment: hasFalseStart ? '2잔 마셔! 🍺🍺' : '원샷! 🍺',
  };
}
