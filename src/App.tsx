import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/layout/ScrollProgress';
import CartDrawer from './components/layout/CartDrawer';
import ExitIntentPopup from './components/ExitIntentPopup';

import GuidedTour from './components/GuidedTour';
import Home from './pages/Home';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import BlogDashboard from './pages/BlogDashboard';
import Store from './pages/Store';
import Checkout from './pages/Checkout';
import Showcase from './pages/Showcase';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Team from './pages/Team';
import Careers from './pages/Careers';
import NotFound from './pages/NotFound';
import MeridianFinance from './pages/demos/MeridianFinance';
import AuraWellness from './pages/demos/AuraWellness';
import PixelGames from './pages/demos/PixelGames';
import GreenLeaf from './pages/demos/GreenLeaf';
import SoundWave from './pages/demos/SoundWave';
import MedConnect from './pages/demos/MedConnect';

function PageTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navigation />
      <CartDrawer />
      <ExitIntentPopup />
      <GuidedTour />
      <main className="flex-1 pt-20">
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/blog/dashboard" element={<BlogDashboard />} />
            <Route path="/store" element={<Store />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/showcase" element={<Showcase />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services" element={<Services />} />
            <Route path="/team" element={<Team />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/demo/meridian" element={<MeridianFinance />} />
            <Route path="/demo/aura" element={<AuraWellness />} />
            <Route path="/demo/pixel" element={<PixelGames />} />
            <Route path="/demo/greenleaf" element={<GreenLeaf />} />
            <Route path="/demo/soundwave" element={<SoundWave />} />
            <Route path="/demo/medconnect" element={<MedConnect />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
