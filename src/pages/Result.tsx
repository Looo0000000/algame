import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { useGameStore } from '../stores/useGameStore';
import { useOnlineStore } from '../stores/useOnlineStore';
import { PenaltyReveal } from '../components/PenaltyReveal';
import { usePlayerStore } from '../stores/usePlayerStore';
import { useState } from 'react';

export function Result() {
  const navigate = useNavigate();
  const { result, reset, mode } = useGameStore();
  const { roomCode, isHost, resetForNewGame, leaveRoom } = useOnlineStore();
  const players = usePlayerStore((s) => s.players);
  const [showPenalty, setShowPenalty] = useState(true);

  if (!result) {
    navigate('/');
    return null;
  }

  const handleNextGame = async () => {
    if (mode === 'online' && roomCode) {
      if (isHost) {
        await resetForNewGame();
      }
      navigate(`/online/lobby/${roomCode}`);
    } else {
      navigate('/local/select');
    }
  };

  const handleHome = async () => {
    if (mode === 'online') {
      await leaveRoom();
    }
    reset();
    navigate('/');
  };

  if (showPenalty && result.losers.length > 0) {
    return (
      <PenaltyReveal
        players={players}
        loser={result.losers[0]}
        punishment={result.punishment || '원샷! 🍺'}
        onNext={() => setShowPenalty(false)}
      />
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-6 gap-6 overflow-y-auto">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="text-center space-y-4 w-full max-w-sm"
      >
        <p className="text-6xl">🏆</p>
        <h2 className="text-3xl font-extrabold">{result.message}</h2>

        {result.losers.length > 0 && (
          <div className="bg-pink/20 rounded-2xl p-4">
            <p className="text-lg text-white/60 mb-2">벌칙 대상</p>
            {result.losers.map((p) => (
              <p key={p.id} className="text-2xl font-bold">
                {p.emoji} {p.name}
              </p>
            ))}
            <p className="text-xl font-bold text-pink mt-2">
              {result.punishment || '원샷! 🍺'}
            </p>
          </div>
        )}

        {/* Turn-by-turn details (e.g. Bomb Pass) */}
        {result.details && result.details.length > 0 ? (
          <div className="bg-surface rounded-2xl p-4 space-y-2">
            <p className="text-lg font-bold text-white/80 mb-3">턴별 기록</p>
            {result.details.map((d, i) => (
              <div
                key={i}
                className={`flex items-center justify-between rounded-xl px-3 py-2 ${
                  d.success ? 'bg-lime/10' : 'bg-pink/10'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{d.emoji}</span>
                  <span className="font-semibold text-sm">{d.name}</span>
                </div>
                <span className={`font-bold text-sm ${d.success ? 'text-lime' : 'text-pink'}`}>
                  {d.result}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-surface rounded-2xl p-4 space-y-2">
            <p className="text-lg font-bold text-white/80 mb-3">전체 결과</p>
            {result.losers.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-pink/10 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{p.emoji}</span>
                  <span className="font-semibold">{p.name}</span>
                </div>
                <span className="text-pink font-bold text-sm">{result.punishment || '벌칙!'}</span>
              </div>
            ))}
            {result.winners.map((p) => (
              <div key={p.id} className="flex items-center justify-between bg-lime/10 rounded-xl px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{p.emoji}</span>
                  <span className="font-semibold">{p.name}</span>
                </div>
                <span className="text-lime font-bold text-sm">안전!</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      <div className="w-full max-w-sm space-y-3">
        <Button size="lg" fullWidth onClick={handleNextGame}>
          다른 게임 하기 🎮
        </Button>
        <Button size="md" fullWidth variant="secondary" onClick={handleHome}>
          홈으로
        </Button>
      </div>
    </div>
  );
}
