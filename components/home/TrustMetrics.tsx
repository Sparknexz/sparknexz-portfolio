import React from 'react';
import { ShieldCheck, Globe, Code2 } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';

const verifiedFacts = [
  {
    icon: ShieldCheck,
    label: 'MSME REGISTERED',
    value: 'UDYAM-TN-07-0162855',
    detail: 'Registered Micro Enterprise under Government of India (NIC 62011 & 62012).',
  },
  {
    icon: Globe,
    label: 'LIVE CLIENT DEPLOYMENTS',
    value: 'Production Verified',
    detail: 'yuvaspetcare.in and yuvanaturals.vercel.app running live for real businesses.',
  },
  {
    icon: Code2,
    label: 'DIRECT ENGINEERING',
    value: 'Erode, Tamil Nadu',
    detail: 'Direct founder communication, transparent milestone pricing, and clean IP handover.',
  },
];

export default function TrustMetrics() {
  return (
    <section className="py-16 sm:py-24 border-y border-subtle bg-navy/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 sm:mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
              08 / VERIFIED CREDENTIALS
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-ink tracking-tight mt-2">
              Built on verifiable delivery.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {verifiedFacts.map((fact, idx) => {
            const Icon = fact.icon;
            return (
              <Reveal key={fact.label} delay={idx * 0.08}>
                <div className="h-full rounded-2xl bg-void/70 border border-subtle p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{fact.label}</span>
                  </div>
                  <p className="font-display font-semibold text-xl sm:text-2xl text-ink mt-3">
                    {fact.value}
                  </p>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {fact.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
