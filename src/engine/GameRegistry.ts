import type { MiniGameDefinition } from '../types/game';

class GameRegistry {
  private games = new Map<string, MiniGameDefinition>();

  register(game: MiniGameDefinition): void {
    this.games.set(game.id, game);
  }

  get(id: string): MiniGameDefinition | undefined {
    return this.games.get(id);
  }

  getAll(): MiniGameDefinition[] {
    return Array.from(this.games.values());
  }

  getByCategory(category: string): MiniGameDefinition[] {
    return this.getAll().filter(g => g.category === category);
  }

  getByMode(mode: 'local' | 'online'): MiniGameDefinition[] {
    return this.getAll().filter(g => g.supportedModes.includes(mode));
  }

  getRandom(): MiniGameDefinition | undefined {
    const all = this.getAll();
    return all[Math.floor(Math.random() * all.length)];
  }
}

export const gameRegistry = new GameRegistry();
