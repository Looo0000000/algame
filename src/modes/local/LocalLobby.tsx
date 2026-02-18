import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { usePlayerStore } from '../../stores/usePlayerStore';

export function LocalLobby() {
  const navigate = useNavigate();
  const { players, addPlayer, removePlayer, addQuickPlayers, clearPlayers } = usePlayerStore();
  const [nameInput, setNameInput] = useState('');

  const handleAddPlayer = () => {
    addPlayer(nameInput.trim());
    setNameInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddPlayer();
  };

  const handleStart = () => {
    if (players.length >= 2) {
      navigate('/local/select');
    }
  };

  return (
    <div className="h-full flex flex-col p-6">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-2xl font-bold text-center mb-6"
      >
        플레이어 등록
      </motion.h2>

      {/* Quick add buttons */}
      <div className="flex gap-2 mb-4 justify-center">
        {[2, 3, 4, 5, 6].map((n) => (
          <button
            key={n}
            onClick={() => { clearPlayers(); addQuickPlayers(n); }}
            className="px-3 py-2 rounded-xl bg-surface text-sm font-semibold hover:bg-purple transition-colors"
          >
            {n}명
          </button>
        ))}
      </div>

      {/* Name input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="이름 입력 (선택)"
          maxLength={8}
          className="flex-1 bg-surface rounded-xl px-4 py-3 text-white placeholder-white/40 outline-none focus:ring-2 focus:ring-purple"
        />
        <Button onClick={handleAddPlayer} size="md">
          추가
        </Button>
      </div>

      {/* Player list */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {players.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center justify-between bg-surface rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{player.emoji}</span>
              <span className="font-semibold">{player.name}</span>
            </div>
            <button
              onClick={() => removePlayer(player.id)}
              className="text-white/40 hover:text-pink text-xl"
            >
              ✕
            </button>
          </motion.div>
        ))}
      </div>

      {/* Start button */}
      <Button
        size="lg"
        fullWidth
        onClick={handleStart}
        disabled={players.length < 2}
      >
        {players.length < 2
          ? `${2 - players.length}명 더 필요해요`
          : `${players.length}명으로 게임 시작! 🎉`}
      </Button>
    </div>
  );
}
