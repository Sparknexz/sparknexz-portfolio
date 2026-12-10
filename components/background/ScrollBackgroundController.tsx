'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Drives global ambient lighting CSS custom properties from scroll progress
 * with zero React re-renders.
 */
export default function ScrollBackgroundController() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const root = document.documentElement;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          const glowY = 22 + Math.sin(p * Math.PI) * 46;
          const alpha = 0.05 + Math.sin(p * Math.PI * 2) * 0.035;
          root.style.setProperty('--bg-glow-y', `${glowY.toFixed(1)}%`);
          root.style.setProperty('--bg-cyan-alpha', `${Math.max(0.03, alpha).toFixed(3)}`);
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}
