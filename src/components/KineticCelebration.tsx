import { useEffect, useRef, useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface KineticCelebrationProps {
  trigger: boolean;
}

interface FloatingLetter {
  id: string;
  char: string;
  x: number;
  y: number;
  color: string;
  fontSize: number;
  fontWeight: string;
  fontFamily: string;
}

const brandColors = ['#FF6B35', '#004E89', '#9D4EDD', '#00B4D8', '#06D6A0', '#FFD166', '#EF476F', '#1A1A2E'];

function extractTextElements(): FloatingLetter[] {
  const letters: FloatingLetter[] = [];
  const textElements = document.querySelectorAll('h1, h2, h3, p, span, a, button, label, li');
  let idCounter = 0;

  textElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    const text = el.textContent || '';

    if (rect.top < -100 || rect.top > window.innerHeight + 100) return;
    if (text.trim().length === 0) return;

    const chars = text.split('');
    const charWidth = rect.width / Math.max(chars.length, 1);
    const charHeight = rect.height;

    chars.forEach((char, i) => {
      if (char === ' ' || char === '\n') return;
      letters.push({
        id: `letter-${idCounter++}`,
        char,
        x: rect.left + i * charWidth,
        y: rect.top + charHeight / 2,
        color: style.color,
        fontSize: parseInt(style.fontSize),
        fontWeight: style.fontWeight,
        fontFamily: style.fontFamily,
      });
    });
  });

  return letters.slice(0, 200); // Limit for performance
}

export default function KineticCelebration({ trigger }: KineticCelebrationProps) {
  const [letters, setLetters] = useState<FloatingLetter[]>([]);
  const [phase, setPhase] = useState<'idle' | 'detaching' | 'floating' | 'reassembling' | 'complete'>('idle');
  const containerRef = useRef<HTMLDivElement>(null);

  const runCelebration = useCallback(() => {
    if (phase !== 'idle') return;

    const extracted = extractTextElements();
    setLetters(extracted);
    setPhase('detaching');

    // Phase transitions
    setTimeout(() => setPhase('floating'), 600);
    setTimeout(() => setPhase('reassembling'), 2800);
    setTimeout(() => {
      setPhase('complete');
      setTimeout(() => {
        setLetters([]);
        setPhase('idle');
      }, 800);
    }, 4200);
  }, [phase]);

  useEffect(() => {
    if (trigger && phase === 'idle') {
      runCelebration();
    }
  }, [trigger, phase, runCelebration]);

  if (phase === 'idle' || phase === 'complete') return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {letters.map((letter, index) => {
          const color = brandColors[index % brandColors.length];
          const randomX = (Math.random() - 0.5) * 400;
          const randomY = (Math.random() - 0.5) * 300 - 150;
          const randomRotate = (Math.random() - 0.5) * 720;
          const randomScale = 0.5 + Math.random() * 1.5;
          const waveDelay = index * 0.008;

          return (
            <motion.span
              key={letter.id}
              className="absolute font-bold"
              style={{
                left: letter.x,
                top: letter.y,
                fontSize: letter.fontSize,
                fontWeight: letter.fontWeight,
                fontFamily: letter.fontFamily,
                color: letter.color,
                textShadow: `2px 2px 0px ${color}`,
              }}
              initial={{
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                opacity: 1,
              }}
              animate={
                phase === 'detaching'
                  ? {
                      x: [0, randomX * 0.3],
                      y: [0, randomY * 0.3],
                      rotate: [0, randomRotate * 0.2],
                      scale: [1, randomScale * 0.8],
                      opacity: [1, 0.9],
                    }
                  : phase === 'floating'
                    ? {
                        x: [randomX * 0.3, randomX],
                        y: [
                          randomY * 0.3,
                          randomY + Math.sin(index * 0.5) * 80,
                          randomY - Math.sin(index * 0.5) * 40,
                        ],
                        rotate: [randomRotate * 0.2, randomRotate, randomRotate + 180],
                        scale: [randomScale * 0.8, randomScale, randomScale * 1.1],
                        opacity: [0.9, 1, 0.8],
                      }
                    : phase === 'reassembling'
                      ? {
                          x: [randomX, 0],
                          y: [randomY, 0],
                          rotate: [randomRotate, 0],
                          scale: [randomScale, 1],
                          opacity: [0.8, 1],
                        }
                      : {}
              }
              transition={
                phase === 'detaching'
                  ? {
                      duration: 0.6,
                      delay: waveDelay,
                      ease: 'easeOut',
                    }
                  : phase === 'floating'
                    ? {
                        duration: 2.2,
                        delay: waveDelay,
                        x: { type: 'spring', stiffness: 40, damping: 15 },
                        y: {
                          type: 'spring',
                          stiffness: 30,
                          damping: 12,
                          repeat: Infinity,
                          repeatType: 'reverse',
                        },
                        rotate: { type: 'spring', stiffness: 25, damping: 10 },
                        scale: { type: 'spring', stiffness: 50, damping: 15 },
                      }
                    : phase === 'reassembling'
                      ? {
                          duration: 1.4,
                          delay: waveDelay * 0.3,
                          type: 'spring',
                          stiffness: 120,
                          damping: 20,
                        }
                      : {}
              }
            >
              {letter.char}
            </motion.span>
          );
        })}
      </AnimatePresence>

      {/* Central burst ring */}
      <AnimatePresence>
        {phase === 'floating' && (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-neo-orange"
            initial={{ width: 0, height: 0, opacity: 1 }}
            animate={{ width: 600, height: 600, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      {/* Secondary rings */}
      <AnimatePresence>
        {phase === 'floating' && (
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-neo-blue"
            initial={{ width: 0, height: 0, opacity: 1 }}
            animate={{ width: 900, height: 900, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
