interface TimerProps {
  remaining: number;
  total: number;
}

export function Timer({ remaining, total }: TimerProps) {
  const progress = total > 0 ? remaining / total : 0;
  const color = progress > 0.5 ? 'bg-lime' : progress > 0.25 ? 'bg-yellow-400' : 'bg-pink';
  const showNumber = remaining <= 5;

  return (
    <div className="w-full relative">
      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-200`}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      {showNumber && (
        <span className={`absolute right-0 -top-6 text-sm font-bold ${remaining <= 3 ? 'text-pink animate-pulse' : 'text-white'}`}>
          {remaining}s
        </span>
      )}
    </div>
  );
}
