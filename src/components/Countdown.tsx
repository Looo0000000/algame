import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VIBRATION } from '../utils/feedback';

interface CountdownProps {
  onComplete: () => void;
  from?: number;
}

export function Countdown({ onComplete, from = 3 }: CountdownProps) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (count <= 0) {
      onComplete();
      return;
    }
    VIBRATION.countdown();
    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90">
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="text-8xl font-extrabold"
        >
          {count > 0 ? (
            <span className="text-cyan">{count}</span>
          ) : (
            <span className="text-lime">GO!</span>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
