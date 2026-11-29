'use client';

import React, { useEffect, useRef } from 'react';

export default function HeroAperture() {
  const apertureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (apertureRef.current && scrollY < 650) {
        const progress = Math.min(scrollY / 360, 1);
        const scale = 1 + progress * 0.035;
        const radius = Math.max(36 - progress * 22, 14);
        apertureRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        apertureRef.current.style.borderRadius = `${radius}px`;
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section id="top" data-chapter="01 / OVERVIEW" className="relative pt-10 pb-8 sm:pt-16 sm:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Monumental Headline */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-hairline text-obsidian font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-6 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-cobalt animate-ping"></span>
            <span>WEB ENGINEERING • FULL-STACK APPS • STUDENT PROJECT KITS</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-[68px] text-obsidian tracking-tight leading-[1.03]">
            We Engineer <span className="text-cobalt">Digital Products</span> &amp;{' '}
            <span className="underline decoration-cobalt/40 decoration-4 underline-offset-8">
              Academic Builds.
            </span>
          </h1>

          <p className="mt-6 text-sm sm:text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto">
            From fast, conversion-focused websites and custom web applications for growing brands to complete, ready-to-submit final-year project bundles for engineering &amp; MCA students.
          </p>

          {/* Dual Quick-Route Action Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-cobalt hover:bg-cobalt-dark text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:-translate-y-0.5 transition-all"
            >
              <span>Inspect Live Client Work</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-white hover:bg-obsidian text-obsidian hover:text-white border-2 border-obsidian font-bold text-sm sm:text-base hover:-translate-y-0.5 transition-all"
            >
              <span>Browse 10 Final Year Kits</span>
              <span className="px-2 py-0.5 rounded-md bg-cobalt-soft text-cobalt text-xs font-mono font-bold">
                ₹1,999+
              </span>
            </a>
          </div>
        </div>

        {/* Scroll-Expanding Obsidian Aperture Stage */}
        <div className="mt-12 sm:mt-16 flex justify-center">
          <div
            id="obsidianAperture"
            ref={apertureRef}
            className="w-full max-w-5xl bg-obsidian text-white rounded-[36px] p-6 sm:p-10 shadow-2xl border border-stone-800 relative overflow-hidden will-change-transform"
          >
            {/* Ambient Cobalt & Cyan Glows */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cobalt/25 blur-3xl"></div>
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-azure/25 blur-3xl"></div>

            {/* Top Telemetry Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-stone-800/90 relative z-10">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-azure-light"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-sage"></span>
                <span className="ml-2 font-mono text-xs text-stone-400">
                  sparknexz.studio // live_telemetry
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <span className="px-2.5 py-1 rounded-lg bg-charcoal text-emerald-400 border border-stone-700/80">
                  2 Live Client Sites
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-charcoal text-sky-300 border border-stone-700/80">
                  10 Academic Kits Ready
                </span>
              </div>
            </div>

            {/* Interactive Quick-Jump Split Cards Inside Obsidian Viewport */}
            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 relative z-10">
              <a
                href="#work"
                className="group bg-charcoal/90 hover:bg-charcoal p-6 rounded-2xl border border-stone-800 hover:border-azure-light/60 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-azure-light">
                      FOR BUSINESSES &amp; BRANDS
                    </span>
                    <span className="text-stone-400 group-hover:text-azure-light group-hover:translate-x-1 transition-all">
                      ↗
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-2">
                    Custom Websites &amp; Web Apps
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                    High-speed storefronts, service booking websites, and tailored full-stack web portals engineered for conversions.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-300">yuvaspetcare.in • yuvanaturals</span>
                  <span className="text-azure-light font-bold">View Live →</span>
                </div>
              </a>

              <a
                href="#projects"
                className="group bg-charcoal/90 hover:bg-charcoal p-6 rounded-2xl border border-stone-800 hover:border-sage/70 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      FOR CSE / IT / BCA / MCA STUDENTS
                    </span>
                    <span className="text-stone-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all">
                      ↗
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white mt-2">
                    Final Year Code + IEEE Docs
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400 mt-2 leading-relaxed">
                    Tested source code, 60-page editable report, review PPTs, UML diagrams, and 1-on-1 AnyDesk local laptop setup.
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-stone-800 flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-300">AI • Full-Stack • Cybersecurity</span>
                  <span className="text-emerald-400 font-bold">Explore 10 Kits →</span>
                </div>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
