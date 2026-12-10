'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';

interface ServicesBentoProps {
  onPrefillBrief: (category: string) => void;
}

function BrowserAssembleVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-44 sm:h-48 rounded-xl bg-void/90 border border-subtle p-3.5 overflow-hidden flex flex-col justify-between">
      {/* Top chrome */}
      <div className="flex items-center justify-between border-b border-subtle pb-2">
        <div className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-white/20" />
          <span className="w-2 h-2 rounded-full bg-cyan/70" />
        </div>
        <span className="font-mono text-[10px] text-muted">responsive-storefront.tsx</span>
      </div>
      {/* Assembling grid components */}
      <div className="grid grid-cols-12 gap-2.5 mt-2.5 flex-1">
        <motion.div
          animate={reduce ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="col-span-7 rounded-lg bg-surface border border-subtle p-2.5 flex flex-col justify-between"
        >
          <div className="w-12 h-1.5 rounded bg-cyan/70" />
          <div className="space-y-1.5">
            <div className="w-full h-2 rounded bg-white/15" />
            <div className="w-3/4 h-2 rounded bg-white/10" />
          </div>
          <div className="w-16 h-4 rounded bg-cyan/20 border border-cyan/40" />
        </motion.div>
        <div className="col-span-5 grid grid-rows-2 gap-2">
          <div className="rounded-lg bg-navy border border-subtle p-2 flex items-center justify-between">
            <span className="w-8 h-1.5 rounded bg-white/20" />
            <span className="w-3 h-3 rounded bg-electric/40" />
          </div>
          <div className="rounded-lg bg-navy border border-subtle p-2 flex items-center justify-between">
            <span className="w-10 h-1.5 rounded bg-white/20" />
            <span className="w-3 h-3 rounded bg-success/50" />
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardLayersVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-44 sm:h-48 rounded-xl bg-void/90 border border-subtle p-3.5 overflow-hidden flex gap-2.5">
      {/* Sidebar */}
      <div className="w-12 rounded-lg bg-navy border border-subtle p-2 flex flex-col gap-2">
        <div className="w-full aspect-square rounded bg-cyan/25 border border-cyan/40" />
        <div className="w-full h-1.5 rounded bg-white/15" />
        <div className="w-3/4 h-1.5 rounded bg-white/10" />
        <div className="w-full h-1.5 rounded bg-white/10" />
      </div>
      {/* Animated layered panels */}
      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center justify-between rounded-lg bg-surface border border-subtle px-3 py-2">
          <span className="font-mono text-[10px] text-cyan">ROLE_GUARD // API</span>
          <span className="w-2 h-2 rounded-full bg-success" />
        </div>
        <div className="flex-1 grid grid-cols-2 gap-2">
          <motion.div
            animate={reduce ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-lg bg-navy border border-subtle p-2.5 flex flex-col justify-between"
          >
            <span className="font-mono text-[9px] text-muted">WORKFLOW</span>
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-electric/60" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
          </motion.div>
          <motion.div
            animate={reduce ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-lg bg-surface border border-subtle p-2.5 flex flex-col justify-between"
          >
            <span className="font-mono text-[9px] text-muted">DATABASE</span>
            <div className="space-y-1">
              <div className="h-1.5 w-4/5 rounded bg-cyan/60" />
              <div className="h-1.5 w-1/2 rounded bg-white/15" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function BookingWorkflowVisual() {
  const reduce = useReducedMotion();
  const steps = ['Slot Pick', 'WhatsApp Ping', 'Confirmed'];
  return (
    <div className="relative h-44 sm:h-48 rounded-xl bg-void/90 border border-subtle p-4 overflow-hidden flex flex-col justify-between">
      <div className="flex items-center justify-between font-mono text-[10px] text-muted">
        <span>BOOKING PIPELINE</span>
        <span className="text-success">AUTOMATED</span>
      </div>
      <div className="flex items-center justify-between gap-2 my-auto">
        {steps.map((step, i) => (
          <React.Fragment key={step}>
            <motion.div
              animate={
                reduce
                  ? undefined
                  : { borderColor: ['rgba(255,255,255,0.08)', 'rgba(0,229,255,0.55)', 'rgba(255,255,255,0.08)'] }
              }
              transition={{ duration: 3.6, delay: i * 0.9, repeat: Infinity }}
              className="flex-1 rounded-lg bg-surface border border-subtle px-2.5 py-3 text-center"
            >
              <span className="block font-mono text-[9px] text-cyan">0{i + 1}</span>
              <span className="block text-[11px] font-medium text-ink mt-0.5">{step}</span>
            </motion.div>
            {i < steps.length - 1 && (
              <span className="w-4 h-[1px] bg-cyan/50 shrink-0" aria-hidden="true" />
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="font-mono text-[10px] text-muted/80">
        Calendar sync • Zero double-bookings
      </div>
    </div>
  );
}

function MvpEvolutionVisual() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-44 sm:h-48 rounded-xl bg-void/90 border border-subtle p-3.5 overflow-hidden grid grid-cols-2 gap-3">
      {/* Wireframe side */}
      <div className="rounded-lg border border-dashed border-white/20 p-2.5 flex flex-col justify-between">
        <span className="font-mono text-[9px] text-muted">01 // WIREFRAME</span>
        <div className="space-y-1.5">
          <div className="h-2 w-2/3 border border-white/20 rounded-sm" />
          <div className="h-8 w-full border border-white/15 rounded-sm" />
          <div className="h-2 w-1/2 border border-white/15 rounded-sm" />
        </div>
      </div>
      {/* Finished UI side */}
      <motion.div
        animate={reduce ? undefined : { opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3.2, repeat: Infinity }}
        className="rounded-lg bg-surface border border-cyan/30 p-2.5 flex flex-col justify-between"
      >
        <span className="font-mono text-[9px] text-cyan">02 // SHIPPED MVP</span>
        <div className="space-y-1.5">
          <div className="h-2 w-3/4 bg-ink/80 rounded-sm" />
          <div className="h-8 w-full bg-gradient-to-r from-electric/30 to-cyan/25 border border-cyan/30 rounded-sm" />
          <div className="h-2 w-1/2 bg-cyan rounded-sm" />
        </div>
      </motion.div>
    </div>
  );
}

const services = [
  {
    id: 'websites',
    title: 'Business Websites & E-commerce',
    meta: '7–10 DAYS • FROM ₹15,000+',
    briefValue: 'Starter Business Website (₹15,000+)',
    description:
      'Conversion-focused websites, clinic portals, and D2C storefronts built with clean semantic code, mobile-first ergonomics, and direct WhatsApp lead funnels.',
    span: 'md:col-span-7',
    visual: <BrowserAssembleVisual />,
  },
  {
    id: 'software',
    title: 'Custom Web Applications',
    meta: '14–21 DAYS • FROM ₹35,000+',
    briefValue: 'Custom Web Application (₹35,000+)',
    description:
      'Bespoke multi-role web portals, internal dashboards, and workflow automation backed by clean REST APIs and relational or document databases.',
    span: 'md:col-span-5',
    visual: <DashboardLayersVisual />,
  },
  {
    id: 'booking',
    title: 'Booking & Management Systems',
    meta: '10–14 DAYS • CUSTOM SCOPE',
    briefValue: 'Custom Web Application (₹35,000+)',
    description:
      'Self-service appointment scheduling, slot locking, automated WhatsApp reminders, and patient or customer management without phone coordination.',
    span: 'md:col-span-5',
    visual: <BookingWorkflowVisual />,
  },
  {
    id: 'mvp',
    title: 'Startup MVP & SaaS Development',
    meta: '21–35 DAYS • FROM ₹65,000+',
    briefValue: 'Full-Stack Startup MVP (₹65,000+)',
    description:
      'End-to-end product engineering for founders — from wireframe and database schema to authentication, cloud CI/CD, and full IP handover.',
    span: 'md:col-span-7',
    visual: <MvpEvolutionVisual />,
  },
];

export default function ServicesBento({ onPrefillBrief }: ServicesBentoProps) {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-subtle"
    >
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
              03 / CAPABILITIES
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight mt-3">
              Engineered for business outcomes.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted max-w-md leading-relaxed">
            Every build is architected from first principles — no bloated templates, no unnecessary abstractions.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
        {services.map((svc, idx) => (
          <Reveal key={svc.id} delay={idx * 0.06} className={svc.span}>
            <article className="h-full rounded-2xl bg-navy/70 border border-subtle hover:border-cyan/35 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-6 group">
              {svc.visual}

              <div className="flex flex-col justify-between flex-1 gap-4">
                <div>
                  <span className="font-mono text-[11px] tracking-wider uppercase text-muted">
                    {svc.meta}
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink mt-1.5 group-hover:text-cyan transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted mt-2.5 leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onPrefillBrief(svc.briefValue)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink hover:text-cyan transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
                  >
                    <span>Scope this build</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
