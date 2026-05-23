import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Filter, Star, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import NeoBadge from '../components/ui/NeoBadge';
import TiltCard from '../components/ui/TiltCard';
import { productsApi } from '../lib/supabase';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';
import { formatPrice } from '../lib/utils';

export default function Store() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high'>('newest');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await productsApi.getAll();
      setProducts(data);
      setFilteredProducts(data);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];
    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }
    setFilteredProducts(filtered);
  }, [selectedCategory, sortBy, products]);

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div>
      <SEO
        title="Store - Premium Digital Products"
        description="Shop premium digital products including UI kits, icon packs, motion templates, and brand guidelines."
        keywords={['digital products', 'UI kits', 'design templates', 'icon packs', 'motion graphics']}
      />

      {/* Hero */}
      <section className="bg-neo-cyan text-white py-24">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <NeoBadge className="mb-6 bg-neo-orange text-white border-white">Store</NeoBadge>
            <h1 className="neo-title mb-6">Digital Products</h1>
            <p className="text-xl text-white/80 max-w-2xl">
              Premium digital assets to elevate your creative projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Controls */}
      <section className="py-6 bg-white border-b-3 border-neo-black">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Filter className="w-4 h-4 mr-1" />
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                  !selectedCategory ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                }`}
              >
                All
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-wider neo-border transition-all ${
                    selectedCategory === cat ? 'bg-neo-orange text-white' : 'hover:bg-neo-black/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="neo-input py-2 text-sm w-full sm:w-auto"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="neo-section bg-neo-bg">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-neo-black/60">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <TiltCard maxTilt={8}>
                    <div className="neo-card overflow-hidden group h-full flex flex-col">
                      <div className="relative overflow-hidden">
                        <img
                          src={product.image || '/placeholder.png'}
                          alt={product.name}
                          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {product.featured && (
                          <div className="absolute top-4 left-4">
                            <NeoBadge variant="danger" className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-current" /> Featured
                            </NeoBadge>
                          </div>
                        )}
                        <div className="absolute top-4 right-4">
                          <NeoBadge>{product.category}</NeoBadge>
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                        <p className="text-sm text-neo-black/70 mb-4 flex-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t-2 border-neo-black/10">
                          <span className="text-2xl font-bold text-neo-orange">
                            {formatPrice(product.price)}
                          </span>
                          <button
                            onClick={() => addToCart(product)}
                            className="neo-button-sm px-4 py-2 text-xs flex items-center gap-2"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="neo-section bg-neo-black text-white">
        <div className="neo-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="neo-subtitle mb-6">Looking for Custom Work?</h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              We create bespoke digital products tailored to your specific needs and brand identity.
            </p>
            <a href="mailto:hello@novadigital.com" className="neo-button bg-neo-orange inline-flex items-center gap-2">
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
