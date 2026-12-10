'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const evolutionSteps = [
  {
    num: '01',
    label: 'Idea',
    detail: 'Business objective, user problem, and conversion scope.',
  },
  {
    num: '02',
    label: 'Wireframe',
    detail: 'Information hierarchy, spatial rhythm, and responsive flow.',
  },
  {
    num: '03',
    label: 'Designed Interface',
    detail: 'Editorial typography, contrast, and tactile motion states.',
  },
  {
    num: '04',
    label: 'Architecture',
    detail: 'Frontend, API, and database layers wired with validation.',
  },
  {
    num: '05',
    label: 'Finished Product',
    detail: 'Live domain deployment, SSL, SEO, and clean IP handover.',
  },
];

function EngineeringStageVisual({ activeStep }: { activeStep: number }) {
  return (
    <div className="relative rounded-2xl bg-void/90 border border-subtle p-6 sm:p-8 min-h-[300px] sm:min-h-[340px] flex flex-col justify-between overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between border-b border-subtle pb-3.5 font-mono text-[11px]">
        <span className="text-cyan">
          {evolutionSteps[activeStep].num} {'//'} {evolutionSteps[activeStep].label.toUpperCase()}
        </span>
        <span className="text-muted">REVERSIBLE TIMELINE</span>
      </div>

      <AnimatePresence mode="wait">
        {activeStep === 0 && (
          <motion.div
            key="eng-0"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="my-auto grid grid-cols-12 gap-6 items-center py-4"
          >
            <div className="col-span-12 md:col-span-5 space-y-2">
              <p className="font-display font-semibold text-2xl text-ink">
                Define the core problem first.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {evolutionSteps[0].detail}
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 flex items-center justify-center gap-4">
              {['User Need', 'Scope', 'Outcome'].map((node, i) => (
                <React.Fragment key={node}>
                  <div className="px-4 py-3 rounded-xl bg-navy border border-cyan/35 font-mono text-xs text-ink">
                    {node}
                  </div>
                  {i < 2 && <span className="w-8 h-[1px] bg-cyan/60" aria-hidden="true" />}
                </React.Fragment>
              ))}
            </div>
          </motion.div>
        )}

        {activeStep === 1 && (
          <motion.div
            key="eng-1"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="my-auto grid grid-cols-12 gap-6 items-center py-4"
          >
            <div className="col-span-12 md:col-span-5 space-y-2">
              <p className="font-display font-semibold text-2xl text-ink">
                Structural wireframe grid.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {evolutionSteps[1].detail}
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 rounded-xl border border-dashed border-cyan/40 bg-navy/40 p-5 space-y-3">
              <div className="flex justify-between border-b border-dashed border-white/15 pb-2">
                <div className="w-24 h-2.5 border border-white/30 rounded-sm" />
                <div className="w-16 h-2.5 border border-cyan/40 rounded-sm" />
              </div>
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 h-20 border border-dashed border-white/25 rounded-sm" />
                <div className="col-span-5 h-20 border border-dashed border-cyan/35 rounded-sm" />
              </div>
            </div>
          </motion.div>
        )}

        {activeStep === 2 && (
          <motion.div
            key="eng-2"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="my-auto grid grid-cols-12 gap-6 items-center py-4"
          >
            <div className="col-span-12 md:col-span-5 space-y-2">
              <p className="font-display font-semibold text-2xl text-ink">
                Layered visual interface.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {evolutionSteps[2].detail}
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 rounded-xl bg-navy border border-cyan/35 p-5 space-y-3 shadow-xl">
              <div className="flex justify-between items-center">
                <div className="w-20 h-2.5 rounded bg-ink/85" />
                <div className="w-16 h-5 rounded-full bg-cyan" />
              </div>
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 space-y-2">
                  <div className="h-3.5 w-full rounded bg-ink/90" />
                  <div className="h-3.5 w-3/4 rounded bg-ink/60" />
                  <div className="h-6 w-24 rounded-full bg-cyan/20 border border-cyan/50 mt-2" />
                </div>
                <div className="col-span-5 h-20 rounded-lg bg-gradient-to-br from-electric/35 to-cyan/25 border border-cyan/40" />
              </div>
            </div>
          </motion.div>
        )}

        {activeStep === 3 && (
          <motion.div
            key="eng-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="my-auto grid grid-cols-12 gap-6 items-center py-4"
          >
            <div className="col-span-12 md:col-span-5 space-y-2">
              <p className="font-display font-semibold text-2xl text-ink">
                Full-stack data &amp; API flow.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {evolutionSteps[3].detail}
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 grid grid-cols-3 gap-3 font-mono text-xs">
              <div className="rounded-xl bg-navy border border-cyan/40 p-4">
                <span className="text-cyan block text-[10px]">FRONTEND</span>
                <span className="text-ink font-semibold mt-1 block">Next.js App</span>
                <span className="text-muted text-[10px] mt-1 block">SSR + Motion</span>
              </div>
              <div className="rounded-xl bg-navy border border-electric/40 p-4">
                <span className="text-electric block text-[10px]">API LAYER</span>
                <span className="text-ink font-semibold mt-1 block">Node / Python</span>
                <span className="text-muted text-[10px] mt-1 block">Auth &amp; Webhooks</span>
              </div>
              <div className="rounded-xl bg-navy border border-success/40 p-4">
                <span className="text-success block text-[10px]">DATABASE</span>
                <span className="text-ink font-semibold mt-1 block">SQL / NoSQL</span>
                <span className="text-muted text-[10px] mt-1 block">Indexed Schema</span>
              </div>
            </div>
          </motion.div>
        )}

        {activeStep === 4 && (
          <motion.div
            key="eng-4"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="my-auto grid grid-cols-12 gap-6 items-center py-4"
          >
            <div className="col-span-12 md:col-span-5 space-y-2">
              <p className="font-display font-semibold text-2xl text-ink">
                Shipped &amp; production-ready.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                {evolutionSteps[4].detail}
              </p>
            </div>
            <div className="col-span-12 md:col-span-7 rounded-xl bg-navy border border-success/40 p-5 space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="text-ink">https://your-product.in</span>
                <span className="text-success">● 200 LIVE</span>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-[10px]">
                <div className="p-2.5 rounded bg-void border border-subtle text-ink/90">HTTPS SSL</div>
                <div className="p-2.5 rounded bg-void border border-subtle text-ink/90">SEO Metadata</div>
                <div className="p-2.5 rounded bg-void border border-subtle text-cyan">100% IP</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between pt-3 border-t border-subtle font-mono text-[10px] text-muted">
        <span>SPARKNEXZ ENGINEERING PIPELINE</span>
        <span>0{activeStep + 1} / 05</span>
      </div>
    </div>
  );
}

export default function EngineeringStory() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: '+=2200',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const idx = Math.min(
            Math.floor(self.progress * evolutionSteps.length),
            evolutionSteps.length - 1
          );
          setActiveStep((prev) => (prev !== idx ? idx : prev));
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="engineering" className="relative border-t border-subtle overflow-hidden">
      <SectionAtmosphere variant="engineering" />

      {/* Desktop Pinned 5-Stage Reversible Timeline */}
      <div
        ref={triggerRef}
        className="hidden lg:flex relative z-10 min-h-[100svh] items-center max-w-7xl mx-auto px-8 py-20"
      >
        <div className="w-full space-y-10">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
                CHAPTER 05 / ENGINEERING IN MOTION
              </span>
              <h2 className="font-display font-bold text-4xl xl:text-5xl text-ink tracking-tight mt-2">
                Idea to finished product.
              </h2>
            </div>
            <span className="font-mono text-xs text-muted">
              STATE 0{activeStep + 1} / 05
            </span>
          </div>

          <div className="relative pt-2">
            <div className="h-[1px] w-full bg-subtle overflow-hidden">
              <div
                ref={progressRef}
                className="h-full bg-cyan origin-left"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>

            <div className="grid grid-cols-5 gap-6 mt-6">
              {evolutionSteps.map((step, idx) => {
                const isReached = idx <= activeStep;
                const isCurrent = idx === activeStep;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`text-left transition-opacity duration-300 ${
                      isReached ? 'opacity-100' : 'opacity-35 hover:opacity-70'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs ${
                        isCurrent ? 'text-cyan font-bold' : 'text-muted'
                      }`}
                    >
                      {step.num}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-ink mt-1">
                      {step.label}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>

          <EngineeringStageVisual activeStep={activeStep} />
        </div>
      </div>

      {/* Mobile Non-Pinned Stack */}
      <div className="lg:hidden relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 space-y-8">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
            CHAPTER 05 / ENGINEERING IN MOTION
          </span>
          <h2 className="font-display font-bold text-3xl text-ink tracking-tight mt-2">
            Idea to finished product.
          </h2>
        </div>

        <div className="space-y-6 border-l border-subtle pl-5">
          {evolutionSteps.map((step) => (
            <div key={step.num}>
              <span className="font-mono text-xs text-cyan">{step.num}</span>
              <h3 className="font-display font-semibold text-xl text-ink mt-1">{step.label}</h3>
              <p className="text-sm text-muted mt-1">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
