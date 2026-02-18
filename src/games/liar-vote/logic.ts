import type { Player } from '../../types/player';
import type { GameResult } from '../../types/game';
import { randomInt, pickRandom } from '../../utils/random';
import { WORD_PAIRS, getWordPairsByCategory, type WordPair, type Category } from './words';

export type LiarPhase = 'settings' | 'role-check' | 'discussion' | 'voting' | 'result';

export interface LiarVoteSettings {
  discussionTime: number;
  category: Category | '전체';
}

export interface LiarVoteState {
  players: Player[];
  liarIndex: number;
  wordPair: WordPair;
  phase: LiarPhase;
  currentCheckIndex: number; // for role-check phase
  votes: Record<string, string>; // voterId -> suspectId
  discussionTimeLeft: number;
  liarGuessedWord: boolean;
  settings: LiarVoteSettings;
}

export type LiarVoteAction =
  | { type: 'CONFIRM_SETTINGS'; settings: LiarVoteSettings }
  | { type: 'CHECKED_ROLE' }
  | { type: 'START_DISCUSSION' }
  | { type: 'END_DISCUSSION' }
  | { type: 'VOTE'; voterId: string; suspectId: string }
  | { type: 'LIAR_GUESS'; correct: boolean };

export function createInitialState(players: Player[]): LiarVoteState {
  return {
    players,
    liarIndex: randomInt(0, players.length - 1),
    wordPair: pickRandom(WORD_PAIRS),
    phase: 'settings',
    currentCheckIndex: 0,
    votes: {},
    discussionTimeLeft: 60,
    liarGuessedWord: false,
    settings: { discussionTime: 60, category: '전체' },
  };
}

export function reducer(state: LiarVoteState, action: LiarVoteAction): LiarVoteState {
  switch (action.type) {
    case 'CONFIRM_SETTINGS': {
      const { settings } = action;
      const wordPool = getWordPairsByCategory(settings.category);
      const wordPair = wordPool.length > 0 ? pickRandom(wordPool) : pickRandom(WORD_PAIRS);
      return {
        ...state,
        settings,
        discussionTimeLeft: settings.discussionTime,
        wordPair,
        phase: 'role-check',
      };
    }
    case 'CHECKED_ROLE': {
      const nextIndex = state.currentCheckIndex + 1;
      if (nextIndex >= state.players.length) {
        return { ...state, currentCheckIndex: nextIndex, phase: 'discussion' };
      }
      return { ...state, currentCheckIndex: nextIndex };
    }
    case 'START_DISCUSSION':
      return { ...state, phase: 'discussion' };
    case 'END_DISCUSSION':
      return { ...state, phase: 'voting' };
    case 'VOTE': {
      const votes = { ...state.votes, [action.voterId]: action.suspectId };
      const allVoted = Object.keys(votes).length >= state.players.length;
      return {
        ...state,
        votes,
        phase: allVoted ? 'result' : 'voting',
      };
    }
    case 'LIAR_GUESS':
      return { ...state, liarGuessedWord: action.correct };
    default:
      return state;
  }
}

export function isGameOver(state: LiarVoteState): boolean {
  return state.phase === 'result';
}

export function getResult(state: LiarVoteState): GameResult {
  const liar = state.players[state.liarIndex];

  // Count votes for each player
  const voteCounts: Record<string, number> = {};
  Object.values(state.votes).forEach((suspectId) => {
    voteCounts[suspectId] = (voteCounts[suspectId] || 0) + 1;
  });

  // Find most voted player
  let maxVotes = 0;
  let mostVotedId = '';
  for (const [id, count] of Object.entries(voteCounts)) {
    if (count > maxVotes) {
      maxVotes = count;
      mostVotedId = id;
    }
  }

  const liarCaught = mostVotedId === liar.id;

  if (liarCaught) {
    return {
      losers: [liar],
      winners: state.players.filter(p => p.id !== liar.id),
      message: '라이어 적발! 🕵️',
      punishment: '2잔 마셔! 🍺🍺',
    };
  } else {
    return {
      losers: state.players.filter(p => p.id !== liar.id),
      winners: [liar],
      message: '라이어 승리! 🎭',
      punishment: '전원 1잔씩! 🍺',
    };
  }
}
