import { create } from 'zustand';
import type { GameResult, GameMode } from '../types/game';

interface GameState {
  currentGameId: string | null;
  mode: GameMode;
  result: GameResult | null;
  round: number;
  totalRounds: number;
  phase: 'home' | 'lobby' | 'select' | 'countdown' | 'playing' | 'result';

  setGame: (gameId: string) => void;
  setMode: (mode: GameMode) => void;
  setResult: (result: GameResult) => void;
  setPhase: (phase: GameState['phase']) => void;
  nextRound: () => void;
  reset: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentGameId: null,
  mode: 'local',
  result: null,
  round: 1,
  totalRounds: 10,
  phase: 'home',

  setGame: (gameId) => set({ currentGameId: gameId }),
  setMode: (mode) => set({ mode }),
  setResult: (result) => set({ result, phase: 'result' }),
  setPhase: (phase) => set({ phase }),
  nextRound: () => set((s) => ({ round: s.round + 1, result: null, phase: 'select' })),
  reset: () => set({
    currentGameId: null,
    result: null,
    round: 1,
    phase: 'home',
  }),
}));
