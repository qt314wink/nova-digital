import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search, Compass } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-neo-bg">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist. Browse our popular pages to find what you need." />
      <div className="neo-container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Giant 404 */}
          <motion.div
            className="relative inline-block mb-8"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', damping: 15, delay: 0.1 }}
          >
            <h1 className="text-9xl sm:text-[12rem] font-bold leading-none text-stroke select-none">
              404
            </h1>
            <motion.div
              className="absolute -top-4 -right-4 w-16 h-16 bg-neo-orange neo-border flex items-center justify-center"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <Compass className="w-8 h-8 text-white" />
            </motion.div>
          </motion.div>

          <motion.h2
            className="text-2xl sm:text-3xl font-bold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Page Not Found
          </motion.h2>

          <motion.p
            className="text-neo-black/70 mb-10 max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/" className="neo-button">
              <Home className="w-4 h-4 mr-2" />
              Back Home
            </Link>
            <button onClick={() => window.history.back()} className="neo-button-outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </button>
          </motion.div>

          {/* Suggested Links */}
          <motion.div
            className="mt-16 neo-card p-6 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4 text-sm font-bold uppercase tracking-wider">
              <Search className="w-4 h-4" />
              Popular Pages
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                { label: 'Services', href: '/services' },
                { label: 'Portfolio', href: '/showcase' },
                { label: 'Blog', href: '/blog' },
                { label: 'Store', href: '/store' },
                { label: 'Contact', href: '/contact' },
                { label: 'Careers', href: '/careers' },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-4 py-2 text-sm font-bold neo-border hover:bg-neo-orange hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
