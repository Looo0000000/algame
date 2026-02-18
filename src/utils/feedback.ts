export function vibrate(pattern: number | number[]): void {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern);
  }
}

export const VIBRATION = {
  tap: () => vibrate(50),
  success: () => vibrate([100, 50, 100]),
  fail: () => vibrate(500),
  turnChange: () => vibrate([100, 50, 100, 50, 100]),
  bomb: () => vibrate([200, 100, 200, 100, 500]),
  countdown: () => vibrate(100),
} as const;

export async function requestWakeLock(): Promise<WakeLockSentinel | null> {
  try {
    if ('wakeLock' in navigator) {
      return await navigator.wakeLock.request('screen');
    }
  } catch {
    // Silently fail
  }
  return null;
}
