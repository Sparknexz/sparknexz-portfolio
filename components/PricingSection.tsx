'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Reveal } from '@/components/motion/MotionPrimitives';

interface PricingSectionProps {
  onPrefillBrief: (category: string) => void;
}

export default function PricingSection({ onPrefillBrief }: PricingSectionProps) {
  const [pricingTab, setPricingTab] = useState<'business' | 'student'>('business');

  return (
    <section
      id="pricing"
      className="py-20 sm:py-28 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
            09 / TRANSPARENT PRICING
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight mt-3">
            Choose your track.
          </h2>

          <div className="mt-7 inline-flex bg-navy p-1.5 rounded-2xl border border-subtle">
            {[
              { id: 'business', label: 'Business Studio' },
              { id: 'student', label: 'Final Year Student Kits' },
            ].map((tab) => {
              const active = pricingTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPricingTab(tab.id as 'business' | 'student')}
                  className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                    active ? 'text-void font-semibold' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pricingActiveTab"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-cyan"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {pricingTab === 'business' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Starter */}
          <div className="rounded-2xl bg-navy/70 border border-subtle p-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase text-muted">Starter Website</span>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display font-bold text-3xl text-ink">₹15,000+</span>
                <span className="text-xs text-muted">/ one-time</span>
              </div>
              <p className="text-xs text-muted mt-2.5 leading-relaxed">
                Ideal for local businesses, clinics, consultants &amp; personal portfolios.
              </p>
              <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink/90">
                {[
                  'Up to 5 Responsive Pages',
                  'Direct WhatsApp & Enquiry Form',
                  'On-Page SEO & Speed Setup',
                  '7–10 Day Delivery',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onPrefillBrief('Starter Business Website (₹15,000+)')}
              className="mt-7 w-full py-3.5 rounded-xl bg-surface hover:bg-ink hover:text-void text-ink border border-subtle text-xs font-semibold transition-colors"
            >
              Select Starter Plan →
            </button>
          </div>

          {/* Custom Web App (Popular) */}
          <div className="rounded-2xl bg-surface border border-cyan/50 p-7 flex flex-col justify-between relative shadow-[0_0_40px_rgba(0,229,255,0.08)]">
            <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-cyan text-void font-mono text-[10px] font-bold uppercase">
              Most Popular
            </span>
            <div>
              <span className="font-mono text-xs uppercase text-cyan">Custom Web App</span>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display font-bold text-3xl text-ink">₹35,000+</span>
                <span className="text-xs text-muted">/ milestone</span>
              </div>
              <p className="text-xs text-muted mt-2.5 leading-relaxed">
                For businesses needing custom portals, dashboards, bookings, or automation.
              </p>
              <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink">
                {[
                  'Custom UI/UX & Admin Dashboard',
                  'Multi-Role Login & Database Setup',
                  'API, Payment & Automated Alerts',
                  '14–21 Day Delivery',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onPrefillBrief('Custom Web Application (₹35,000+)')}
              className="mt-7 w-full py-3.5 rounded-xl bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
            >
              Start Custom Web App →
            </button>
          </div>

          {/* Full-Stack MVP */}
          <div className="rounded-2xl bg-navy/70 border border-subtle p-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase text-muted">Full-Stack MVP</span>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="font-display font-bold text-3xl text-ink">₹65,000+</span>
                <span className="text-xs text-muted">/ full IP</span>
              </div>
              <p className="text-xs text-muted mt-2.5 leading-relaxed">
                End-to-end SaaS or product builds engineered for startup founders.
              </p>
              <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink/90">
                {[
                  'React / Next.js + Node / Python Backend',
                  'Scalable Cloud Hosting & CI/CD',
                  'Complete Source Code & API Docs',
                  '21–35 Day Delivery',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onPrefillBrief('Full-Stack Startup MVP (₹65,000+)')}
              className="mt-7 w-full py-3.5 rounded-xl bg-surface hover:bg-ink hover:text-void text-ink border border-subtle text-xs font-semibold transition-colors"
            >
              Scope Startup MVP →
            </button>
          </div>
        </div>
      )}

      {pricingTab === 'student' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div className="rounded-2xl bg-navy/70 border border-subtle p-7 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase text-muted">Standard Student Kit</span>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display font-bold text-3xl text-ink">₹1,999</span>
                <span className="text-xs text-muted">complete ZIP bundle</span>
              </div>
              <p className="text-xs text-muted mt-2.5 leading-relaxed">
                Best for students comfortable setting up Python/Node environments using our guide.
              </p>
              <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink/90">
                {[
                  'Complete Source Code + Database Schema',
                  'Step-by-Step Local Setup README',
                  '60-Page Editable Base Report (.DOCX)',
                  'Review Presentation Slides (.PPTX)',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onPrefillBrief('Student Standard Kit (₹1,999)')}
              className="mt-7 w-full py-3.5 rounded-xl bg-surface hover:bg-ink hover:text-void text-ink border border-subtle text-xs font-semibold transition-colors"
            >
              Order Standard Kit →
            </button>
          </div>

          <div className="rounded-2xl bg-surface border border-success/50 p-7 flex flex-col justify-between relative">
            <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-success text-void font-mono text-[10px] font-bold uppercase">
              Recommended for Viva
            </span>
            <div>
              <span className="font-mono text-xs uppercase text-success">Pro AnyDesk Setup Kit</span>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display font-bold text-3xl text-ink">₹3,999</span>
                <span className="text-xs text-muted">done-for-you</span>
              </div>
              <p className="text-xs text-muted mt-2.5 leading-relaxed">
                Zero setup stress — we install it live on your laptop and customize the title/UI.
              </p>
              <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink">
                {[
                  'Everything in Standard Kit',
                  '1-on-1 Live AnyDesk / Zoom Laptop Setup',
                  'Custom Project Title & Color Theme Tweak',
                  'UML/DFD/ER Diagrams + 15 Viva Q&A Sheet',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onPrefillBrief('Student Pro AnyDesk Kit (₹3,999)')}
              className="mt-7 w-full py-3.5 rounded-xl bg-success hover:bg-emerald-400 text-void text-xs font-semibold transition-colors"
            >
              Order Pro AnyDesk Kit →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
