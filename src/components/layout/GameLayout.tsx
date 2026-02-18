import { Timer } from '../ui/Timer';
import type { Player } from '../../types/player';

interface GameLayoutProps {
  children: React.ReactNode;
  currentPlayer?: Player;
  timeRemaining?: number;
  totalTime?: number;
  round?: { current: number; total: number };
}

export function GameLayout({
  children,
  currentPlayer,
  timeRemaining,
  totalTime,
  round,
}: GameLayoutProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Top bar */}
      <div className="px-4 pt-2 pb-1 space-y-2">
        <div className="flex items-center justify-between">
          {currentPlayer && (
            <div className="flex items-center gap-2">
              <span className="text-2xl">{currentPlayer.emoji}</span>
              <span className="font-semibold text-lg">{currentPlayer.name}</span>
            </div>
          )}
          {round && (
            <span className="text-white/60 text-sm">
              {round.current}/{round.total}
            </span>
          )}
        </div>
        {timeRemaining !== undefined && totalTime !== undefined && (
          <Timer remaining={timeRemaining} total={totalTime} />
        )}
      </div>

      {/* Game content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
