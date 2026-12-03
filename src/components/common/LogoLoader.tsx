import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { prefersReducedMotion } from '@/lib/format';

export function LogoLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion()) return false;
    return !sessionStorage.getItem('sunleaf_loader_seen');
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('sunleaf_loader_seen', '1');
    }, 950);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-cream"
        >
          <div className="sun-glow absolute h-72 w-72 rounded-full pointer-events-none" />
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center gap-3 text-center"
          >
            <BrandLogo size="lg" />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-ink/70">
              Be Delicious Every Moment
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
