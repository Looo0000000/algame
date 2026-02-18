import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import type { Player } from '../types/player';
import { useEffect } from 'react';
import { VIBRATION } from '../utils/feedback';

interface TurnTransitionProps {
  nextPlayer: Player;
  onReady: () => void;
}

export function TurnTransition({ nextPlayer, onReady }: TurnTransitionProps) {
  useEffect(() => {
    VIBRATION.turnChange();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy p-8 gap-8"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-7xl"
      >
        📱
      </motion.div>

      <div className="text-center space-y-2">
        <p className="text-xl text-white/60">폰을 넘기세요!</p>
        <p className="text-3xl font-bold">
          <span className="text-5xl mr-2">{nextPlayer.emoji}</span>
          <span className="text-cyan">{nextPlayer.name}</span>
        </p>
        <p className="text-lg text-white/60">차례입니다</p>
      </div>

      <Button size="lg" fullWidth onClick={onReady}>
        준비 완료! 🎮
      </Button>
    </motion.div>
  );
}
