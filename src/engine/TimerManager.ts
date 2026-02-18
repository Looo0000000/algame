export class TimerManager {
  private timerId: number | null = null;
  private startTime = 0;
  private duration = 0;
  private onTick: ((remaining: number) => void) | null = null;
  private onComplete: (() => void) | null = null;

  start(
    durationMs: number,
    onTick: (remaining: number) => void,
    onComplete: () => void
  ) {
    this.stop();
    this.duration = durationMs;
    this.startTime = performance.now();
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.tick();
  }

  private tick = () => {
    const elapsed = performance.now() - this.startTime;
    const remaining = Math.max(0, this.duration - elapsed);

    if (this.onTick) this.onTick(remaining);

    if (remaining <= 0) {
      if (this.onComplete) this.onComplete();
      this.stop();
    } else {
      this.timerId = requestAnimationFrame(this.tick);
    }
  };

  stop() {
    if (this.timerId !== null) {
      cancelAnimationFrame(this.timerId);
      this.timerId = null;
    }
  }

  getElapsed(): number {
    return performance.now() - this.startTime;
  }
}
