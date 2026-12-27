'use client';

import React, { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';

const ParticleField = dynamic(
  () => import('@/components/background/ParticleField'),
  { ssr: false }
);

function subscribeDesktopMotion(callback: () => void) {
  window.addEventListener('resize', callback);
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => {
    window.removeEventListener('resize', callback);
    mq.removeEventListener('change', callback);
  };
}

function getDesktopMotionSnapshot() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !prefersReduced && window.innerWidth >= 768;
}

/**
 * Shared global ambient background.
 * Renders lightweight CSS radial depth everywhere and mounts the canvas
 * particle field only on desktop devices with motion enabled.
 */
export default function AmbientBackground() {
  const showParticles = useSyncExternalStore(
    subscribeDesktopMotion,
    getDesktopMotionSnapshot,
    () => false
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-void"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 680px at 50% 24%, rgba(0, 217, 255, 0.06), rgba(139, 92, 246, 0.03) 45%, transparent 75%)',
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,15,30,0.4)_0%,rgba(8,15,30,0.75)_60%,rgba(8,15,30,0.95)_100%)]" />
      {showParticles && <ParticleField density={26} />}
    </div>
  );
}
