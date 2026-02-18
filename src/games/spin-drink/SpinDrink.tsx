import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { GameComponentProps } from '../../types/game';
import type { SpinDrinkState, SpinDrinkAction } from './logic';
import { GameLayout } from '../../components/layout/GameLayout';
import { Button } from '../../components/ui/Button';
import { VIBRATION } from '../../utils/feedback';
import { randomInt } from '../../utils/random';

export default function SpinDrink({
  state,
  dispatch,
  players,
  mode,
  myPlayerId,
  onGameEnd,
}: GameComponentProps<SpinDrinkState, SpinDrinkAction>) {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const isOnline = mode === 'online';
  // In online mode, only host can spin
  const canSpin = isOnline
    ? players.find(p => p.isHost)?.id === myPlayerId
    : true;

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    dispatch({ type: 'SPIN' });
    VIBRATION.tap();

    const extraSpins = randomInt(3, 6) * 360;
    const targetIndex = randomInt(0, players.length - 1);
    const sliceAngle = 360 / players.length;
    const targetAngle = targetIndex * sliceAngle + sliceAngle / 2;
    const totalRotation = rotation + extraSpins + (360 - (rotation % 360)) + targetAngle;

    setRotation(totalRotation);

    setTimeout(() => {
      setIsSpinning(false);
      VIBRATION.bomb();
      dispatch({ type: 'STOP', selectedIndex: targetIndex, rotation: totalRotation });

      setTimeout(() => {
        const loser = players[targetIndex];
        onGameEnd({
          losers: [loser],
          winners: players.filter((_, i) => i !== targetIndex),
          message: '룰렛이 선택했다!',
          punishment: ['한 모금', '반 잔', '원샷! 🍺', '러브샷 💕', '셀프 칭찬 3번'][randomInt(0, 4)],
        });
      }, 1500);
    }, 4000);
  }, [isSpinning, rotation, players, dispatch, onGameEnd]);

  const sliceAngle = 360 / players.length;
  const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'];

  return (
    <GameLayout>
      <div className="flex flex-col items-center justify-center gap-6 w-full">
        <p className="text-xl font-bold">
          {isSpinning ? '돌아가는 중...' : state.selectedIndex !== null ? `${players[state.selectedIndex].name}!` : '룰렛을 돌려라!'}
        </p>

        {/* Roulette wheel */}
        <div className="relative w-72 h-72">
          {/* Arrow indicator */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10 text-3xl">
            ▼
          </div>

          {/* Wheel */}
          <motion.div
            animate={{ rotate: rotation }}
            transition={{
              duration: isSpinning ? 4 : 0,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="w-full h-full rounded-full overflow-hidden relative border-4 border-white/30"
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {players.map((player, i) => {
                const startAngle = i * sliceAngle;
                const endAngle = startAngle + sliceAngle;
                const startRad = ((startAngle - 90) * Math.PI) / 180;
                const endRad = ((endAngle - 90) * Math.PI) / 180;
                const x1 = 100 + 100 * Math.cos(startRad);
                const y1 = 100 + 100 * Math.sin(startRad);
                const x2 = 100 + 100 * Math.cos(endRad);
                const y2 = 100 + 100 * Math.sin(endRad);
                const largeArc = sliceAngle > 180 ? 1 : 0;

                const midRad = (((startAngle + endAngle) / 2 - 90) * Math.PI) / 180;
                const textX = 100 + 60 * Math.cos(midRad);
                const textY = 100 + 60 * Math.sin(midRad);

                return (
                  <g key={i}>
                    <path
                      d={`M100,100 L${x1},${y1} A100,100 0 ${largeArc},1 ${x2},${y2} Z`}
                      fill={COLORS[i % COLORS.length]}
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="1"
                    />
                    <text
                      x={textX}
                      y={textY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="12"
                      fontWeight="bold"
                    >
                      {player.emoji}
                    </text>
                    <text
                      x={textX}
                      y={textY + 14}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="8"
                      fontWeight="bold"
                    >
                      {player.name.slice(0, 4)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>
        </div>

        {!isSpinning && state.selectedIndex === null && (
          canSpin ? (
            <Button size="lg" fullWidth onClick={handleSpin}>
              돌려! 🎰
            </Button>
          ) : (
            <p className="text-white/50 text-center">방장이 룰렛을 돌립니다...</p>
          )
        )}
      </div>
    </GameLayout>
  );
}
