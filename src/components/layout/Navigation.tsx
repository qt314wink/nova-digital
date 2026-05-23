import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Showcase', href: '/showcase' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Store', href: '/store' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { totalItems, setIsOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-neo-surface/95 backdrop-blur-sm' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      >
        <nav className="neo-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-neo-orange neo-border flex items-center justify-center group-hover:shadow-neo-hover transition-all">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight hidden sm:block">
                NOVA<span className="text-neo-orange">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1" data-tour="header">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  data-tour={item.href === '/services' ? 'nav-services' : item.href === '/showcase' ? 'nav-showcase' : item.href === '/store' ? 'nav-store' : item.href === '/blog' ? 'nav-blog' : item.href === '/contact' ? 'nav-contact' : undefined}
                  className={`relative px-4 py-2 text-sm font-bold uppercase tracking-wider transition-all ${
                    location.pathname === item.href
                      ? 'text-neo-orange'
                      : 'text-neo-black hover:text-neo-orange'
                  }`}
                >
                  {item.label}
                  {location.pathname === item.href && (
                    <motion.div
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-neo-orange"
                      layoutId="navIndicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 neo-border bg-neo-surface hover:shadow-neo-hover transition-all"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <motion.span
                    className="absolute -top-2 -right-2 w-6 h-6 bg-neo-orange text-white text-xs font-bold flex items-center justify-center neo-border"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    key={totalItems}
                  >
                    {totalItems}
                  </motion.span>
                )}
              </button>

              <button
                className="lg:hidden p-2 neo-border bg-neo-surface hover:shadow-neo-hover transition-all"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-30 bg-neo-surface pt-20"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col p-6 gap-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={item.href}
                    className={`block py-4 text-2xl font-bold uppercase tracking-wider neo-border px-6 mb-2 ${
                      location.pathname === item.href
                        ? 'bg-neo-orange text-white'
                        : 'bg-neo-surface hover:bg-neo-black/5'
                    }`}
                    style={{ boxShadow: '4px 4px 0px 0px #1A1A2E' }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
