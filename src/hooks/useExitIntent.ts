import { useEffect, useRef, useState, useCallback } from 'react';

export function useExitIntent(threshold = 10, cooldown = 60000) {
  const [isTriggered, setIsTriggered] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const lastTrigger = useRef<number>(0);
  const hasShown = useRef(false);

  const dismiss = useCallback(() => {
    setIsTriggered(false);
    setIsDismissed(true);
    sessionStorage.setItem('exitIntentDismissed', 'true');
  }, []);

  const reset = useCallback(() => {
    setIsTriggered(false);
    setIsDismissed(false);
    hasShown.current = false;
    sessionStorage.removeItem('exitIntentDismissed');
  }, []);

  useEffect(() => {
    const dismissed = sessionStorage.getItem('exitIntentDismissed');
    if (dismissed === 'true') {
      setIsDismissed(true);
      return;
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= threshold && !hasShown.current) {
        const now = Date.now();
        if (now - lastTrigger.current > cooldown) {
          lastTrigger.current = now;
          hasShown.current = true;
          setIsTriggered(true);
        }
      }
    };

    // Also trigger on scroll attempt to leave (mobile)
    let scrollStart = 0;
    const handleTouchStart = (e: TouchEvent) => {
      scrollStart = e.touches[0].clientY;
    };
    const handleTouchMove = (e: TouchEvent) => {
      const scrollEnd = e.touches[0].clientY;
      if (scrollEnd > scrollStart + 100 && window.scrollY <= 0 && !hasShown.current) {
        const now = Date.now();
        if (now - lastTrigger.current > cooldown) {
          lastTrigger.current = now;
          hasShown.current = true;
          setIsTriggered(true);
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, [threshold, cooldown]);

  return { isTriggered, isDismissed, dismiss, reset };
}
