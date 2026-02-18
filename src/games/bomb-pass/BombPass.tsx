import { useEffect, useRef, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import type { GameComponentProps } from '../../types/game';
import type { BombPassState, BombPassAction } from './logic';
import { GameLayout } from '../../components/layout/GameLayout';
import { VIBRATION } from '../../utils/feedback';
import { TurnTransition } from '../../components/TurnTransition';

export default function BombPass({
  state,
  dispatch,
  players,
  mode,
  myPlayerId,
  onGameEnd,
}: GameComponentProps<BombPassState, BombPassAction>) {
  const startTimeRef = useRef(performance.now());
  const rafRef = useRef<number>(0);
  // Start with transition so first player also sees "준비 완료"
  const [showTransition, setShowTransition] = useState(true);
  const isOnline = mode === 'online';
  const isMyTurn = isOnline
    ? players[state.currentPlayerIndex]?.id === myPlayerId
    : true;

  const tick = useCallback(() => {
    const elapsed = performance.now() - startTimeRef.current;
    dispatch({ type: 'TICK', elapsed });
    rafRef.current = requestAnimationFrame(tick);
  }, [dispatch]);

  // Timer: only runs when NOT in transition and NOT exploded
  useEffect(() => {
    if (showTransition || state.exploded) return;
    if (isOnline && !isMyTurn) return;

    // Fresh timer start when player begins their turn
    startTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [showTransition, state.exploded, tick, isOnline, isMyTurn]);

  // Handle explosion
  useEffect(() => {
    if (state.exploded) {
      cancelAnimationFrame(rafRef.current);
      VIBRATION.bomb();
      const loser = players[state.currentPlayerIndex];
      const failRecord = {
        emoji: loser.emoji,
        name: loser.name,
        result: `${state.missionText} 실패!`,
        success: false,
      };
      const result = {
        losers: [loser],
        winners: players.filter((_, i) => i !== state.currentPlayerIndex),
        message: '폭탄이 터졌다! 💥',
        punishment: '원샷! 🍺',
        details: [...state.turnHistory, failRecord],
      };
      setTimeout(() => onGameEnd(result), 1500);
    }
  }, [state.exploded, state.currentPlayerIndex, state.turnHistory, state.missionText, players, onGameEnd]);

  const handleTap = () => {
    if (state.exploded || !isMyTurn) return;
    VIBRATION.tap();
    dispatch({ type: 'TAP' });

    if (state.tapCount + 1 >= state.tapTarget) {
      // Stop timer BEFORE passing to prevent stale elapsed causing explosion on next player
      cancelAnimationFrame(rafRef.current);

      if (isOnline) {
        dispatch({ type: 'PASS' });
      } else {
        dispatch({ type: 'PASS' });
        setShowTransition(true);
      }
    }
  };

  const handleReady = () => {
    setShowTransition(false);
    // Timer starts via useEffect when showTransition becomes false
  };

  // Show turn transition (timer is paused during this)
  if (!isOnline && showTransition && !state.exploded) {
    return (
      <TurnTransition
        nextPlayer={players[state.currentPlayerIndex]}
        onReady={handleReady}
      />
    );
  }

  const currentPlayer = players[state.currentPlayerIndex];
  const fuseProgress = Math.min(state.elapsedMs / state.bombTimeMs, 1);

  // Explosion view
  if (state.exploded) {
    return (
      <GameLayout currentPlayer={currentPlayer}>
        <div className="flex flex-col items-center justify-center gap-6 w-full">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            className="text-center"
          >
            <div className="text-9xl">💥</div>
            <p className="text-3xl font-extrabold text-pink mt-4">펑!</p>
            <p className="text-xl text-white/60 mt-2">
              {currentPlayer?.emoji} {currentPlayer?.name}
            </p>
          </motion.div>
        </div>
      </GameLayout>
    );
  }

  // Online mode: not my turn → watching screen
  if (isOnline && !isMyTurn) {
    return (
      <GameLayout currentPlayer={currentPlayer}>
        <div className="flex flex-col items-center justify-center gap-6 w-full">
          <motion.div
            animate={{
              rotate: fuseProgress > 0.7 ? [0, -3, 3, -3, 3, 0] : 0,
              scale: fuseProgress > 0.8 ? [1, 1.05, 1] : 1,
            }}
            transition={{
              repeat: fuseProgress > 0.7 ? Infinity : 0,
              duration: fuseProgress > 0.9 ? 0.2 : 0.4,
            }}
            className="text-8xl"
          >
            💣
          </motion.div>

          <div className="w-full max-w-xs">
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${fuseProgress > 0.7 ? 'bg-pink' : fuseProgress > 0.4 ? 'bg-yellow-400' : 'bg-cyan'}`}
                style={{ width: `${(1 - fuseProgress) * 100}%` }}
              />
            </div>
          </div>

          <div className="text-center">
            <p className="text-2xl font-bold">
              {currentPlayer?.emoji} {currentPlayer?.name}
            </p>
            <p className="text-white/60">플레이 중...</p>
          </div>
        </div>
      </GameLayout>
    );
  }

  // Active player view
  return (
    <GameLayout currentPlayer={currentPlayer}>
      <div className="flex flex-col items-center justify-center gap-6 w-full">
        {/* Bomb with fuse */}
        <motion.div
          animate={{
            rotate: fuseProgress > 0.7 ? [0, -3, 3, -3, 3, 0] : 0,
            scale: fuseProgress > 0.8 ? [1, 1.05, 1] : 1,
          }}
          transition={{
            repeat: fuseProgress > 0.7 ? Infinity : 0,
            duration: fuseProgress > 0.9 ? 0.2 : 0.4,
          }}
          className="text-8xl"
        >
          💣
        </motion.div>

        {/* Fuse bar */}
        <div className="w-full max-w-xs">
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${fuseProgress > 0.7 ? 'bg-pink' : fuseProgress > 0.4 ? 'bg-yellow-400' : 'bg-cyan'}`}
              style={{ width: `${(1 - fuseProgress) * 100}%` }}
            />
          </div>
        </div>

        {/* Mission text */}
        <p className="text-xl font-bold text-center">{state.missionText}</p>

        {/* Tap progress */}
        <div className="flex gap-1 flex-wrap justify-center">
          {Array.from({ length: state.tapTarget }).map((_, i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full ${i < state.tapCount ? 'bg-lime' : 'bg-white/20'}`}
            />
          ))}
        </div>

        {/* Big tap button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onPointerDown={handleTap}
          className="w-48 h-48 rounded-full bg-purple flex items-center justify-center text-4xl font-extrabold active:bg-purple/80 transition-colors"
        >
          TAP!
        </motion.button>
      </div>
    </GameLayout>
  );
}
