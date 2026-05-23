import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Wind, Sun, Moon, Droplets, Heart, Leaf, Play, Pause } from 'lucide-react';

function BreathingCircle() {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const phases: Array<'inhale' | 'hold' | 'exhale' | 'rest'> = ['inhale', 'hold', 'exhale', 'rest'];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % 4;
      setPhase(phases[i]);
    }, 4000);
    return () => clearInterval(interval);
  }, [isActive]);

  const scale = phase === 'inhale' ? 2.2 : phase === 'hold' ? 2.2 : phase === 'exhale' ? 1 : 1;
  const opacity = phase === 'inhale' ? 0.8 : phase === 'hold' ? 0.6 : phase === 'exhale' ? 0.3 : 0.2;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64 flex items-center justify-center">
        {[0, 1, 2].map((ring) => (
          <motion.div
            key={ring}
            className="absolute rounded-full border-2 border-[#06D6A0]/30"
            animate={{ scale: scale * (1 + ring * 0.15), opacity: opacity * (1 - ring * 0.2) }}
            transition={{ duration: 4, ease: 'easeInOut' }}
            style={{ width: 120, height: 120 }}
          />
        ))}
        <motion.div
          className="absolute rounded-full bg-gradient-to-br from-[#06D6A0] to-[#00B4D8]"
          animate={{ scale, opacity }}
          transition={{ duration: 4, ease: 'easeInOut' }}
          style={{ width: 100, height: 100, filter: 'blur(20px)' }}
        />
        <div className="relative z-10 text-center">
          <p className="text-2xl font-bold text-white capitalize">{phase}</p>
          <p className="text-white/60 text-sm">{isActive ? '4 seconds' : 'Press play'}</p>
        </div>
      </div>
      <button
        onClick={() => setIsActive(!isActive)}
        className="mt-8 w-16 h-16 rounded-full bg-[#06D6A0] flex items-center justify-center text-[#0f2818] hover:scale-110 transition-transform"
      >
        {isActive ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
      </button>
    </div>
  );
}

export default function AuraWellness() {
  const [activeTab, setActiveTab] = useState('breathe');

  const products = [
    { name: 'Calm Essential Oil', price: 48, tag: 'Bestseller', image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400' },
    { name: 'Meditation Cushion', price: 89, tag: 'New', image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400' },
    { name: 'Sleep Spray', price: 32, tag: 'Popular', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f2818] via-[#1a3d2e] to-[#0f2818] text-white overflow-hidden">
      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#06D6A0]/20"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [0, -100, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 8 + Math.random() * 8, repeat: Infinity, delay: Math.random() * 5 }}
          />
        ))}
      </div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-full border border-white/10 hover:bg-white/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#06D6A0] to-[#00B4D8] flex items-center justify-center"><Leaf className="w-5 h-5 text-white" /></div>
            <div><h1 className="font-bold text-lg">Aura Wellness</h1><p className="text-xs text-white/40">Holistic Healing</p></div>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          {['Breathe', 'Products', 'Rituals', 'About'].map((item) => (
            <button key={item} onClick={() => setActiveTab(item.toLowerCase())} className={`text-sm font-medium transition-colors ${activeTab === item.toLowerCase() ? 'text-[#06D6A0]' : 'text-white/50 hover:text-white'}`}>{item}</button>
          ))}
        </nav>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="py-20 px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/20 text-[#06D6A0] text-sm font-bold mb-6">
              <Wind className="w-4 h-4" /> Interactive Experience
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">Find Your<br /><span className="text-[#06D6A0]">Inner Balance</span></h2>
            <p className="text-white/50 text-lg max-w-lg mx-auto mb-12">A digital sanctuary for mindful living. Experience guided breathing, curated wellness products, and daily rituals.</p>
          </motion.div>

          <BreathingCircle />
        </section>

        {/* Products */}
        <section className="py-20 px-8 max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h3 className="text-2xl font-bold">Curated Collection</h3>
            <div className="flex gap-2">
              {['All', 'Oils', 'Tools', 'Rituals'].map((f) => (
                <button key={f} className="px-4 py-2 rounded-full border border-white/10 text-sm hover:bg-white/5 transition-all">{f}</button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                className="group relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#06D6A0] text-[#0f2818] text-xs font-bold">{product.tag}</div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-lg mb-1">{product.name}</h4>
                  <p className="text-[#06D6A0] font-bold text-xl">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Daily Rituals */}
        <section className="py-20 px-8">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-12">Daily Rituals</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Sun, title: 'Morning Sunshine', desc: 'Start with 10 minutes of sunlight exposure and gentle stretching', time: '6:00 AM' },
                { icon: Droplets, title: 'Hydration Ritual', desc: 'Warm lemon water with a pinch of Himalayan salt', time: '6:30 AM' },
                { icon: Heart, title: 'Gratitude Practice', desc: 'Write three things you are grateful for today', time: '7:00 AM' },
                { icon: Moon, title: 'Evening Wind Down', desc: 'Digital sunset, herbal tea, and restorative yoga', time: '9:00 PM' },
              ].map((ritual, i) => (
                <motion.div
                  key={ritual.title}
                  className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-[#06D6A0]/30 transition-all group"
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#06D6A0]/10 flex items-center justify-center group-hover:bg-[#06D6A0]/20 transition-colors">
                      <ritual.icon className="w-6 h-6 text-[#06D6A0]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold">{ritual.title}</h4>
                        <span className="text-xs text-[#06D6A0] font-bold">{ritual.time}</span>
                      </div>
                      <p className="text-white/50 text-sm">{ritual.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
