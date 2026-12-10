'use client';

import React from 'react';
import ParticleField from '@/components/background/ParticleField';
import ScrollBackgroundController from '@/components/background/ScrollBackgroundController';

/**
 * Shared global ambient background ("Connected Digital Universe").
 * Fixed, non-blocking backdrop that shifts lighting depth as the user scrolls.
 */
export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void"
    >
      <ScrollBackgroundController />

      {/* Scroll-interpolated volumetric lighting layer */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle 680px at 50% var(--bg-glow-y, 28%), rgba(0, 229, 255, var(--bg-cyan-alpha, 0.07)), rgba(0, 153, 255, 0.03) 45%, transparent 75%)',
        }}
      />

      {/* Deep midnight navy horizon wash */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,7,18,0.4)_0%,rgba(8,21,37,0.35)_50%,rgba(3,7,18,0.85)_100%)]" />

      {/* Shared ambient particle canvas */}
      <ParticleField density={34} />
    </div>
  );
}
