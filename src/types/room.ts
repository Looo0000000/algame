import type { Player } from './player';

export interface Room {
  code: string;
  hostId: string;
  gameId: string | null;
  status: 'waiting' | 'playing' | 'finished';
  players: Player[];
  createdAt: number;
}
