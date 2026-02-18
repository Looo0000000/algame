import { useCallback } from 'react';
import { VIBRATION } from '../utils/feedback';

export function useVibration() {
  const tap = useCallback(() => VIBRATION.tap(), []);
  const success = useCallback(() => VIBRATION.success(), []);
  const fail = useCallback(() => VIBRATION.fail(), []);
  const turnChange = useCallback(() => VIBRATION.turnChange(), []);
  const bomb = useCallback(() => VIBRATION.bomb(), []);
  const countdown = useCallback(() => VIBRATION.countdown(), []);

  return { tap, success, fail, turnChange, bomb, countdown };
}
