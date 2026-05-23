import { motion, AnimatePresence } from 'framer-motion';
import { Gift } from 'lucide-react';
import { useExitIntent } from '../hooks/useExitIntent';
import EmailCapture from './EmailCapture';

export default function ExitIntentPopup() {
  const { isTriggered, isDismissed, dismiss } = useExitIntent(10, 60000);

  if (isDismissed || !isTriggered) return null;

  return (
    <AnimatePresence>
      {isTriggered && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neo-black/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismiss}
        >
          <motion.div
            className="relative w-full max-w-lg"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Floating gift icon */}
            <motion.div
              className="absolute -top-6 left-1/2 -translate-x-1/2 z-10"
              animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <div className="w-14 h-14 bg-neo-orange neo-border flex items-center justify-center">
                <Gift className="w-7 h-7 text-white" />
              </div>
            </motion.div>

            <EmailCapture
              variant="popup"
              title="Wait! Don't Leave Empty-Handed"
              description="Subscribe now and get our FREE 'Design Systems Handbook' + 20% off your first project consultation."
              buttonText="Claim My Gift"
              tags={['Design Systems', 'UX Strategy', 'Brand Identity']}
              onClose={dismiss}
            />

            {/* Urgency badge */}
            <motion.div
              className="absolute -bottom-3 right-6 bg-neo-danger text-white px-4 py-1 text-xs font-bold uppercase tracking-wider neo-border"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              Limited Time
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
