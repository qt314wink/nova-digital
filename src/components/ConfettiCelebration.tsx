import { useEffect, useCallback } from 'react';
import confetti from 'canvas-confetti';

interface ConfettiCelebrationProps {
  trigger: boolean;
  origin?: { x: number; y: number };
  particleCount?: number;
  spread?: number;
  colors?: string[];
}

const defaultColors = ['#FF6B35', '#004E89', '#06D6A0', '#FFD166', '#EF476F', '#9D4EDD', '#00B4D8', '#1A1A2E'];

export default function ConfettiCelebration({
  trigger,
  origin = { x: 0.5, y: 0.5 },
  particleCount = 150,
  spread = 70,
  colors = defaultColors,
}: ConfettiCelebrationProps) {
  const fire = useCallback(() => {
    // Main burst
    confetti({
      particleCount,
      spread,
      origin,
      colors,
      disableForReducedMotion: true,
      gravity: 1.2,
      scalar: 1.1,
      drift: 0,
      ticks: 200,
    });

    // Left side burst
    setTimeout(() => {
      confetti({
        particleCount: particleCount / 2,
        spread: spread + 30,
        origin: { x: origin.x - 0.2, y: origin.y + 0.1 },
        colors,
        disableForReducedMotion: true,
        angle: 60,
        gravity: 1.2,
        scalar: 0.9,
      });
    }, 200);

    // Right side burst
    setTimeout(() => {
      confetti({
        particleCount: particleCount / 2,
        spread: spread + 30,
        origin: { x: origin.x + 0.2, y: origin.y + 0.1 },
        colors,
        disableForReducedMotion: true,
        angle: 120,
        gravity: 1.2,
        scalar: 0.9,
      });
    }, 400);

    // Final sparkle burst
    setTimeout(() => {
      confetti({
        particleCount: particleCount / 3,
        spread: spread + 50,
        origin: { x: origin.x, y: origin.y - 0.1 },
        colors: colors.slice(0, 4),
        disableForReducedMotion: true,
        shapes: ['circle'],
        gravity: 0.8,
        scalar: 1.5,
      });
    }, 600);
  }, [origin, particleCount, spread, colors]);

  useEffect(() => {
    if (trigger) {
      fire();
    }
  }, [trigger, fire]);

  return null;
}

// Manual trigger helper
export function triggerConfetti(options?: Partial<ConfettiCelebrationProps>) {
  const origin = options?.origin || { x: 0.5, y: 0.6 };
  const colors = options?.colors || defaultColors;

  confetti({
    particleCount: options?.particleCount || 150,
    spread: options?.spread || 70,
    origin,
    colors,
    disableForReducedMotion: true,
    gravity: 1.2,
    scalar: 1.1,
  });

  setTimeout(() => {
    confetti({
      particleCount: 75,
      spread: 100,
      origin: { x: origin.x - 0.15, y: origin.y },
      colors,
      disableForReducedMotion: true,
      angle: 60,
    });
  }, 250);

  setTimeout(() => {
    confetti({
      particleCount: 75,
      spread: 100,
      origin: { x: origin.x + 0.15, y: origin.y },
      colors,
      disableForReducedMotion: true,
      angle: 120,
    });
  }, 450);
}
