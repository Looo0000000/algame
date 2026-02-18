import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gameRegistry } from '../engine/GameRegistry';
import { useGameStore } from '../stores/useGameStore';
import { useOnlineStore } from '../stores/useOnlineStore';
import '../games';

const categoryLabels: Record<string, string> = {
  reaction: '⚡ 반응속도',
  luck: '🎲 복불복',
  quiz: '🧠 퀴즈',
};

export function GameSelect() {
  const navigate = useNavigate();
  const { setGame, mode } = useGameStore();
  const startGame = useOnlineStore((s) => s.startGame);

  // Filter games by current mode
  const allGames = gameRegistry.getAll();
  const games = mode === 'online'
    ? allGames.filter((g) => g.supportedModes.includes('online'))
    : allGames;

  const handleSelect = async (gameId: string) => {
    setGame(gameId);
    if (mode === 'online') {
      await startGame(gameId);
    }
    navigate(`/local/play/${gameId}`);
  };

  const handleRandom = () => {
    const candidates = games;
    if (candidates.length === 0) return;
    const game = candidates[Math.floor(Math.random() * candidates.length)];
    handleSelect(game.id);
  };

  return (
    <div className="h-full flex flex-col p-6">
      <h2 className="text-2xl font-bold text-center mb-6">게임 선택</h2>

      {/* Random button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleRandom}
        className="w-full bg-gradient-to-r from-purple to-cyan rounded-2xl p-4 mb-4 text-center"
      >
        <span className="text-2xl mr-2">🎲</span>
        <span className="text-lg font-bold">랜덤 게임</span>
      </motion.button>

      {/* Game grid */}
      <div className="flex-1 overflow-y-auto grid grid-cols-2 gap-3">
        {games.map((game, i) => (
          <motion.button
            key={game.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(game.id)}
            className="bg-surface rounded-2xl p-4 text-center space-y-2 active:bg-purple/30 transition-colors"
          >
            <div className="text-4xl">{game.icon}</div>
            <div className="font-bold">{game.name}</div>
            <div className="text-xs text-white/50">
              {categoryLabels[game.category] || game.category}
            </div>
            <div className="text-xs text-white/40">{game.roundDuration}초</div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
