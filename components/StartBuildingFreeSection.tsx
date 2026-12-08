'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, ShieldCheck, FolderArchive } from 'lucide-react';
import { getFreeProjectKits } from '@/data/projectKits';
import ProjectKitCard from '@/components/ProjectKitCard';

export default function StartBuildingFreeSection() {
  const featuredFreeKits = getFreeProjectKits().filter((kit) => kit.featuredOnHome);

  return (
    <section
      id="free-resources"
      data-chapter="04B / FREE SAMPLE"
      className="py-16 sm:py-24 bg-white/60 border-y border-hairline"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 font-mono text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>FREE RESOURCES • OPEN SAMPLE KIT</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian tracking-tight">
              Start Building for Free
            </h2>

            <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
              Evaluate SparkNexz engineering quality firsthand before ordering a full final-year kit. Download our verified sample project kit with source code, documentation templates, and a one-click local runner — no login required.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/free-project-kits"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-obsidian hover:bg-cobalt text-white text-xs sm:text-sm font-bold shadow-sm transition-all"
            >
              <span>Browse Free Resources</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-cobalt-soft text-obsidian hover:text-cobalt border border-hairline text-xs sm:text-sm font-bold transition-all"
            >
              <span>Contact SparkNexz</span>
            </Link>
          </div>
        </div>

        {/* Featured Free Kit Grid + Architectural Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-7">
            {featuredFreeKits.map((kit) => (
              <ProjectKitCard key={kit.id} kit={kit} source="homepage-free-section" compact />
            ))}
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-hairline shadow-lg shadow-stone-200/30">
              <div className="flex items-center gap-2.5 text-cobalt font-mono text-xs font-bold uppercase mb-3">
                <FolderArchive className="w-4 h-4" aria-hidden="true" />
                <span>Why a Free Sample Kit?</span>
              </div>
              <h3 className="font-display font-extrabold text-xl text-obsidian leading-snug">
                Inspect our code &amp; academic bundle quality with zero commitment
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed">
                Every SparkNexz project kit is structured for clean local execution, clear viva defense, and academic review readiness. Test <span className="font-mono font-semibold text-obsidian">KIT-07</span> on your machine before choosing a custom or premium build.
              </p>

              <div className="mt-5 pt-5 border-t border-hairline space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-sage mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-obsidian">Instant Direct ZIP Download</p>
                    <p className="text-xs text-stone-500">No mandatory signup, no gated email wall, and no tracking bloat.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-cobalt mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold text-obsidian">Upgrade When Ready</p>
                    <p className="text-xs text-stone-500">Need custom college formatting, AnyDesk setup, or one of our 10 specialized kits? Explore the full catalog anytime.</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  href="#projects"
                  className="py-3 px-4 rounded-xl bg-cobalt-soft hover:bg-cobalt text-cobalt hover:text-white border border-blue-200 text-xs font-bold text-center transition-colors"
                >
                  Explore Premium Kits
                </Link>
                <Link
                  href="#contact"
                  className="py-3 px-4 rounded-xl bg-alabaster hover:bg-stone-200 border border-hairline text-obsidian text-xs font-bold text-center transition-colors"
                >
                  Talk to SparkNexz
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
