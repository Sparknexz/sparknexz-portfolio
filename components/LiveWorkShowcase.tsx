'use client';

import React from 'react';

interface LiveWorkShowcaseProps {
  onPrefillBrief: (category: string) => void;
}

export default function LiveWorkShowcase({ onPrefillBrief }: LiveWorkShowcaseProps) {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  return (
    <section id="work" data-chapter="02 / LIVE WORK" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-soft text-sage border border-emerald-200 font-mono text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-sage animate-ping"></span>
            <span>SHIPPED &amp; LIVE IN PRODUCTION</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian tracking-tight">
            Live Client Builds
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
            Real websites engineered, deployed, and running live on the web. Hover or tilt each browser frame, or launch the live URLs directly.
          </p>
        </div>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cobalt hover:text-cobalt-dark transition-colors"
        >
          <span>Start a build like these</span>
          <span>→</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 tilt-stage">

        {/* LIVE BUILD 01: Yuvas Pet Care */}
        <article
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="tilt-card group bg-white rounded-3xl border border-hairline shadow-xl shadow-stone-200/50 hover:border-cobalt/60 overflow-hidden flex flex-col justify-between"
        >
          <div>
            {/* Obsidian Browser Chrome */}
            <div className="bg-obsidian px-4 py-3.5 flex items-center justify-between border-b border-stone-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-azure-light"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-sage"></span>
              </div>
              <a
                href="https://yuvaspetcare.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1 rounded-lg bg-charcoal hover:bg-stone-800 border border-stone-700 font-mono text-[11px] text-stone-200 transition-colors"
              >
                <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                <span>yuvaspetcare.in</span>
              </a>
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-400">● LIVE</span>
            </div>

            {/* Interactive Visual Preview Canvas */}
            <a
              href="https://yuvaspetcare.in"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative bg-gradient-to-br from-blue-950 via-obsidian to-charcoal p-7 sm:p-8 overflow-hidden"
            >
              <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-cobalt/25 blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 text-sky-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Service &amp; Clinic Web Platform
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-3 group-hover:text-azure-light transition-colors">
                    Yuvas Pet Care
                  </h3>
                  <p className="text-xs text-stone-300 mt-1.5 max-w-sm leading-relaxed">
                    Custom .IN domain veterinary &amp; pet care service website with direct appointment enquiries and mobile-first navigation.
                  </p>
                </div>
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-cobalt text-white flex items-center justify-center border border-white/15 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </div>
              </div>
            </a>

            {/* Technical Highlights */}
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Engineered a clean, trustworthy digital storefront for pet parents to explore veterinary services, grooming packages, and book consultations effortlessly on mobile.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Custom .IN Domain</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Appointment Flow</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Mobile-First UI</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Local SEO</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 sm:px-7 pb-7 pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="https://yuvaspetcare.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-obsidian hover:bg-cobalt text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>Visit Live Website</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
            <button
              onClick={() => onPrefillBrief('Business Service Website (Like Yuvas Pet Care)')}
              className="py-3.5 px-4 rounded-xl bg-cobalt-soft hover:bg-blue-100 text-cobalt text-xs font-bold transition-colors"
            >
              Want a site like this?
            </button>
          </div>
        </article>

        {/* LIVE BUILD 02: Yuva Naturals */}
        <article
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="tilt-card group bg-white rounded-3xl border border-hairline shadow-xl shadow-stone-200/50 hover:border-sage/70 overflow-hidden flex flex-col justify-between"
        >
          <div>
            {/* Obsidian Browser Chrome */}
            <div className="bg-obsidian px-4 py-3.5 flex items-center justify-between border-b border-stone-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-azure-light"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-sage"></span>
              </div>
              <a
                href="https://yuvanaturals.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3.5 py-1 rounded-lg bg-charcoal hover:bg-stone-800 border border-stone-700 font-mono text-[11px] text-stone-200 transition-colors"
              >
                <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                </svg>
                <span>yuvanaturals.vercel.app</span>
              </a>
              <span className="font-mono text-[10px] font-bold uppercase text-emerald-400">● LIVE</span>
            </div>

            {/* Interactive Visual Preview Canvas */}
            <a
              href="https://yuvanaturals.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative bg-gradient-to-br from-emerald-950 via-obsidian to-charcoal p-7 sm:p-8 overflow-hidden"
            >
              <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-sage/25 blur-2xl group-hover:scale-125 transition-transform duration-500"></div>
              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 text-emerald-300 font-mono text-[10px] font-bold uppercase tracking-wider">
                    D2C Product &amp; E-Commerce Storefront
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-3 group-hover:text-emerald-300 transition-colors">
                    Yuva Naturals
                  </h3>
                  <p className="text-xs text-stone-300 mt-1.5 max-w-sm leading-relaxed">
                    Natural product showcase and D2C e-commerce web application hosted on Vercel for ultra-fast mobile product browsing.
                  </p>
                </div>
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-white/10 group-hover:bg-sage text-white flex items-center justify-center border border-white/15 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                  </svg>
                </div>
              </div>
            </a>

            {/* Technical Highlights */}
            <div className="p-6 sm:p-7">
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Built a fast-loading, brand-focused product storefront highlighting natural ingredients, clean product cards, and friction-free mobile customer conversions.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Product Catalogue</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Vercel Edge Cloud</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Brand UI/UX</span>
                <span className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline text-obsidian font-mono text-[11px] font-semibold">Fast Checkout Flow</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 sm:px-7 pb-7 pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="https://yuvanaturals.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-obsidian hover:bg-sage text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>Visit Live Website</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
            <button
              onClick={() => onPrefillBrief('D2C Product Storefront (Like Yuva Naturals)')}
              className="py-3.5 px-4 rounded-xl bg-sage-soft hover:bg-emerald-100 text-sage text-xs font-bold transition-colors"
            >
              Want a site like this?
            </button>
          </div>
        </article>

      </div>
    </section>
  );
}
