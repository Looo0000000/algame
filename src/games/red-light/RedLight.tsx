import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { GameComponentProps } from '../../types/game';
import type { RedLightState, RedLightAction } from './logic';
import { GameLayout } from '../../components/layout/GameLayout';
import { TurnTransition } from '../../components/TurnTransition';
import { VIBRATION } from '../../utils/feedback';

export default function RedLight({
  state,
  dispatch,
  players,
  mode,
  myPlayerId,
  onGameEnd,
}: GameComponentProps<RedLightState, RedLightAction>) {
  const [showTransition, setShowTransition] = useState(false);
  const [reactionDisplay, setReactionDisplay] = useState<string | null>(null);
  const greenTimerRef = useRef<number>(0);
  const isOnline = mode === 'online';
  const isMyTurn = isOnline
    ? players[state.currentPlayerIndex]?.id === myPlayerId
    : true;

  // Start round automatically (only on active player's device or in local mode)
  useEffect(() => {
    if (state.phase === 'waiting' && state.currentPlayerIndex < players.length) {
      if (isOnline && !isMyTurn) return; // Only active player triggers start
      const timer = setTimeout(() => {
        dispatch({ type: 'START_ROUND', timestamp: performance.now() });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [state.phase, state.currentPlayerIndex, players.length, dispatch, isOnline, isMyTurn]);

  // Schedule green light (only on active player's device or in local mode)
  useEffect(() => {
    if (state.phase === 'red') {
      if (isOnline && !isMyTurn) return;
      greenTimerRef.current = window.setTimeout(() => {
        dispatch({ type: 'GO_GREEN', timestamp: performance.now() });
        VIBRATION.tap();
      }, state.delayMs);
      return () => clearTimeout(greenTimerRef.current);
    }
  }, [state.phase, state.delayMs, dispatch, isOnline, isMyTurn]);

  // Handle done phase
  useEffect(() => {
    if (state.phase === 'done') {
      const lastResult = state.results[state.results.length - 1];
      if (lastResult?.falseStart) {
        setReactionDisplay('부정출발! 🚫');
        VIBRATION.fail();
      } else if (lastResult) {
        setReactionDisplay(`${lastResult.reactionMs.toFixed(0)}ms`);
        VIBRATION.success();
      }

      const timer = setTimeout(() => {
        setReactionDisplay(null);
        if (state.results.length >= players.length) {
          // All players done
          const sorted = [...state.results].sort((a, b) => {
            if (a.falseStart && !b.falseStart) return 1;
            if (!a.falseStart && b.falseStart) return -1;
            return b.reactionMs - a.reactionMs;
          });
          const loserId = sorted[0]?.playerId;
          const loser = players.find(p => p.id === loserId)!;
          const hasFalseStart = state.results.find(r => r.playerId === loserId)?.falseStart;
          onGameEnd({
            losers: [loser],
            winners: players.filter(p => p.id !== loserId),
            message: hasFalseStart ? '부정출발! 🚫' : '꼴찌는 마셔라! 🐢',
            punishment: hasFalseStart ? '2잔 마셔! 🍺🍺' : '원샷! 🍺',
          });
        } else if (!isOnline) {
          // Local mode: show transition
          setShowTransition(true);
        } else {
          // Online mode: advance to next player immediately
          dispatch({ type: 'NEXT_PLAYER' });
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.phase, state.results, players, onGameEnd, isOnline, dispatch]);

  const handleTap = useCallback(() => {
    if (!isMyTurn) return;
    if (state.phase === 'red' || state.phase === 'green') {
      clearTimeout(greenTimerRef.current);
      dispatch({ type: 'TAP', timestamp: performance.now() });
    }
  }, [state.phase, dispatch, isMyTurn]);

  const handleTransitionReady = () => {
    setShowTransition(false);
    dispatch({ type: 'NEXT_PLAYER' });
  };

  if (!isOnline && showTransition && state.currentPlayerIndex + 1 < players.length) {
    return (
      <TurnTransition
        nextPlayer={players[state.currentPlayerIndex + 1]}
        onReady={handleTransitionReady}
      />
    );
  }

  const currentPlayer = players[state.currentPlayerIndex];
  const bgColor = state.phase === 'green' ? 'bg-lime' : state.phase === 'red' ? 'bg-pink' : 'bg-surface';

  // Online mode: not my turn → show waiting/spectating view
  if (isOnline && !isMyTurn) {
    return (
      <GameLayout currentPlayer={currentPlayer}>
        <div className="flex flex-col items-center justify-center gap-8 w-full h-full">
          {reactionDisplay ? (
            <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-center">
              <p className="text-5xl font-extrabold">{reactionDisplay}</p>
            </motion.div>
          ) : (
            <>
              <div className="text-center">
                <p className="text-2xl font-bold">
                  {currentPlayer?.emoji} {currentPlayer?.name}
                </p>
                <p className="text-white/60 mt-2">차례를 기다리는 중...</p>
              </div>

              {/* Show previous results */}
              {state.results.length > 0 && (
                <div className="text-sm text-white/40 space-y-1">
                  {state.results.map((r, i) => {
                    const p = players.find(pl => pl.id === r.playerId);
                    return (
                      <div key={i}>
                        {p?.emoji} {p?.name}: {r.falseStart ? '부정출발' : `${r.reactionMs.toFixed(0)}ms`}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </GameLayout>
    );
  }

  return (
    <GameLayout currentPlayer={currentPlayer}>
      <div className="flex flex-col items-center justify-center gap-8 w-full h-full">
        {reactionDisplay ? (
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <p className="text-5xl font-extrabold">
              {reactionDisplay}
            </p>
          </motion.div>
        ) : (
          <>
            <p className="text-lg text-white/60">
              {state.phase === 'waiting' && '준비하세요...'}
              {state.phase === 'red' && '초록불이 되면 탭하세요!'}
              {state.phase === 'green' && '지금! 탭탭탭!'}
            </p>

            {/* Traffic light */}
            <motion.button
              onPointerDown={handleTap}
              whileTap={{ scale: 0.95 }}
              className={`w-56 h-56 rounded-full ${bgColor} flex items-center justify-center transition-colors duration-100 shadow-2xl`}
            >
              {state.phase === 'green' && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-6xl font-extrabold text-navy"
                >
                  TAP!
                </motion.span>
              )}
              {state.phase === 'red' && (
                <span className="text-4xl font-bold text-white/80">대기</span>
              )}
              {state.phase === 'waiting' && (
                <span className="text-4xl">🚦</span>
              )}
            </motion.button>

            {/* Previous results */}
            {state.results.length > 0 && (
              <div className="text-sm text-white/40 space-y-1">
                {state.results.map((r, i) => {
                  const p = players.find(pl => pl.id === r.playerId);
                  return (
                    <div key={i}>
                      {p?.emoji} {p?.name}: {r.falseStart ? '부정출발' : `${r.reactionMs.toFixed(0)}ms`}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </GameLayout>
  );
}
