import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle, AlertCircle, Loader2, Sparkles, ArrowRight, X } from 'lucide-react';

type EmailState = 'idle' | 'loading' | 'success' | 'error';

interface EmailCaptureProps {
  variant?: 'inline' | 'banner' | 'popup' | 'footer';
  title?: string;
  description?: string;
  buttonText?: string;
  tags?: string[];
  onClose?: () => void;
}

export default function EmailCapture({
  variant = 'inline',
  title = 'Join the Newsletter',
  description = 'Get weekly insights on design, technology, and creative strategy.',
  buttonText = 'Subscribe',
  tags = ['Design', 'Strategy', 'Trends'],
  onClose,
}: EmailCaptureProps) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<EmailState>('idle');
  const [interest, setInterest] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setState('error');
      return;
    }
    setState('loading');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setState('success');
    localStorage.setItem('nova_newsletter_subscribed', 'true');
    localStorage.setItem('nova_newsletter_email', email);
    if (interest) localStorage.setItem('nova_newsletter_interest', interest);
    setEmail('');
  };

  const isSubscribed = localStorage.getItem('nova_newsletter_subscribed') === 'true';

  if (isSubscribed && variant !== 'popup') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="neo-card p-6 bg-neo-success/10"
      >
        <div className="flex items-center gap-3">
          <CheckCircle className="w-6 h-6 text-neo-success" />
          <div>
            <p className="font-bold">You're subscribed!</p>
            <p className="text-sm text-neo-black/60">Thanks for joining our newsletter.</p>
          </div>
        </div>
      </motion.div>
    );
  }

  const containerClasses = {
    inline: 'neo-card p-6',
    banner: 'neo-card p-8 bg-neo-orange text-white',
    popup: 'neo-card p-8 bg-white relative',
    footer: 'neo-border p-6 bg-neo-black text-white',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={containerClasses[variant]}
    >
      {onClose && (
        <button onClick={onClose} className="absolute top-4 right-4 p-1 hover:bg-neo-black/10 transition-colors">
          <X className="w-4 h-4" />
        </button>
      )}

      <AnimatePresence mode="wait">
        {state === 'success' ? (
          <motion.div
            key="success"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-4"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <CheckCircle className={`w-12 h-12 mx-auto mb-3 ${variant === 'banner' ? 'text-white' : 'text-neo-success'}`} />
            </motion.div>
            <p className="font-bold text-lg mb-1">Welcome Aboard!</p>
            <p className={`text-sm ${variant === 'banner' ? 'text-white/80' : 'text-neo-black/60'}`}>
              Check your inbox for a confirmation email.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className={`w-5 h-5 ${variant === 'banner' || variant === 'footer' ? 'text-neo-orange' : 'text-neo-orange'}`} />
              <h3 className={`font-bold ${variant === 'banner' ? 'text-white' : ''}`}>{title}</h3>
            </div>
            <p className={`text-sm mb-4 ${variant === 'banner' ? 'text-white/80' : variant === 'footer' ? 'text-white/70' : 'text-neo-black/60'}`}>
              {description}
            </p>

            {/* Interest tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setInterest(interest === tag ? null : tag)}
                  className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border-2 transition-all ${
                    interest === tag
                      ? 'bg-neo-orange text-white border-neo-orange'
                      : variant === 'banner'
                        ? 'border-white/30 text-white hover:border-white'
                        : variant === 'footer'
                          ? 'border-white/20 text-white/70 hover:border-white/50'
                          : 'border-neo-black text-neo-black hover:border-neo-orange'
                  }`}
                >
                  {interest === tag && <CheckCircle className="w-3 h-3 inline mr-1" />}
                  {tag}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="flex gap-2">
              <div className="flex-1 relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${variant === 'banner' || variant === 'footer' ? 'text-white/40' : 'text-neo-black/40'}`} />
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setState('idle'); }}
                  className={`w-full pl-10 pr-4 py-3 font-medium text-sm border-3 border-neo-black focus:outline-none transition-all ${
                    variant === 'banner'
                      ? 'bg-white/10 text-white placeholder-white/50 focus:bg-white/20'
                      : variant === 'footer'
                        ? 'bg-white/10 text-white placeholder-white/50 focus:bg-white/20'
                        : 'bg-white text-neo-black placeholder-neo-black/40'
                  } ${state === 'error' ? 'border-neo-danger' : ''}`}
                  style={{ boxShadow: variant === 'banner' || variant === 'footer' ? 'none' : '3px 3px 0px 0px #1A1A2E' }}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={state === 'loading'}
                className={`px-6 py-3 font-bold text-sm uppercase tracking-wider border-3 border-neo-black transition-all flex items-center gap-2 ${
                  variant === 'banner'
                    ? 'bg-white text-neo-black hover:shadow-neo-hover'
                    : variant === 'footer'
                      ? 'bg-neo-orange text-white hover:shadow-neo-hover'
                      : 'bg-neo-orange text-white hover:shadow-neo-hover'
                } ${state === 'loading' ? 'opacity-70' : ''}`}
                style={{ boxShadow: '4px 4px 0px 0px #1A1A2E' }}
              >
                {state === 'loading' ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {buttonText}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {state === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-1 text-xs text-neo-danger mt-2"
              >
                <AlertCircle className="w-3 h-3" />
                Please enter a valid email address.
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
