class AudioManager {
  private enabled = true;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  play(name: string) {
    if (!this.enabled) return;

    // Use Web Audio API for short sound effects
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      switch (name) {
        case 'tick':
          oscillator.frequency.value = 800;
          gainNode.gain.value = 0.1;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.05);
          break;
        case 'success':
          oscillator.frequency.value = 523;
          gainNode.gain.value = 0.15;
          oscillator.start();
          oscillator.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
          oscillator.frequency.setValueAtTime(784, ctx.currentTime + 0.2);
          oscillator.stop(ctx.currentTime + 0.3);
          break;
        case 'fail':
          oscillator.frequency.value = 300;
          gainNode.gain.value = 0.15;
          oscillator.start();
          oscillator.frequency.setValueAtTime(200, ctx.currentTime + 0.15);
          oscillator.stop(ctx.currentTime + 0.3);
          break;
        case 'bomb':
          oscillator.type = 'sawtooth';
          oscillator.frequency.value = 150;
          gainNode.gain.value = 0.2;
          oscillator.start();
          oscillator.frequency.setValueAtTime(80, ctx.currentTime + 0.2);
          gainNode.gain.setValueAtTime(0, ctx.currentTime + 0.4);
          oscillator.stop(ctx.currentTime + 0.4);
          break;
        case 'countdown':
          oscillator.frequency.value = 440;
          gainNode.gain.value = 0.1;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.1);
          break;
        case 'spin':
          oscillator.frequency.value = 600;
          gainNode.gain.value = 0.05;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.03);
          break;
        default:
          oscillator.frequency.value = 440;
          gainNode.gain.value = 0.1;
          oscillator.start();
          oscillator.stop(ctx.currentTime + 0.1);
      }
    } catch {
      // Audio not supported
    }
  }
}

export const audioManager = new AudioManager();
