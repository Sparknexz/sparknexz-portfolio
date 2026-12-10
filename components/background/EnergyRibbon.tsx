import React from 'react';

interface EnergyRibbonProps {
  variant?: 'hero-flow' | 'manifesto' | 'convergence';
  className?: string;
}

/**
 * Flowing cyan & electric-blue orbital/energy ribbon SVG layer.
 * Non-blocking and hardware-accelerated.
 */
export default function EnergyRibbon({
  variant = 'manifesto',
  className = '',
}: EnergyRibbonProps) {
  if (variant === 'convergence') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        className={`pointer-events-none w-full h-full opacity-55 ${className}`}
      >
        <path
          d="M-60 60 C 260 120, 420 210, 600 210 C 780 210, 940 120, 1260 60"
          stroke="url(#ribbonCyan)"
          strokeWidth="1.5"
        />
        <path
          d="M-60 360 C 260 300, 420 210, 600 210 C 780 210, 940 300, 1260 360"
          stroke="url(#ribbonElectric)"
          strokeWidth="1.25"
        />
        <defs>
          <linearGradient id="ribbonCyan" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00E5FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#00E5FF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonElectric" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0099FF" stopOpacity="0" />
            <stop offset="0.5" stopColor="#0099FF" stopOpacity="0.7" />
            <stop offset="1" stopColor="#0099FF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 360"
      fill="none"
      className={`pointer-events-none w-full h-full opacity-40 ${className}`}
    >
      <path
        d="M-100 250 C 260 80, 620 310, 980 140 C 1200 40, 1380 120, 1540 90"
        stroke="url(#flowGrad1)"
        strokeWidth="1.5"
      />
      <path
        d="M-100 120 C 320 280, 740 40, 1120 220 C 1300 300, 1440 240, 1540 210"
        stroke="url(#flowGrad2)"
        strokeWidth="1.1"
      />
      <defs>
        <linearGradient id="flowGrad1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" stopOpacity="0" />
          <stop offset="0.35" stopColor="#00E5FF" stopOpacity="0.6" />
          <stop offset="0.75" stopColor="#0099FF" stopOpacity="0.4" />
          <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="flowGrad2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0099FF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#0099FF" stopOpacity="0.45" />
          <stop offset="1" stopColor="#00E5FF" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
