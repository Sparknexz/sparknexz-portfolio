'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

/**
 * Subtle non-blocking page transition sweep on route changes.
 * Skips initial mount (handled by homepage OpeningSequence) and reduced-motion.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const isFirstMount = useRef(true);
  const [sweeping, setSweeping] = useState(false);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    if (shouldReduceMotion) return;

    const raf = window.requestAnimationFrame(() => setSweeping(true));
    const timer = window.setTimeout(() => setSweeping(false), 380);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [pathname, shouldReduceMotion]);

  return (
    <>
      <AnimatePresence>
        {sweeping && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[65] pointer-events-none bg-void"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              className="h-[2px] w-full bg-gradient-to-r from-electric via-cyan to-transparent origin-left"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={shouldReduceMotion ? false : { opacity: 0.92, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
