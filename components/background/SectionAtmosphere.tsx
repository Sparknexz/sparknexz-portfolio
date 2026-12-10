import React from 'react';
import EnergyRibbon from '@/components/background/EnergyRibbon';

export type AtmosphereVariant =
  | 'manifesto'
  | 'capabilities'
  | 'showroom'
  | 'engineering'
  | 'academy'
  | 'convergence';

/**
 * Section-specific atmospheric environment layer.
 * Gives each chapter a distinct visual atmosphere while preserving high text contrast.
 */
export default function SectionAtmosphere({
  variant,
}: {
  variant: AtmosphereVariant;
}) {
  if (variant === 'manifesto') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_50%,rgba(8,21,37,0.75),transparent_75%)]" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-72">
          <EnergyRibbon variant="manifesto" />
        </div>
      </div>
    );
  }

  if (variant === 'capabilities') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-navy/55 to-void" />
        <div className="absolute -right-24 top-1/4 w-[480px] h-[480px] rounded-full bg-electric/10 blur-[140px]" />
        <div className="absolute -left-24 bottom-1/4 w-[420px] h-[420px] rounded-full bg-cyan/8 blur-[140px]" />
        {/* Subtle technical pathway lines */}
        <svg viewBox="0 0 1200 600" fill="none" className="absolute inset-0 w-full h-full opacity-25">
          <path d="M0 140 H360 L430 210 H1200" stroke="rgba(0,229,255,0.22)" strokeWidth="1" />
          <path d="M0 460 H740 L810 390 H1200" stroke="rgba(0,153,255,0.22)" strokeWidth="1" />
          <circle cx="430" cy="210" r="3" fill="#00E5FF" />
          <circle cx="810" cy="390" r="3" fill="#0099FF" />
        </svg>
      </div>
    );
  }

  if (variant === 'showroom') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Studio spotlight beams */}
        <div className="absolute top-0 left-1/3 w-[560px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(248,250,252,0.06),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-0 right-1/4 w-[520px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,229,255,0.08),transparent_65%)] blur-2xl" />
      </div>
    );
  }

  if (variant === 'engineering') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-navy/65 to-void" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] rounded-full bg-electric/10 blur-[150px]" />
      </div>
    );
  }

  if (variant === 'academy') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-void via-navy/45 to-void" />
        <div className="absolute top-16 left-12 font-mono text-[11px] text-cyan/10 select-none hidden xl:block">
          {`const build = async () => { await verifyMerkleProof(); };`}
        </div>
        <div className="absolute bottom-20 right-16 w-[460px] h-[460px] rounded-full bg-cyan/8 blur-[150px]" />
      </div>
    );
  }

  // convergence
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(0,229,255,0.12),rgba(8,21,37,0.4)_45%,transparent_72%)]" />
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[380px]">
        <EnergyRibbon variant="convergence" />
      </div>
    </div>
  );
}
