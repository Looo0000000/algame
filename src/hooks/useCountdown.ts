import { useState, useEffect, useCallback, useRef } from 'react';

export function useCountdown(initialSeconds: number) {
  const [remaining, setRemaining] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const startTimeRef = useRef(0);
  const durationRef = useRef(initialSeconds * 1000);
  const rafRef = useRef<number>(0);

  const tick = useCallback(() => {
    const elapsed = performance.now() - startTimeRef.current;
    const left = Math.max(0, durationRef.current - elapsed);
    setRemaining(Math.ceil(left / 1000));

    if (left <= 0) {
      setIsRunning(false);
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }
  }, []);

  const start = useCallback((seconds?: number) => {
    const dur = seconds ?? initialSeconds;
    durationRef.current = dur * 1000;
    startTimeRef.current = performance.now();
    setRemaining(dur);
    setIsRunning(true);
  }, [initialSeconds]);

  const stop = useCallback(() => {
    setIsRunning(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const reset = useCallback(() => {
    stop();
    setRemaining(initialSeconds);
  }, [stop, initialSeconds]);

  useEffect(() => {
    if (isRunning) {
      rafRef.current = requestAnimationFrame(tick);
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isRunning, tick]);

  return { remaining, isRunning, start, stop, reset, isFinished: remaining <= 0 && !isRunning };
}
