import type { Player } from '../../types/player';
import type { GameResult } from '../../types/game';
import { pickRandom } from '../../utils/random';

export interface SpinDrinkState {
  players: Player[];
  spinning: boolean;
  selectedIndex: number | null;
  rotation: number;
  punishment: string;
}

export type SpinDrinkAction =
  | { type: 'SPIN' }
  | { type: 'STOP'; selectedIndex: number; rotation: number };

const PUNISHMENTS = ['한 모금', '반 잔', '원샷! 🍺', '러브샷 💕', '셀프 칭찬 3번', '옆 사람 칭찬하기'];

export function createInitialState(players: Player[]): SpinDrinkState {
  return {
    players,
    spinning: false,
    selectedIndex: null,
    rotation: 0,
    punishment: '',
  };
}

export function reducer(state: SpinDrinkState, action: SpinDrinkAction): SpinDrinkState {
  switch (action.type) {
    case 'SPIN':
      return { ...state, spinning: true, selectedIndex: null };
    case 'STOP':
      return {
        ...state,
        spinning: false,
        selectedIndex: action.selectedIndex,
        rotation: action.rotation,
        punishment: pickRandom(PUNISHMENTS),
      };
    default:
      return state;
  }
}

export function isGameOver(state: SpinDrinkState): boolean {
  return state.selectedIndex !== null && !state.spinning;
}

export function getResult(state: SpinDrinkState): GameResult {
  const loser = state.players[state.selectedIndex!];
  return {
    losers: [loser],
    winners: state.players.filter((_, i) => i !== state.selectedIndex),
    message: '룰렛이 선택했다!',
    punishment: state.punishment || '원샷! 🍺',
  };
}
