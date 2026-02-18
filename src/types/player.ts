export interface Player {
  id: string;
  name: string;
  emoji: string;
  score: number;
  isHost: boolean;
}

export const PLAYER_EMOJIS = ['😎', '🤪', '🥳', '😈', '👻', '🦊', '🐯', '🦁', '🐸', '🐙', '🎃', '🤖'];

export const PLAYER_COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4',
  '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F',
  '#BB8FCE', '#85C1E9', '#F1948A', '#82E0AA',
];

export function createPlayer(name: string, index: number): Player {
  return {
    id: crypto.randomUUID(),
    name,
    emoji: PLAYER_EMOJIS[index % PLAYER_EMOJIS.length],
    score: 0,
    isHost: index === 0,
  };
}
