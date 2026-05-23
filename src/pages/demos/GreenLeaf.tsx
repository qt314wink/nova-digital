import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Leaf, TreePine, Recycle, Truck, ShieldCheck, ShoppingBag, Star } from 'lucide-react';

function CarbonCounter() {
  const [carbon, setCarbon] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setCarbon(c => c + Math.random() * 0.5), 100);
    return () => clearInterval(interval);
  }, []);
  return (
    <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#06D6A0]/10 border border-[#06D6A0]/30">
      <TreePine className="w-4 h-4 text-[#06D6A0]" />
      <span className="text-[#06D6A0] font-bold text-sm">{carbon.toFixed(1)} kg CO₂ saved</span>
    </motion.div>
  );
}

export default function GreenLeaf() {
  const [activeProduct, setActiveProduct] = useState<number | null>(null);
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { name: 'Organic Cotton Tee', price: 68, rating: 4.9, reviews: 234, carbon: 2.4, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', color: '#06D6A0', badges: ['Organic', 'Carbon Neutral'] },
    { name: 'Hemp Denim Jacket', price: 195, rating: 4.8, reviews: 189, carbon: 4.1, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', color: '#004E89', badges: ['Recycled', 'Fair Trade'] },
    { name: 'Bamboo Activewear', price: 89, rating: 4.7, reviews: 312, carbon: 1.8, image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400', color: '#9D4EDD', badges: ['Vegan', 'Zero Waste'] },
  ];

  const impact = [
    { icon: TreePine, label: 'Trees Planted', value: '47,832', color: '#06D6A0' },
    { icon: Recycle, label: 'Plastic Recycled', value: '12.4 tons', color: '#00B4D8' },
    { icon: Truck, label: 'Carbon Offset', value: '89.2 tons', color: '#FF6B35' },
    { icon: ShieldCheck, label: 'Certified Products', value: '100%', color: '#FFD166' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7f0] text-[#1a3d2e]">
      {/* Eco particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ y: [0, -30, 0], rotate: [0, 360], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, delay: Math.random() * 5 }}
          >
            <Leaf className="w-4 h-4 text-[#06D6A0]" />
          </motion.div>
        ))}
      </div>

      <header className="relative z-10 flex items-center justify-between px-8 py-6 bg-white/80 backdrop-blur-xl border-b border-[#06D6A0]/10">
        <div className="flex items-center gap-4">
          <Link to="/showcase" className="p-2 rounded-xl border border-[#1a3d2e]/10 hover:bg-[#1a3d2e]/5 transition-all"><ArrowLeft className="w-5 h-5" /></Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#06D6A0] flex items-center justify-center"><Leaf className="w-5 h-5 text-white" /></div>
            <div><h1 className="font-bold text-lg">GreenLeaf</h1><p className="text-xs text-[#1a3d2e]/50">Sustainable Fashion</p></div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <CarbonCounter />
          <button className="relative p-2 rounded-xl border border-[#1a3d2e]/10 hover:bg-[#1a3d2e]/5">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF6B35] text-white text-xs font-bold rounded-full flex items-center justify-center">{cartCount}</span>}
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#06D6A0]/10 text-[#06D6A0] text-sm font-bold mb-6">
                <Recycle className="w-4 h-4" /> Sustainable Fashion
              </div>
              <h2 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Fashion That<br /><span className="text-[#06D6A0]">Loves Earth</span></h2>
              <p className="text-[#1a3d2e]/60 text-lg mb-8 max-w-md">Every piece tells a story of ethical sourcing, zero waste production, and carbon-neutral shipping. Look good. Feel good. Do good.</p>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-[#06D6A0] text-white font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2">Shop Collection <ShoppingBag className="w-4 h-4" /></button>
                <button className="px-6 py-3 border-2 border-[#1a3d2e]/20 font-bold rounded-xl hover:bg-[#1a3d2e]/5 transition-all">Our Impact</button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl">
                <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800" alt="Sustainable fashion" className="w-full h-96 object-cover" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#06D6A0] flex items-center justify-center"><TreePine className="w-6 h-6 text-white" /></div>
                    <div>
                      <p className="text-white font-bold">Carbon Neutral Shipping</p>
                      <p className="text-white/70 text-sm">Every order plants a tree</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <motion.div
                className="absolute -top-4 -right-4 px-4 py-2 bg-[#FF6B35] text-white rounded-xl font-bold text-sm shadow-lg"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                100% Vegan
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-16 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {impact.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="text-center p-6 rounded-2xl border border-[#1a3d2e]/5 hover:border-[#06D6A0]/20 transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                    <item.icon className="w-7 h-7" style={{ color: item.color }} />
                  </div>
                  <p className="text-2xl font-bold" style={{ color: item.color }}>{item.value}</p>
                  <p className="text-[#1a3d2e]/50 text-sm">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4">Featured Collection</h3>
              <p className="text-[#1a3d2e]/60">Every purchase includes a full transparency report</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {products.map((product, i) => (
                <motion.div
                  key={product.name}
                  className="group rounded-3xl overflow-hidden border border-[#1a3d2e]/10 bg-white hover:shadow-xl transition-all cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  onMouseEnter={() => setActiveProduct(i)}
                  onMouseLeave={() => setActiveProduct(null)}
                >
                  <div className="relative h-80 overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      animate={{ scale: activeProduct === i ? 1.1 : 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {product.badges.map(badge => (
                        <span key={badge} className="px-3 py-1 rounded-full bg-white/90 text-xs font-bold" style={{ color: product.color }}>{badge}</span>
                      ))}
                    </div>
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: activeProduct === i ? 1 : 0, y: activeProduct === i ? 0 : 20 }}
                    >
                      <div className="flex items-center gap-2 text-white text-sm">
                        <TreePine className="w-4 h-4" />
                        <span>Saves {product.carbon}kg CO₂ vs. conventional</span>
                      </div>
                    </motion.div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className={`w-4 h-4 ${s < Math.floor(product.rating) ? 'text-[#FFD166] fill-[#FFD166]' : 'text-gray-200'}`} />
                      ))}
                      <span className="text-sm text-[#1a3d2e]/50 ml-1">({product.reviews})</span>
                    </div>
                    <h4 className="font-bold text-lg mb-2">{product.name}</h4>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">${product.price}</span>
                      <button onClick={() => setCartCount(c => c + 1)} className="px-4 py-2 rounded-xl font-bold text-sm text-white transition-all hover:scale-105" style={{ backgroundColor: product.color }}>
                        Add to Cart
                      </button>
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
