import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VIBRATION } from '../utils/feedback';
import { Button } from './ui/Button';
import type { Player } from '../types/player';

interface PenaltyRevealProps {
  players: Player[];
  loser: Player;
  punishment: string;
  onNext: () => void;
}

const PUNISHMENTS = ['한 모금', '반 잔', '원샷!', '러브샷 💕', '셀프 칭찬 3번'];

export function PenaltyReveal({ players, loser, punishment, onNext }: PenaltyRevealProps) {
  const [phase, setPhase] = useState<'spinning' | 'reveal'>('spinning');
  const [displayIndex, setDisplayIndex] = useState(0);

  useEffect(() => {
    if (phase === 'spinning') {
      let speed = 80;
      let count = 0;
      const maxCount = 20;

      const spin = () => {
        setDisplayIndex(i => (i + 1) % players.length);
        count++;
        if (count >= maxCount) {
          setPhase('reveal');
          VIBRATION.bomb();
          return;
        }
        speed += 15;
        setTimeout(spin, speed);
      };
      spin();
    }
  }, [phase, players.length]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy p-8">
      <AnimatePresence mode="wait">
        {phase === 'spinning' ? (
          <motion.div
            key="spinning"
            className="text-center"
          >
            <p className="text-lg text-white/60 mb-4">벌칙 대상은...</p>
            <motion.div
              key={displayIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.05 }}
              className="text-4xl font-bold"
            >
              <span className="text-5xl mr-2">{players[displayIndex]?.emoji}</span>
              {players[displayIndex]?.name}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 10 }}
            className="text-center space-y-6"
          >
            <motion.div
              animate={{ rotate: [0, -5, 5, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
              className="text-7xl"
            >
              {loser.emoji}
            </motion.div>
            <motion.p
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-4xl font-extrabold text-pink"
            >
              {loser.name}
            </motion.p>
            <div className="bg-pink/20 rounded-2xl p-4">
              <p className="text-2xl font-bold">{punishment}</p>
            </div>
            <Button size="lg" fullWidth onClick={onNext}>
              다음 라운드 🎯
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export { PUNISHMENTS };
