import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Trophy, Zap, RotateCcw } from 'lucide-react';

// Retro Snake Game
function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('pixel_snake_hs') || '0'));
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  // Audio controls placeholder for future implementation
  const gameState = useRef({
    snake: [{ x: 10, y: 10 }],
    food: { x: 15, y: 15 },
    dx: 1,
    dy: 0,
    gridSize: 20,
    tileCount: 20,
  });
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const resetGame = useCallback(() => {
    gameState.current = {
      snake: [{ x: 10, y: 10 }],
      food: { x: 15, y: 15 },
      dx: 1,
      dy: 0,
      gridSize: 20,
      tileCount: 20,
    };
    setScore(0);
    setGameOver(false);
    setPaused(false);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const state = gameState.current;

    const draw = (timestamp: number) => {
      if (gameOver || paused) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      if (timestamp - lastTimeRef.current < 100) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      lastTimeRef.current = timestamp;

      // Move snake
      const head = { ...state.snake[0] };
      head.x += state.dx;
      head.y += state.dy;

      // Wrap around
      if (head.x < 0) head.x = state.tileCount - 1;
      if (head.x >= state.tileCount) head.x = 0;
      if (head.y < 0) head.y = state.tileCount - 1;
      if (head.y >= state.tileCount) head.y = 0;

      // Check self collision
      if (state.snake.some(seg => seg.x === head.x && seg.y === head.y)) {
        setGameOver(true);
        setHighScore(prev => {
          const newHS = Math.max(prev, score);
          localStorage.setItem('pixel_snake_hs', String(newHS));
          return newHS;
        });
        rafRef.current = requestAnimationFrame(draw);
        return;
      }

      state.snake.unshift(head);

      // Check food
      if (head.x === state.food.x && head.y === state.food.y) {
        setScore(s => s + 10);
        state.food = {
          x: Math.floor(Math.random() * state.tileCount),
          y: Math.floor(Math.random() * state.tileCount),
        };
      } else {
        state.snake.pop();
      }

      // Draw
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= state.tileCount; i++) {
        ctx.beginPath();
        ctx.moveTo(i * state.gridSize, 0);
        ctx.lineTo(i * state.gridSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * state.gridSize);
        ctx.lineTo(canvas.width, i * state.gridSize);
        ctx.stroke();
      }

      // Food
      ctx.fillStyle = '#FF6B35';
      ctx.shadowColor = '#FF6B35';
      ctx.shadowBlur = 10;
      ctx.fillRect(state.food.x * state.gridSize + 2, state.food.y * state.gridSize + 2, state.gridSize - 4, state.gridSize - 4);
      ctx.shadowBlur = 0;

      // Snake
      state.snake.forEach((seg, i) => {
        ctx.fillStyle = i === 0 ? '#06D6A0' : `rgba(6, 214, 160, ${0.8 - i * 0.02})`;
        ctx.fillRect(seg.x * state.gridSize + 1, seg.y * state.gridSize + 1, state.gridSize - 2, state.gridSize - 2);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    const handleKey = (e: KeyboardEvent) => {
      const s = gameState.current;
      switch (e.key) {
        case 'ArrowUp': if (s.dy === 0) { s.dx = 0; s.dy = -1; } break;
        case 'ArrowDown': if (s.dy === 0) { s.dx = 0; s.dy = 1; } break;
        case 'ArrowLeft': if (s.dx === 0) { s.dx = -1; s.dy = 0; } break;
        case 'ArrowRight': if (s.dx === 0) { s.dx = 1; s.dy = 0; } break;
        case ' ': setPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('keydown', handleKey);
    };
  }, [gameOver, paused, score]);

  const move = (dx: number, dy: number) => {
    const s = gameState.current;
    if (s.dx !== -dx || s.dy !== -dy) {
      s.dx = dx;
      s.dy = dy;
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6">
        <div className="text-center">
          <p className="text-white/40 text-xs uppercase tracking-wider">Score</p>
          <p className="text-3xl font-bold text-[#06D6A0]">{score}</p>
        </div>
        <div className="w-px h-12 bg-white/10" />
        <div className="text-center">
          <p className="text-white/40 text-xs uppercase tracking-wider">High Score</p>
          <p className="text-3xl font-bold text-[#FFD166]">{highScore}</p>
        </div>
      </div>

      <div className="relative">
        <canvas ref={canvasRef} width={400} height={400} className="rounded-2xl border-4 border-[#1A1A2E] shadow-2xl" />
        <AnimatePresence>
          {gameOver && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#1A1A2E]/90 rounded-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Trophy className="w-12 h-12 text-[#FFD166] mb-4" />
              <p className="text-2xl font-bold mb-2">Game Over</p>
              <p className="text-white/60 mb-6">Score: {score}</p>
              <button onClick={resetGame} className="px-6 py-3 bg-[#FF6B35] text-white font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform">
                <RotateCcw className="w-4 h-4" /> Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Controls */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        <div /><button onClick={() => move(0, -1)} className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center active:bg-white/20">▲</button><div />
        <button onClick={() => move(-1, 0)} className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center active:bg-white/20">◀</button>
        <button onClick={() => move(0, 1)} className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center active:bg-white/20">▼</button>
        <button onClick={() => move(1, 0)} className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center active:bg-white/20">▶</button>
      </div>

      <p className="text-white/30 text-xs">Use arrow keys or WASD to move. Space to pause.</p>
    </div>
  );
}

export default function PixelGames() {
  return (
    <div className="min-h-screen bg-[#0d0d1a] text-white">
      {/* Scanlines overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)' }} />

      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#FF6B35] flex items-center justify-center font-bold text-sm pixel-font">P</div>
            <div><h1 className="font-bold text-lg">Pixel Studios</h1><p className="text-xs text-white/40">Interactive Portfolio</p></div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded bg-[#FF6B35]/20 text-[#FF6B35] text-xs font-bold">NOW PLAYING</div>
          <Zap className="w-5 h-5 text-[#FFD166]" />
        </div>
      </header>

      <main className="relative z-10 py-12 px-8 max-w-4xl mx-auto">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF6B35]/10 border border-[#FF6B35]/20 text-[#FF6B35] text-sm font-bold mb-6">
            <Zap className="w-4 h-4" /> Playable Demo
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Retro<span className="text-[#FF6B35]">Snake</span></h2>
          <p className="text-white/50">A classic reimagined. Use arrow keys to control the snake. Collect food. Don't crash.</p>
        </motion.div>

        <SnakeGame />

        {/* Game Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Players Today', value: '12,847' },
            { label: 'Total Games', value: '2.4M' },
            { label: 'Avg Session', value: '8:42' },
            { label: 'Satisfaction', value: '98%' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-xl border border-white/10 bg-white/5 text-center">
              <p className="text-2xl font-bold text-[#FF6B35]">{stat.value}</p>
              <p className="text-white/40 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
