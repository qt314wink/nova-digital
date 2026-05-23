import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, TrendingUp, TrendingDown, Wallet, PieChart, Activity, CreditCard, Bell, Search, Download } from 'lucide-react';

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const controls = animate(0, value, {
      duration: 2,
      onUpdate: (v) => {
        node.textContent = prefix + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + suffix;
      },
    });
    return () => controls.stop();
  }, [value, prefix, suffix]);
  return <span ref={ref} />;
}

function LiveChart({ color, data }: { color: string; data: number[] }) {
  const path = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i / (data.length - 1)) * 100} ${100 - v}`).join(' ');
  const areaPath = path + ` L 100 100 L 0 100 Z`;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-40">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path d={areaPath} fill={`url(#grad-${color})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} />
      <motion.path d={path} fill="none" stroke={color} strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, ease: "easeInOut" }} />
    </svg>
  );
}

function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={`rounded-2xl border border-white/10 backdrop-blur-xl bg-white/5 ${className}`} whileHover={{ scale: 1.02, borderColor: 'rgba(255,255,255,0.2)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
      {children}
    </motion.div>
  );
}

export default function MeridianFinance() {
  const [timeRange, setTimeRange] = useState('1W');
  const [livePrice, setLivePrice] = useState(2847.32);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [5, -5]);
  const rotateY = useTransform(mouseX, [-300, 300], [-5, 5]);

  useEffect(() => {
    const interval = setInterval(() => setLivePrice(p => p + (Math.random() - 0.48) * 12), 2000);
    return () => clearInterval(interval);
  }, []);

  const chartData = [45, 52, 48, 61, 55, 67, 72, 68, 75, 82, 78, 85, 90, 87, 95];
  const transactions = [
    { name: 'Apple Inc.', ticker: 'AAPL', change: 2.34, value: 45231.50 },
    { name: 'Tesla', ticker: 'TSLA', change: -1.12, value: 28475.00 },
    { name: 'Bitcoin', ticker: 'BTC', change: 5.67, value: 125000.00 },
    { name: 'Ethereum', ticker: 'ETH', change: 3.21, value: 67800.00 },
  ];

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white overflow-hidden">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(0,78,137,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(255,107,53,0.1)_0%,transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />
      </div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/5">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#004E89] to-[#00B4D8] flex items-center justify-center font-bold text-lg">M</div>
            <div><h1 className="font-bold text-lg">Meridian Capital</h1><p className="text-xs text-white/40">Live Portfolio Dashboard</p></div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/5">
            <Search className="w-4 h-4 text-white/40" />
            <input placeholder="Search assets..." className="bg-transparent text-sm outline-none w-40 placeholder:text-white/30" />
          </div>
          <button className="p-2 rounded-xl border border-white/10 hover:bg-white/5 relative">
            <Bell className="w-5 h-5" /><span className="absolute top-1 right-1 w-2 h-2 bg-[#FF6B35] rounded-full" />
          </button>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#FFD166]" />
        </div>
      </header>

      <main className="relative z-10 p-8 max-w-[1600px] mx-auto">
        <motion.div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-8" style={{ rotateX, rotateY, perspective: 1000 }} onMouseMove={(e) => { const rect = e.currentTarget.getBoundingClientRect(); mouseX.set(e.clientX - rect.left - rect.width / 2); mouseY.set(e.clientY - rect.top - rect.height / 2); }}>
          {[
            { label: 'Total Balance', value: 284732.50, prefix: '$', change: 12.5, icon: Wallet, color: '#FF6B35' },
            { label: 'Portfolio Value', value: 198450.20, prefix: '$', change: 8.3, icon: PieChart, color: '#00B4D8' },
            { label: 'Day P&L', value: 3241.80, prefix: '+$', change: 2.1, icon: Activity, color: '#06D6A0' },
            { label: 'Cash Available', value: 86282.30, prefix: '$', change: -0.5, icon: CreditCard, color: '#9D4EDD' },
          ].map((stat) => (
            <GlassCard key={stat.label} className="p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10 rounded-full blur-3xl" style={{ backgroundColor: stat.color }} />
              <div className="flex items-center justify-between mb-4">
                <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                <span className={`text-xs font-bold flex items-center gap-1 ${stat.change >= 0 ? 'text-[#06D6A0]' : 'text-[#EF476F]'}`}>
                  {stat.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{Math.abs(stat.change)}%
                </span>
              </div>
              <p className="text-white/40 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold tracking-tight"><AnimatedNumber value={stat.value} prefix={stat.prefix} /></p>
            </GlassCard>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <GlassCard className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-6">
              <div><h2 className="font-bold text-lg">Portfolio Performance</h2><p className="text-white/40 text-sm">Real-time market data</p></div>
              <div className="flex items-center gap-2">
                {['1H', '1D', '1W', '1M', '1Y'].map((range) => (
                  <button key={range} onClick={() => setTimeRange(range)} className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${timeRange === range ? 'bg-[#FF6B35] text-white' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>{range}</button>
                ))}
              </div>
            </div>
            <div className="relative">
              <LiveChart color="#FF6B35" data={chartData} />
              <div className="absolute top-4 right-4 text-right">
                <p className="text-3xl font-bold">${livePrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                <p className="text-[#06D6A0] text-sm font-bold">+2.34% today</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-bold text-lg mb-4">Asset Allocation</h2>
            <div className="space-y-4">
              {[
                { label: 'Stocks', pct: 45, color: '#FF6B35' },
                { label: 'Crypto', pct: 25, color: '#00B4D8' },
                { label: 'Bonds', pct: 18, color: '#06D6A0' },
                { label: 'Cash', pct: 12, color: '#9D4EDD' },
              ].map((asset) => (
                <div key={asset.label}>
                  <div className="flex justify-between text-sm mb-1"><span className="text-white/60">{asset.label}</span><span className="font-bold">{asset.pct}%</span></div>
                  <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                    <motion.div className="h-full rounded-full" style={{ backgroundColor: asset.color }} initial={{ width: 0 }} animate={{ width: `${asset.pct}%` }} transition={{ duration: 1.5, delay: 0.5 }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                {[
                  { pct: 45, color: '#FF6B35', offset: 0 },
                  { pct: 25, color: '#00B4D8', offset: 45 },
                  { pct: 18, color: '#06D6A0', offset: 70 },
                  { pct: 12, color: '#9D4EDD', offset: 88 },
                ].map((seg) => (
                  <motion.circle key={seg.color} cx="60" cy="60" r="50" fill="none" stroke={seg.color} strokeWidth="12" strokeDasharray={`${seg.pct * 3.14} ${314 - seg.pct * 3.14}`} strokeDashoffset={-seg.offset * 3.14} strokeLinecap="round" initial={{ strokeDasharray: `0 314` }} animate={{ strokeDasharray: `${seg.pct * 3.14} ${314 - seg.pct * 3.14}` }} transition={{ duration: 2, delay: 1 }} />
                ))}
              </svg>
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-lg">Top Holdings</h2>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-sm hover:bg-white/5 transition-all"><Download className="w-4 h-4" /> Export</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="text-left text-white/40 text-xs uppercase tracking-wider border-b border-white/5"><th className="pb-4">Asset</th><th className="pb-4">Ticker</th><th className="pb-4">Price</th><th className="pb-4">24h Change</th><th className="pb-4 text-right">Value</th></tr></thead>
              <tbody>
                {transactions.map((tx, i) => (
                  <motion.tr key={tx.ticker} className="border-b border-white/5 hover:bg-white/5 transition-colors" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    <td className="py-4"><div className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm" style={{ backgroundColor: tx.change >= 0 ? 'rgba(6,214,160,0.1)' : 'rgba(239,71,111,0.1)', color: tx.change >= 0 ? '#06D6A0' : '#EF476F' }}>{tx.ticker[0]}</div><span className="font-bold">{tx.name}</span></div></td>
                    <td className="py-4 text-white/60">{tx.ticker}</td>
                    <td className="py-4">${(tx.value / 100).toFixed(2)}</td>
                    <td className="py-4"><span className={`font-bold ${tx.change >= 0 ? 'text-[#06D6A0]' : 'text-[#EF476F]'}`}>{tx.change >= 0 ? '+' : ''}{tx.change}%</span></td>
                    <td className="py-4 text-right font-bold">${tx.value.toLocaleString()}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}
