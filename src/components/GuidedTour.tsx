import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, X, MapPin, Sparkles } from 'lucide-react';

interface TourStep {
  target: string;
  title: string;
  description: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

const tourSteps: TourStep[] = [
  {
    target: 'header',
    title: 'Welcome to NOVA',
    description: 'Your creative journey starts here. Let us show you around the key features.',
    position: 'bottom',
  },
  {
    target: 'nav-services',
    title: 'Our Services',
    description: 'Explore our full range of design, development, and strategy services.',
    position: 'bottom',
  },
  {
    target: 'nav-showcase',
    title: 'Portfolio',
    description: 'See our recent work and the results we have delivered for clients.',
    position: 'bottom',
  },
  {
    target: 'nav-store',
    title: 'Digital Store',
    description: 'Browse premium digital products and templates for your projects.',
    position: 'bottom',
  },
  {
    target: 'nav-blog',
    title: 'Blog & Insights',
    description: 'Read articles on design trends, tutorials, and industry insights.',
    position: 'bottom',
  },
  {
    target: 'nav-contact',
    title: 'Get in Touch',
    description: 'Ready to start a project? Reach out and we will get back to you within 24 hours.',
    position: 'bottom',
  },
];

export default function GuidedTour() {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);

  useEffect(() => {
    const hasSeenTour = localStorage.getItem('nova_tour_completed');
    if (!hasSeenTour) {
      const timer = setTimeout(() => setIsActive(true), 2000);
      return () => clearTimeout(timer);
    }

    // Listen for manual restart
    const handleRestart = () => {
      localStorage.removeItem('nova_tour_completed');
      setIsActive(true);
      setCurrentStep(0);
    };
    window.addEventListener('nova-restart-tour', handleRestart);
    return () => window.removeEventListener('nova-restart-tour', handleRestart);
  }, []);

  const updateTarget = useCallback(() => {
    if (!isActive) return;
    const step = tourSteps[currentStep];
    const element = document.querySelector(`[data-tour="${step.target}"]`);
    if (element) {
      setTargetRect(element.getBoundingClientRect());
    }
  }, [isActive, currentStep]);

  useEffect(() => {
    updateTarget();
    window.addEventListener('resize', updateTarget);
    window.addEventListener('scroll', updateTarget);
    return () => {
      window.removeEventListener('resize', updateTarget);
      window.removeEventListener('scroll', updateTarget);
    };
  }, [updateTarget]);

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeTour();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeTour = () => {
    localStorage.setItem('nova_tour_completed', 'true');
    setIsActive(false);
    setCurrentStep(0);
  };

  const skipTour = () => {
    localStorage.setItem('nova_tour_completed', 'true');
    setIsActive(false);
  };

  if (!isActive || !targetRect) return null;

  const step = tourSteps[currentStep];
  const progress = ((currentStep + 1) / tourSteps.length) * 100;

  // Calculate tooltip position
  const tooltipStyle: React.CSSProperties = {
    position: 'fixed',
    zIndex: 100,
  };

  switch (step.position) {
    case 'bottom':
      tooltipStyle.top = targetRect.bottom + 16;
      tooltipStyle.left = Math.min(targetRect.left + targetRect.width / 2 - 150, window.innerWidth - 340);
      break;
    case 'top':
      tooltipStyle.bottom = window.innerHeight - targetRect.top + 16;
      tooltipStyle.left = Math.min(targetRect.left + targetRect.width / 2 - 150, window.innerWidth - 340);
      break;
    default:
      tooltipStyle.top = targetRect.bottom + 16;
      tooltipStyle.left = Math.min(targetRect.left, window.innerWidth - 340);
  }

  // Ensure tooltip stays in viewport
  if (tooltipStyle.left && tooltipStyle.left < 16) tooltipStyle.left = 16;

  return (
    <AnimatePresence>
      {isActive && (
        <>
          {/* Overlay with spotlight */}
          <motion.div
            className="fixed inset-0 z-50 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Dark overlay with cutout */}
            <svg className="absolute inset-0 w-full h-full">
              <defs>
                <mask id="tour-mask">
                  <rect width="100%" height="100%" fill="white" />
                  <motion.rect
                    x={targetRect.left - 8}
                    y={targetRect.top - 8}
                    width={targetRect.width + 16}
                    height={targetRect.height + 16}
                    rx={8}
                    fill="black"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </mask>
              </defs>
              <rect width="100%" height="100%" fill="rgba(26, 26, 46, 0.7)" mask="url(#tour-mask)" />
            </svg>

            {/* Highlight border around target */}
            <motion.div
              className="absolute border-3 border-neo-orange pointer-events-none"
              style={{
                left: targetRect.left - 4,
                top: targetRect.top - 4,
                width: targetRect.width + 8,
                height: targetRect.height + 8,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            />
          </motion.div>

          {/* Tooltip */}
          <motion.div
            className="fixed z-[60] w-80 neo-card bg-white p-6"
            style={tooltipStyle}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Progress bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-neo-black/10">
              <motion.div
                className="h-full bg-neo-orange"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>

            {/* Close */}
            <button
              onClick={skipTour}
              className="absolute top-3 right-3 p-1 hover:bg-neo-black/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Content */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-neo-orange neo-border flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-neo-black/50">
                Step {currentStep + 1} of {tourSteps.length}
              </span>
            </div>

            <h3 className="text-lg font-bold mb-2">{step.title}</h3>
            <p className="text-sm text-neo-black/70 mb-6">{step.description}</p>

            {/* Actions */}
            <div className="flex items-center justify-between">
              <button
                onClick={handlePrev}
                disabled={currentStep === 0}
                className={`flex items-center gap-1 text-sm font-bold transition-all ${
                  currentStep === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:text-neo-orange'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>

              <button
                onClick={handleNext}
                className="neo-button text-xs py-2 px-4 flex items-center gap-1"
              >
                {currentStep === tourSteps.length - 1 ? (
                  <>
                    <Sparkles className="w-3 h-3" />
                    Finish
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-3 h-3" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
