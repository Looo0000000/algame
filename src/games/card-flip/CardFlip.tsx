import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { GameComponentProps } from '../../types/game';
import type { CardFlipState, CardFlipAction } from './logic';
import { GameLayout } from '../../components/layout/GameLayout';
import { TurnTransition } from '../../components/TurnTransition';
import { VIBRATION } from '../../utils/feedback';

export default function CardFlip({
  state,
  dispatch,
  players,
  mode,
  myPlayerId,
  onGameEnd,
}: GameComponentProps<CardFlipState, CardFlipAction>) {
  const [showTransition, setShowTransition] = useState(false);
  const [prevPlayerIndex, setPrevPlayerIndex] = useState(0);
  const isOnline = mode === 'online';
  const isMyTurn = isOnline
    ? players[state.currentPlayerIndex]?.id === myPlayerId
    : true;

  useEffect(() => {
    if (state.bombRevealed) {
      VIBRATION.bomb();
      const loser = players.find(p => p.id === state.loserId)!;
      setTimeout(() => {
        onGameEnd({
          losers: [loser],
          winners: players.filter(p => p.id !== state.loserId),
          message: '폭탄 카드 발견! 💥',
          punishment: '원샷! 🍺',
        });
      }, 2000);
    }
  }, [state.bombRevealed, state.loserId, players, onGameEnd]);

  const handleFlip = (cardId: number) => {
    if (state.bombRevealed || !isMyTurn) return;
    const card = state.cards.find(c => c.id === cardId);
    if (card?.flipped) return;

    const prevIdx = state.currentPlayerIndex;
    dispatch({ type: 'FLIP_CARD', cardId });
    setPrevPlayerIndex(prevIdx);
  };

  // Show turn transition only in local mode when player changes
  useEffect(() => {
    if (isOnline) return;
    if (!state.bombRevealed && state.currentPlayerIndex !== prevPlayerIndex) {
      const flippedCount = state.cards.filter(c => c.flipped).length;
      if (flippedCount > 0 && flippedCount < state.cards.length) {
        setShowTransition(true);
      }
    }
  }, [state.currentPlayerIndex, prevPlayerIndex, state.bombRevealed, state.cards, isOnline]);

  if (!isOnline && showTransition && !state.bombRevealed) {
    return (
      <TurnTransition
        nextPlayer={players[state.currentPlayerIndex]}
        onReady={() => setShowTransition(false)}
      />
    );
  }

  const currentPlayer = players[state.currentPlayerIndex];

  return (
    <GameLayout currentPlayer={currentPlayer}>
      <div className="flex flex-col items-center justify-center gap-8 w-full">
        <p className="text-xl font-bold text-center">
          {state.bombRevealed ? '💥 펑!' : isMyTurn ? '카드를 선택하세요!' : `${currentPlayer?.name}이(가) 선택 중...`}
        </p>

        <div className={`grid gap-3 w-full max-w-sm ${state.cards.length <= 4 ? 'grid-cols-2' : state.cards.length <= 6 ? 'grid-cols-3' : 'grid-cols-4'}`}>
          {state.cards.map((card) => (
            <motion.button
              key={card.id}
              whileTap={!card.flipped && isMyTurn ? { scale: 0.9 } : undefined}
              onClick={() => handleFlip(card.id)}
              disabled={card.flipped || state.bombRevealed || !isMyTurn}
              className="aspect-[3/4] rounded-2xl relative"
              style={{ perspective: '600px' }}
            >
              <motion.div
                animate={{ rotateY: card.flipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring' }}
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front (face down) */}
                <div
                  className={`absolute inset-0 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple to-indigo-600 border-2 border-white/20 ${card.flipped ? 'opacity-0' : ''}`}
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="text-5xl">🃏</span>
                </div>

                {/* Back (face up) */}
                <div
                  className={`absolute inset-0 rounded-2xl flex items-center justify-center ${card.isBomb ? 'bg-pink/30 border-2 border-pink' : 'bg-lime/20 border-2 border-lime'}`}
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <span className="text-5xl">{card.isBomb ? '💣' : '✨'}</span>
                </div>
              </motion.div>
            </motion.button>
          ))}
        </div>

        <p className="text-sm text-white/40">
          남은 카드: {state.cards.filter(c => !c.flipped).length}장
        </p>
      </div>
    </GameLayout>
  );
}
