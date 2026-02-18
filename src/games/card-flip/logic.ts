import type { Player } from '../../types/player';
import type { GameResult } from '../../types/game';
import { randomInt, shuffle } from '../../utils/random';

export interface CardFlipState {
  cards: { id: number; isBomb: boolean; flipped: boolean; selectedBy: string | null }[];
  currentPlayerIndex: number;
  players: Player[];
  bombRevealed: boolean;
  loserId: string | null;
}

export type CardFlipAction =
  | { type: 'FLIP_CARD'; cardId: number };

export function createInitialState(players: Player[]): CardFlipState {
  const cardCount = players.length;
  const bombIndex = randomInt(0, cardCount - 1);
  const cards = Array.from({ length: cardCount }, (_, id) => ({
    id,
    isBomb: id === bombIndex,
    flipped: false,
    selectedBy: null,
  }));

  return {
    cards: shuffle(cards),
    currentPlayerIndex: 0,
    players,
    bombRevealed: false,
    loserId: null,
  };
}

export function reducer(state: CardFlipState, action: CardFlipAction): CardFlipState {
  switch (action.type) {
    case 'FLIP_CARD': {
      const cards = state.cards.map((card) =>
        card.id === action.cardId
          ? { ...card, flipped: true, selectedBy: state.players[state.currentPlayerIndex].id }
          : card
      );
      const flippedCard = cards.find(c => c.id === action.cardId);
      const isBomb = flippedCard?.isBomb ?? false;

      return {
        ...state,
        cards,
        bombRevealed: isBomb,
        loserId: isBomb ? state.players[state.currentPlayerIndex].id : null,
        currentPlayerIndex: isBomb
          ? state.currentPlayerIndex
          : (state.currentPlayerIndex + 1) % state.players.length,
      };
    }
    default:
      return state;
  }
}

export function isGameOver(state: CardFlipState): boolean {
  return state.bombRevealed;
}

export function getResult(state: CardFlipState): GameResult {
  const loser = state.players.find(p => p.id === state.loserId)!;
  return {
    losers: [loser],
    winners: state.players.filter(p => p.id !== state.loserId),
    message: '폭탄 카드 발견! 💥',
    punishment: '원샷! 🍺',
  };
}
