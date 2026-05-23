import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, SkipForward, SkipBack, Volume2, Heart, Share2, Disc3 } from 'lucide-react';

function AudioVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const barsRef = useRef<number[]>(Array(64).fill(0));
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const barWidth = w / 64;
      const colors = ['#FF6B35', '#004E89', '#9D4EDD', '#00B4D8', '#06D6A0'];

      barsRef.current.forEach((_, i) => {
        if (isPlaying) {
          barsRef.current[i] += (Math.random() - 0.5) * 15;
          barsRef.current[i] = Math.max(5, Math.min(h * 0.8, barsRef.current[i]));
        } else {
          barsRef.current[i] *= 0.95;
        }

        const height = barsRef.current[i];
        const x = i * barWidth;
        const colorIdx = Math.floor((i / 64) * colors.length);

        // Main bar
        const gradient = ctx.createLinearGradient(0, h - height, 0, h);
        gradient.addColorStop(0, colors[colorIdx]);
        gradient.addColorStop(1, `${colors[colorIdx]}20`);

        ctx.fillStyle = gradient;
        ctx.fillRect(x + 1, h - height, barWidth - 2, height);

        // Reflection
        ctx.fillStyle = `${colors[colorIdx]}10`;
        ctx.fillRect(x + 1, h, barWidth - 2, height * 0.3);
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPlaying]);

  return (
    <div className="w-full">
      <canvas ref={canvasRef} width={600} height={200} className="w-full h-48 rounded-2xl" />
      <div className="flex items-center justify-center gap-6 mt-6">
        <button className="p-2 text-white/40 hover:text-white transition-colors"><SkipBack className="w-6 h-6" /></button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 rounded-full bg-[#FF6B35] flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-[#FF6B35]/30"
        >
          {isPlaying ? <Pause className="w-7 h-7 text-white" /> : <Play className="w-7 h-7 text-white ml-1" />}
        </button>
        <button className="p-2 text-white/40 hover:text-white transition-colors"><SkipForward className="w-6 h-6" /></button>
      </div>
    </div>
  );
}

export default function SoundWave() {
  const [activeTrack, setActiveTrack] = useState(0);
  const [liked, setLiked] = useState<Set<number>>(new Set());

  const tracks = [
    { title: 'Neon Dreams', artist: 'Luna Wave', duration: '3:42', plays: '2.4M', image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400' },
    { title: 'Midnight Drive', artist: 'The Comet', duration: '4:15', plays: '1.8M', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400' },
    { title: 'Solar Flare', artist: 'Orbit', duration: '3:28', plays: '3.1M', image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400' },
    { title: 'Deep Ocean', artist: 'Blue Frequency', duration: '5:03', plays: '967K', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400' },
  ];

  const toggleLike = (i: number) => {
    setLiked(prev => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i); else next.add(i);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a1a] via-[#1a0a2e] to-[#0a0a1a] text-white overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div className="absolute w-96 h-96 rounded-full opacity-20 blur-[100px] bg-[#FF6B35]" animate={{ x: [0, 100, 0], y: [0, -50, 0] }} transition={{ duration: 20, repeat: Infinity }} style={{ top: '10%', left: '20%' }} />
        <motion.div className="absolute w-96 h-96 rounded-full opacity-20 blur-[100px] bg-[#9D4EDD]" animate={{ x: [0, -80, 0], y: [0, 80, 0] }} transition={{ duration: 25, repeat: Infinity }} style={{ bottom: '20%', right: '10%' }} />
      </div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <motion.div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#9D4EDD] flex items-center justify-center" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>
              <Disc3 className="w-5 h-5 text-white" />
            </motion.div>
            <div><h1 className="font-bold text-lg">SoundWave</h1><p className="text-xs text-white/40">Immersive Audio</p></div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-8 py-12">
        {/* Now Playing Card */}
        <motion.div
          className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-80 md:h-auto overflow-hidden">
              <motion.img
                src={tracks[activeTrack].image}
                alt={tracks[activeTrack].title}
                className="w-full h-full object-cover"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a1a]/80 hidden md:block" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <motion.div
                key={activeTrack}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B35]/20 text-[#FF6B35] text-xs font-bold mb-4">
                  <Volume2 className="w-3 h-3" /> Now Playing
                </div>
                <h2 className="text-4xl font-bold mb-2">{tracks[activeTrack].title}</h2>
                <p className="text-white/50 text-lg mb-6">{tracks[activeTrack].artist}</p>

                <AudioVisualizer />

                <div className="flex items-center justify-between mt-6">
                  <div className="flex items-center gap-4">
                    <button onClick={() => toggleLike(activeTrack)} className="p-2 rounded-full hover:bg-white/5 transition-colors">
                      <Heart className={`w-5 h-5 ${liked.has(activeTrack) ? 'text-[#EF476F] fill-[#EF476F]' : 'text-white/40'}`} />
                    </button>
                    <button className="p-2 rounded-full hover:bg-white/5 transition-colors"><Share2 className="w-5 h-5 text-white/40" /></button>
                  </div>
                  <span className="text-white/40 text-sm">{tracks[activeTrack].plays} plays</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Playlist */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold mb-4">Up Next</h3>
          {tracks.map((track, i) => (
            <motion.div
              key={track.title}
              className={`flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                activeTrack === i ? 'border-[#FF6B35]/30 bg-[#FF6B35]/5' : 'border-white/5 bg-white/5 hover:bg-white/10'
              }`}
              onClick={() => setActiveTrack(i)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <img src={track.image} alt={track.title} className="w-full h-full object-cover" />
                {activeTrack === i && (
                  <div className="absolute inset-0 bg-[#FF6B35]/60 flex items-center justify-center">
                    <motion.div animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 0.8 }}>
                      <div className="w-1 h-4 bg-white rounded-full" />
                    </motion.div>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold truncate">{track.title}</h4>
                <p className="text-white/50 text-sm">{track.artist}</p>
              </div>
              <span className="text-white/40 text-sm hidden sm:block">{track.duration}</span>
              <button onClick={(e) => { e.stopPropagation(); toggleLike(i); }} className="p-2 hover:bg-white/5 rounded-full">
                <Heart className={`w-4 h-4 ${liked.has(i) ? 'text-[#EF476F] fill-[#EF476F]' : 'text-white/30'}`} />
              </button>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
