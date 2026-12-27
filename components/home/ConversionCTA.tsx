'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { MagneticButton, Reveal } from '@/components/motion/MotionPrimitives';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';

interface ConversionCTAProps {
  prefilledCategory: string;
}

export default function ConversionCTA({ prefilledCategory }: ConversionCTAProps) {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const category = selectedCategory ?? (prefilledCategory || 'Starter Business Website (₹15,000+)');
  const setCategory = setSelectedCategory;
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi SparkNexz!%0A*Name:* ${encodeURIComponent(name.trim())}%0A*Interested In:* ${encodeURIComponent(category)}%0A*Details:* ${encodeURIComponent(message.trim() || 'Please share next steps.')}`;
    window.open(`https://wa.me/919344110269?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-subtle overflow-hidden"
    >
      <SectionAtmosphere variant="convergence" />
      {/* Orbital Motion & Energy Convergence Behind Headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[520px] h-[520px] rounded-full bg-cyan/10 blur-[140px]" />
        <motion.svg
          viewBox="0 0 600 600"
          fill="none"
          className="absolute w-[560px] h-[560px] opacity-30"
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="300" cy="300" r="240" stroke="rgba(0,229,255,0.25)" strokeDasharray="4 10" />
          <ellipse
            cx="300"
            cy="300"
            rx="270"
            ry="120"
            transform="rotate(-18 300 300)"
            stroke="rgba(0,153,255,0.35)"
          />
        </motion.svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
              10 / START A PROJECT
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3">
              Let&apos;s build what&apos;s next.
            </h2>
            <p className="text-sm sm:text-base text-muted mt-4 max-w-xl mx-auto leading-relaxed">
              Tell us what you want to create. We&apos;ll help turn it into a practical digital solution.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-2xl bg-navy/90 backdrop-blur-xl border border-subtle p-6 sm:p-10 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-subtle">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                  Direct Founder Response
                </span>
                <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink mt-1">
                  Launch a Project Brief
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono text-success bg-success/10 px-3.5 py-1.5 rounded-full border border-success/30 self-start sm:self-auto">
                <span className="w-2 h-2 rounded-full bg-success" />
                <span>Replies on WhatsApp</span>
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="briefName" className="block text-xs font-medium text-ink mb-2">
                  Your Name / Business or College
                </label>
                <input
                  type="text"
                  id="briefName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Karthik / Apex Traders / CSE Final Year"
                  className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
                />
              </div>

              <div>
                <label htmlFor="briefCategory" className="block text-xs font-medium text-ink mb-2">
                  Select Track / Package
                </label>
                <select
                  id="briefCategory"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink focus:outline-none focus:border-cyan"
                >
                  <option value="Starter Business Website (₹15,000+)">Starter Business Website (₹15,000+)</option>
                  <option value="Business Service Website (Like Yuvas Pet Care)">Business Service Website (Like Yuvas Pet Care)</option>
                  <option value="D2C Product Storefront (Like Yuva Naturals)">D2C Product Storefront (Like Yuva Naturals)</option>
                  <option value="Custom Web Application (₹35,000+)">Custom Web Application (₹35,000+)</option>
                  <option value="Full-Stack Startup MVP (₹65,000+)">Full-Stack Startup MVP (₹65,000+)</option>
                  <option value="Student Standard Kit (₹1,999)">Student Standard Kit (₹1,999)</option>
                  <option value="Student Pro AnyDesk Kit (₹3,999)">Student Pro AnyDesk Kit (₹3,999)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="briefMessage" className="block text-xs font-medium text-ink mb-2">
                  Project Details or Selected Kit Title
                </label>
                <textarea
                  id="briefMessage"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your website goal, deadline, or which final-year project kit you want..."
                  className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
                />
              </div>

              <div className="sm:col-span-2 pt-2">
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-xl bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                  >
                    <span>Send Brief via WhatsApp</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </MagneticButton>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
