import { create } from 'zustand';
import type { Player } from '../types/player';
import { createPlayer } from '../types/player';

interface PlayerState {
  players: Player[];
  addPlayer: (name: string) => void;
  removePlayer: (id: string) => void;
  clearPlayers: () => void;
  setPlayers: (players: Player[]) => void;
  addQuickPlayers: (count: number) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  players: [],

  addPlayer: (name: string) => {
    const { players } = get();
    const player = createPlayer(name || `플레이어 ${players.length + 1}`, players.length);
    set({ players: [...players, player] });
  },

  removePlayer: (id: string) => {
    set((s) => ({ players: s.players.filter((p) => p.id !== id) }));
  },

  clearPlayers: () => set({ players: [] }),

  setPlayers: (players: Player[]) => set({ players }),

  addQuickPlayers: (count: number) => {
    const { players } = get();
    const newPlayers: Player[] = [];
    for (let i = 0; i < count; i++) {
      newPlayers.push(createPlayer(`플레이어 ${players.length + i + 1}`, players.length + i));
    }
    set({ players: [...players, ...newPlayers] });
  },
}));
