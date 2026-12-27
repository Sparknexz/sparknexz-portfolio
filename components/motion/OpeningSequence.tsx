'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'sparknexz_v2_intro_seen';

/**
 * Lightweight branded opening sequence (~1.0s max).
 * Plays once per browser session, skips for reduced-motion users,
 * and never blocks SSR critical content or causes hydration mismatch.
 */
export default function OpeningSequence() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || shouldReduceMotion) return;

    try {
      const alreadySeen = sessionStorage.getItem(SESSION_KEY);
      if (alreadySeen) return;

      sessionStorage.setItem(SESSION_KEY, '1');
      const raf = window.requestAnimationFrame(() => setVisible(true));

      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 980);

      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[70] bg-void flex items-center justify-center pointer-events-none"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* Thin cyan energy line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: [0, 1, 0.4], opacity: [0, 1, 0] }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="absolute w-48 h-[1px] bg-gradient-to-r from-transparent via-cyan to-transparent"
            />

            {/* Assembling SparkNexz Emblem */}
            <motion.svg
              viewBox="0 0 96 96"
              fill="none"
              className="w-24 h-24"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Orbital Ring draws around emblem */}
              <motion.ellipse
                cx="48"
                cy="48"
                rx="36"
                ry="18"
                transform="rotate(-24 48 48)"
                stroke="#0099FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="185"
                initial={{ strokeDashoffset: 185, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 0.85 }}
                transition={{ duration: 0.55, delay: 0.22, ease: 'easeOut' }}
              />

              {/* Left White Code Bracket */}
              <motion.path
                d="M28 34L14 48L28 62"
                stroke="#F8FAFC"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ x: -12, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Right White Code Bracket */}
              <motion.path
                d="M68 34L82 48L68 62"
                stroke="#F8FAFC"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ x: 12, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Electric Cyan Lightning Bolt */}
              <motion.path
                d="M52 18L33 50H46.5L42 78L64 44H49L52 18Z"
                fill="#00E5FF"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </motion.svg>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
