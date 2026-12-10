'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';
import CapabilityDemoVisual, { CapabilityDemoType } from '@/components/CapabilityDemoVisual';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface DigitalCapabilitiesProps {
  onPrefillBrief: (category: string) => void;
}

const capabilities: {
  num: string;
  slug: string;
  demoType: CapabilityDemoType;
  title: string;
  subtitle: string;
  briefCategory: string;
  description: string;
  specs: string[];
}[] = [
  {
    num: '01',
    slug: 'business-websites',
    demoType: 'websites',
    title: 'Website Development',
    subtitle: 'High-conversion storefronts & digital flagships',
    briefCategory: 'Starter Business Website (₹15,000+)',
    description:
      'Custom-engineered corporate websites, clinics, and D2C storefronts built for sub-second speed, search visibility, and direct WhatsApp lead conversion.',
    specs: ['Semantic Next.js / React', 'Mobile-First Ergonomics', 'WhatsApp Lead Funnels'],
  },
  {
    num: '02',
    slug: 'custom-web-applications',
    demoType: 'software',
    title: 'Custom Software',
    subtitle: 'Multi-role portals & internal automation',
    briefCategory: 'Custom Web Application (₹35,000+)',
    description:
      'Tailored web applications that replace manual spreadsheets and disconnected chats with role-based dashboards, REST APIs, and structured databases.',
    specs: ['Role-Based Access Control', 'REST & Route APIs', 'PostgreSQL / MongoDB'],
  },
  {
    num: '03',
    slug: 'booking-management-systems',
    demoType: 'booking',
    title: 'Booking & Management Systems',
    subtitle: 'Zero double-bookings, automated reminders',
    briefCategory: 'Custom Web Application (₹35,000+)',
    description:
      'Self-service reservation platforms with smart slot locking, automated WhatsApp notifications, and admin scheduling calendars.',
    specs: ['Real-Time Slot Locking', 'Automated WhatsApp Pings', 'Admin Queue Control'],
  },
  {
    num: '04',
    slug: 'startup-mvp-development',
    demoType: 'mvp',
    title: 'Startup MVP Development',
    subtitle: 'From wireframe to production SaaS',
    briefCategory: 'Full-Stack Startup MVP (₹65,000+)',
    description:
      'Investor-grade product builds for founders — covering UI/UX architecture, auth, cloud CI/CD, and clean source code with full IP ownership.',
    specs: ['Full-Stack Architecture', 'Cloud CI/CD Pipeline', '100% IP Handover'],
  },
];

export default function DigitalCapabilities({ onPrefillBrief }: DigitalCapabilitiesProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
          const idx = Math.min(Math.floor(self.progress * capabilities.length), capabilities.length - 1);
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  const current = capabilities[activeIndex];

  return (
    <section id="services" className="relative border-t border-subtle overflow-hidden">
      <SectionAtmosphere variant="capabilities" />

      {/* Desktop Pinned Storytelling Stage */}
      <div
        ref={triggerRef}
        className="hidden lg:flex relative z-10 min-h-[100svh] items-center max-w-7xl mx-auto px-8 py-20"
      >
        <div className="w-full">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
                CHAPTER 03 / DIGITAL CAPABILITIES
              </span>
              <h2 className="font-display font-bold text-4xl xl:text-5xl text-ink tracking-tight mt-2">
                What we engineer.
              </h2>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              {capabilities.map((cap, idx) => (
                <button
                  key={cap.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-full transition-colors ${
                    activeIndex === idx
                      ? 'bg-cyan text-void font-bold'
                      : 'text-muted hover:text-ink border border-subtle'
                  }`}
                >
                  {cap.num}
                </button>
              ))}
              <Link
                href="/services"
                className="ml-2 text-cyan hover:underline underline-offset-4"
              >
                All Services →
              </Link>
            </div>
          </div>

          <div className="h-[1px] w-full bg-subtle mb-10 overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-cyan origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid grid-cols-12 gap-12 items-center">
            <div className="col-span-5 space-y-6">
              <span className="font-mono text-xs text-cyan tracking-widest uppercase">
                {current.num} — {current.subtitle}
              </span>
              <h3 className="font-display font-bold text-4xl text-ink leading-tight">
                {current.title}
              </h3>
              <p className="text-base text-muted leading-relaxed">
                {current.description}
              </p>
              <ul className="space-y-2 pt-2 font-mono text-xs text-ink/85">
                {current.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 flex items-center gap-6">
                <Link
                  href={`/services/${current.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan hover:text-ink transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => onPrefillBrief(current.briefCategory)}
                  className="text-xs font-mono uppercase tracking-wider text-muted hover:text-ink transition-colors"
                >
                  Scope Build →
                </button>
              </div>
            </div>

            <div className="col-span-7">
              <CapabilityDemoVisual type={current.demoType} className="min-h-[380px]" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Non-Pinned Native Stack */}
      <div className="lg:hidden relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 space-y-12">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
              CHAPTER 03 / DIGITAL CAPABILITIES
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
              What we engineer.
            </h2>
          </div>
          <Link href="/services" className="font-mono text-xs text-cyan shrink-0">
            All →
          </Link>
        </div>

        <div className="space-y-10">
          {capabilities.map((cap) => (
            <article key={cap.num} className="space-y-5 pt-6 border-t border-subtle">
              <span className="font-mono text-xs text-cyan uppercase">
                {cap.num} — {cap.subtitle}
              </span>
              <h3 className="font-display font-bold text-2xl text-ink">{cap.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{cap.description}</p>
              <CapabilityDemoVisual type={cap.demoType} />
              <div className="flex items-center gap-5">
                <Link
                  href={`/services/${cap.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-cyan"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => onPrefillBrief(cap.briefCategory)}
                  className="text-xs font-mono uppercase tracking-wider text-muted"
                >
                  Scope Build →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
