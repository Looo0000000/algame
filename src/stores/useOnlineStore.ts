import { create } from 'zustand';
import type { Player } from '../types/player';

interface GameAction {
  playerId: string;
  type: string;
  payload: any;
  timestamp: number;
}

interface OnlineState {
  roomCode: string | null;
  players: Player[];
  isHost: boolean;
  myPlayerId: string | null;
  error: string | null;

  createRoom: (nickname: string, emoji: string) => Promise<string>;
  joinRoom: (code: string, nickname: string, emoji: string) => Promise<void>;
  leaveRoom: () => Promise<void>;
  listenPlayers: () => () => void;
  startGame: (gameId: string) => Promise<void>;
  listenGameStart: (callback: (gameId: string) => void) => () => void;
  updateGameState: (state: any) => Promise<void>;
  listenGameState: (callback: (state: any) => void) => () => void;
  sendAction: (action: GameAction) => Promise<void>;
  listenActions: (callback: (action: GameAction) => void) => () => void;
  resetForNewGame: () => Promise<void>;
  setError: (error: string | null) => void;
}

// Stub store — online mode is disabled ("개발중")
export const useOnlineStore = create<OnlineState>((set) => ({
  roomCode: null,
  players: [],
  isHost: false,
  myPlayerId: null,
  error: null,

  createRoom: async () => '',
  joinRoom: async () => {},
  leaveRoom: async () => { set({ roomCode: null, players: [], isHost: false, myPlayerId: null }); },
  listenPlayers: () => () => {},
  startGame: async () => {},
  listenGameStart: () => () => {},
  updateGameState: async () => {},
  listenGameState: () => () => {},
  sendAction: async () => {},
  listenActions: () => () => {},
  resetForNewGame: async () => {},
  setError: (error) => set({ error }),
}));
