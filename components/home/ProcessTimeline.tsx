'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/motion/MotionPrimitives';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    num: '01',
    title: 'Discover',
    detail:
      'We align on business goals, target users, required integrations, and realistic delivery milestones before scoping.',
  },
  {
    num: '02',
    title: 'Design',
    detail:
      'We structure the layout hierarchy, dark or light visual system, and responsive user flows for clarity and conversion.',
  },
  {
    num: '03',
    title: 'Develop',
    detail:
      'We build with clean React, Next.js, Node.js, or Python architectures — prioritizing speed, accessibility, and maintainability.',
  },
  {
    num: '04',
    title: 'Launch',
    detail:
      'We configure domains, SSL, SEO metadata, and analytics hooks, then hand over clean code with direct post-launch support.',
  },
];

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      line.style.transform = 'scaleX(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <Reveal>
        <div className="max-w-2xl mb-14 sm:mb-20">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
            06 / PROCESS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight mt-3">
            Four clear phases from idea to live URL.
          </h2>
        </div>
      </Reveal>

      <div className="relative">
        {/* Desktop Connecting Cyan Progress Line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-5 left-0 right-0 h-[1px] bg-subtle"
        >
          <div
            ref={lineRef}
            className="h-full bg-gradient-to-r from-electric via-cyan to-cyan origin-left"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 0.08}>
              <div className="relative pt-2 lg:pt-12 border-l lg:border-l-0 border-subtle pl-5 lg:pl-0">
                <div className="hidden lg:flex items-center justify-center w-3 h-3 rounded-full bg-void border-2 border-cyan absolute top-[14px] left-0" />
                <span className="font-mono text-xs text-cyan tracking-widest">
                  {step.num} —
                </span>
                <h3 className="font-display font-semibold text-2xl text-ink mt-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted mt-2.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
