import type { Player } from './player';

export type GameCategory = 'reaction' | 'luck' | 'quiz';
export type GameMode = 'local' | 'online';

export interface TurnRecord {
  emoji: string;
  name: string;
  result: string;
  success: boolean;
}

export interface GameResult {
  losers: Player[];
  winners: Player[];
  message: string;
  punishment?: string;
  details?: TurnRecord[];
}

export interface GameComponentProps<TState = any, TAction = any> {
  state: TState;
  dispatch: (action: TAction) => void;
  players: Player[];
  currentPlayerIndex: number;
  timeRemaining: number;
  mode: GameMode;
  myPlayerId?: string | null;
  onGameEnd: (result: GameResult) => void;
}

export interface MiniGameDefinition<TState = any, TAction = any> {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: GameCategory;
  playerCount: { min: number; max: number };
  roundDuration: number;
  supportedModes: GameMode[];
  createInitialState: (players: Player[]) => TState;
  reducer: (state: TState, action: TAction) => TState;
  isGameOver: (state: TState) => boolean;
  getResult: (state: TState) => GameResult;
  component: React.LazyExoticComponent<React.ComponentType<GameComponentProps<TState, TAction>>>;
}
