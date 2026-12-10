'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MotionPrimitives';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SparkScene = dynamic(() => import('@/components/webgl/SparkScene'), {
  ssr: false,
});

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isWide = window.innerWidth >= 768;
    setEnableWebGL(!prefersReduced && isWide);

    const onResize = () => {
      setEnableWebGL(!prefersReduced && window.innerWidth >= 768);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -80,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (bottomBarRef.current) {
        gsap.to(bottomBarRef.current, {
          y: -35,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: '20% top',
            end: '75% top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[620px] max-h-[1080px] w-full overflow-hidden flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Atmospheric Radial Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_68%_45%,rgba(0,229,255,0.12),rgba(0,153,255,0.05)_45%,transparent_75%)]"
      />

      {/* Fullscreen Interactive 3D WebGL Scene (Desktop & Motion Enabled) */}
      {enableWebGL ? (
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <SparkScene scrollProgressRef={scrollProgressRef} />
        </div>
      ) : (
        /* Lightweight Mobile / Reduced-Motion Fallback Emblem */
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35 md:opacity-45"
        >
          <svg viewBox="0 0 260 260" fill="none" className="w-64 h-64">
            <ellipse
              cx="130"
              cy="130"
              rx="108"
              ry="52"
              transform="rotate(-24 130 130)"
              stroke="#0099FF"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <path
              d="M74 92L38 130L74 168"
              stroke="#F8FAFC"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M186 92L222 130L186 168"
              stroke="#F8FAFC"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M142 46L92 136H128L114 214L172 118H134L142 46Z" fill="#00E5FF" />
          </svg>
        </div>
      )}

      {/* Top Micro-Eyebrow */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <p className="font-mono text-[11px] sm:text-xs tracking-[0.24em] uppercase text-cyan">
          INDEPENDENT DIGITAL TECHNOLOGY STUDIO
        </p>
      </div>

      {/* Integrated Oversized Editorial Composition */}
      <div
        ref={headlineRef}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full my-auto pointer-events-none"
      >
        <h1 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.9] text-ink">
          <span className="block text-[clamp(3rem,8.4vw,7.75rem)]">
            WE ENGINEER
          </span>
          <span className="block text-[clamp(3rem,8.4vw,7.75rem)] sm:pl-[8vw] text-ink">
            WHAT&apos;S <span className="text-cyan">NEXT.</span>
          </span>
        </h1>
      </div>

      {/* Bottom Cohesive Action & Metadata Bar (Fits Above the Fold on 1024px-1920px) */}
      <div
        ref={bottomBarRef}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6"
      >
        <div className="max-w-md space-y-4">
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            High-performance websites, custom web software, and academic engineering builds crafted with precision.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold tracking-tight transition-colors shadow-[0_0_28px_rgba(0,229,255,0.28)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </MagneticButton>

            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink hover:text-cyan transition-colors underline underline-offset-8 decoration-white/25 hover:decoration-cyan"
            >
              <span>Explore Selected Work</span>
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-6 text-xs font-mono text-muted">
          <Link
            href="/#projects"
            className="hover:text-cyan transition-colors"
          >
            Academy Kits →
          </Link>
          <a
            href="#manifesto"
            className="inline-flex items-center gap-2 text-ink/80 hover:text-cyan transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
            <span>SCROLL</span>
          </a>
        </div>
      </div>
    </section>
  );
}
