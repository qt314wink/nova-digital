import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import TiltCard from '../components/ui/TiltCard';
import NeoModal from '../components/ui/NeoModal';
import { showcaseApi } from '../lib/supabase';
import type { ShowcaseItem } from '../types';

export default function Showcase() {
  const [items, setItems] = useState<ShowcaseItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<ShowcaseItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      const data = await showcaseApi.getAll();
      setItems(data);
      setFilteredItems(data);
    };
    fetchItems();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      setFilteredItems(items.filter(i => i.category === selectedCategory));
    } else {
      setFilteredItems(items);
    }
  }, [selectedCategory, items]);

  const categories = [...new Set(items.map(i => i.category))];

  return (
    <div>
      <SEO
        title="Portfolio - Our Recent Work"
        description="View NOVA Digital's portfolio of brand identities, websites, and digital products for clients across fintech, healthcare, and e-commerce."
        keywords={['design portfolio', 'creative work', 'brand projects', 'web design examples', 'case studies']}
      />

      {/* Hero */}
      <section className="bg-neo-black text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Portfolio</NeoBadge>
            <h1 className="neo-title mb-6">Our Work</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              A selection of projects that showcase our expertise in design, development, and digital strategy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-6 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                !selectedCategory ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
              }`}
            >
              All Projects
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                  selectedCategory === cat ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory || 'all'}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  layout
                >
                  <TiltCard maxTilt={8}>
                    <Link
                      to={item.demoUrl || '#'}
                      className="neo-card overflow-hidden group cursor-pointer block"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={item.image || '/placeholder.png'}
                          alt={item.title}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-neo-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform">
                          <p className="text-white font-bold flex items-center gap-2">
                            View Project <ArrowRight className="w-4 h-4" />
                          </p>
                        </div>
                        <div className="absolute top-4 left-4">
                          <NeoBadge variant="info">{item.category}</NeoBadge>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                        <p className="text-sm text-neo-black/70">{item.client}</p>
                      </div>
                    </Link>
                  </TiltCard>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Client Logos Marquee */}
      <section className="py-16 bg-white border-y-3 border-neo-black overflow-hidden">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <h3 className="text-center font-bold uppercase tracking-wider text-neo-black/60">
            Trusted by Industry Leaders
          </h3>
        </div>
        <div className="relative">
          <div className="flex gap-12 animate-marquee">
            {['Meridian', 'Aura', 'Pixel', 'GreenLeaf', 'SoundWave', 'MedConnect', 'TechFlow', 'DataSync'].map((client, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-8 py-4 neo-border bg-neo-bg"
              >
                <span className="text-xl font-bold tracking-tight">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <NeoModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title}
        className="max-w-4xl"
      >
        {selectedItem && (
          <div>
            <img
              src={selectedItem.image || '/placeholder.png'}
              alt={selectedItem.title}
              className="w-full h-80 object-cover neo-border mb-6"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="neo-card p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-neo-black/50 mb-1">Client</p>
                <p className="font-bold">{selectedItem.client}</p>
              </div>
              <div className="neo-card p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-neo-black/50 mb-1">Category</p>
                <p className="font-bold">{selectedItem.category}</p>
              </div>
              <div className="neo-card p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-neo-black/50 mb-1">Completed</p>
                <p className="font-bold">{selectedItem.completion_date}</p>
              </div>
            </div>
            <p className="text-neo-black/80 leading-relaxed mb-6">{selectedItem.description}</p>
            <Link
              to={selectedItem.demoUrl || '#'}
              className="neo-button inline-flex items-center"
              onClick={() => setSelectedItem(null)}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View Live Project
            </Link>
          </div>
        )}
      </NeoModal>
    </div>
  );
}
