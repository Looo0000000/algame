import type { Player } from '../../types/player';
import type { GameResult, TurnRecord } from '../../types/game';
import { randomInt } from '../../utils/random';

export interface BombPassState {
  currentPlayerIndex: number;
  bombTimeMs: number;
  elapsedMs: number;
  tapTarget: number;
  tapCount: number;
  exploded: boolean;
  players: Player[];
  missionText: string;
  turnHistory: TurnRecord[];
}

export type BombPassAction =
  | { type: 'TAP' }
  | { type: 'TICK'; elapsed: number }
  | { type: 'PASS' };

const MISSIONS = [
  { text: '빠르게 탭!', taps: 10 },
  { text: '미친듯이 탭!', taps: 15 },
  { text: '연타 연타!', taps: 12 },
  { text: '폭풍 탭!', taps: 18 },
  { text: '터치 폭발!', taps: 14 },
  { text: '손가락 파이어!', taps: 16 },
];

export function createInitialState(players: Player[]): BombPassState {
  const mission = MISSIONS[randomInt(0, MISSIONS.length - 1)];
  return {
    currentPlayerIndex: 0,
    bombTimeMs: randomInt(2000, 3500),
    elapsedMs: 0,
    tapTarget: mission.taps,
    tapCount: 0,
    exploded: false,
    players,
    missionText: `${mission.text} (${mission.taps}회)`,
    turnHistory: [],
  };
}

export function reducer(state: BombPassState, action: BombPassAction): BombPassState {
  switch (action.type) {
    case 'TAP':
      return { ...state, tapCount: state.tapCount + 1 };
    case 'TICK': {
      const exploded = action.elapsed >= state.bombTimeMs;
      return { ...state, elapsedMs: action.elapsed, exploded };
    }
    case 'PASS': {
      const currentPlayer = state.players[state.currentPlayerIndex];
      const record: TurnRecord = {
        emoji: currentPlayer.emoji,
        name: currentPlayer.name,
        result: `${state.missionText} 통과!`,
        success: true,
      };

      const nextIndex = (state.currentPlayerIndex + 1) % state.players.length;
      const mission = MISSIONS[randomInt(0, MISSIONS.length - 1)];
      return {
        ...state,
        currentPlayerIndex: nextIndex,
        tapCount: 0,
        tapTarget: mission.taps,
        bombTimeMs: randomInt(2000, 3500),
        elapsedMs: 0,
        missionText: `${mission.text} (${mission.taps}회)`,
        turnHistory: [...state.turnHistory, record],
      };
    }
    default:
      return state;
  }
}

export function isGameOver(state: BombPassState): boolean {
  return state.exploded;
}

export function getResult(state: BombPassState): GameResult {
  const loser = state.players[state.currentPlayerIndex];
  const failRecord: TurnRecord = {
    emoji: loser.emoji,
    name: loser.name,
    result: `${state.missionText} 실패!`,
    success: false,
  };

  return {
    losers: [loser],
    winners: state.players.filter((_, i) => i !== state.currentPlayerIndex),
    message: '폭탄이 터졌다! 💥',
    punishment: '원샷! 🍺',
    details: [...state.turnHistory, failRecord],
  };
}
