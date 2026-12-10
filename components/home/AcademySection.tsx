'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight, Search, ShieldCheck } from 'lucide-react';
import { projectsData, ProjectKit } from '@/data/projects';
import { getFreeProjectKits } from '@/data/projectKits';
import DownloadKitButton from '@/components/DownloadKitButton';
import { Reveal } from '@/components/motion/MotionPrimitives';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';

interface AcademySectionProps {
  onOpenKitModal: (project: ProjectKit) => void;
}

export default function AcademySection({ onOpenKitModal }: AcademySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'security'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const trackRef = useRef<HTMLDivElement>(null);

  const freeKit = getFreeProjectKits()[0];

  const scrollRunway = (offset: number) => {
    trackRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const filteredProjects = projectsData.filter((proj) => {
    const matchCat = activeCategory === 'all' || proj.category === activeCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchText =
      !query ||
      proj.title.toLowerCase().includes(query) ||
      proj.desc.toLowerCase().includes(query) ||
      proj.stack.some((s) => s.toLowerCase().includes(query));
    return matchCat && matchText;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 border-t border-subtle overflow-hidden"
    >
      <SectionAtmosphere variant="academy" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan">
                07 / SPARKNEXZ ACADEMY
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight mt-3">
                Learn by building what&apos;s next.
              </h2>
              <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
                Submission-ready final-year engineering &amp; MCA project kits with source code, documentation, and optional 1-on-1 AnyDesk setup — plus a free verified sample kit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start lg:self-auto">
              <Link
                href="/academy"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
              >
                <span>Open Full Academy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/free-project-kits"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface/70 text-ink border border-subtle text-xs font-semibold transition-colors"
              >
                <span>Free Resources</span>
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Featured Free Sample Kit (KIT-07 VeriCred) */}
        {freeKit && (
          <Reveal delay={0.05}>
            <div
              id="free-resources"
              className="rounded-2xl bg-navy/85 border border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-14"
            >
              <Link
                href={`/free-project-kits/${freeKit.slug}`}
                className="lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[220px] bg-void border-b lg:border-b-0 lg:border-r border-subtle overflow-hidden group"
              >
                {freeKit.screenshots[0] && (
                  <Image
                    src={freeKit.screenshots[0].src}
                    alt={freeKit.screenshots[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-void/90 backdrop-blur-md border border-subtle font-mono text-[11px] text-success">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>FREE SAMPLE • {freeKit.id}</span>
                </div>
              </Link>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-cyan uppercase tracking-wider">
                    <span>{freeKit.domainTag}</span>
                    <span className="text-muted">•</span>
                    <span className="text-muted">No Login Required</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-ink mt-2">
                    <Link
                      href={`/free-project-kits/${freeKit.slug}`}
                      className="hover:text-cyan transition-colors"
                    >
                      {freeKit.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted mt-2.5 leading-relaxed">
                    {freeKit.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {freeKit.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-void border border-subtle font-mono text-[11px] text-ink/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-subtle items-start">
                  <DownloadKitButton
                    kitId={freeKit.id}
                    kitTitle={freeKit.title}
                    apiEndpoint={freeKit.download.apiEndpoint}
                    archiveFilename={freeKit.download.archiveFilename}
                    source="homepage-academy-section"
                    label="Download Free Kit (12.3 MB)"
                  />
                  <Link
                    href={`/free-project-kits/${freeKit.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-sm font-medium transition-colors"
                  >
                    <span>Inspect Kit Contents</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Paid Catalogue Controls (KIT-01 through KIT-10) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-ink">
              10 Specialized Final-Year Kits
            </h3>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Standard Bundle <span className="text-ink font-mono">₹1,999</span> • Pro + AnyDesk Live Setup <span className="text-cyan font-mono">₹3,999</span>
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollRunway(-380)}
              aria-label="Previous project kits"
              className="p-2.5 rounded-xl bg-navy border border-subtle text-ink hover:border-cyan/50 hover:text-cyan transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollRunway(380)}
              aria-label="Next project kits"
              className="p-2.5 rounded-xl bg-navy border border-subtle text-ink hover:border-cyan/50 hover:text-cyan transition-colors"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-7">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Kits (10)' },
              { id: 'ai', label: 'Agentic AI (4)' },
              { id: 'fullstack', label: 'Full-Stack (4)' },
              { id: 'security', label: 'Cybersecurity (2)' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id as 'all' | 'ai' | 'fullstack' | 'security')}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors border ${
                  activeCategory === cat.id
                    ? 'bg-cyan text-void border-cyan font-semibold'
                    : 'bg-navy/70 text-muted border-subtle hover:text-ink hover:border-strong'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="kitSearchInput" className="sr-only">
              Search final-year project kits
            </label>
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-3" aria-hidden="true" />
            <input
              id="kitSearchInput"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search LangGraph, CRDT, PQC, FastAPI..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy border border-subtle text-xs text-ink placeholder:text-muted/70 focus:outline-none focus:border-cyan"
            />
          </div>
        </div>

        {/* Horizontal Runway Track */}
        {filteredProjects.length > 0 ? (
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {filteredProjects.map((proj) => {
              const waMsg = encodeURIComponent(
                `Hi SparkNexz! I want to order ${proj.id}: ${proj.title} (Final-Year Project Kit). Please share details.`
              );

              return (
                <article
                  key={proj.id}
                  className="snap-start shrink-0 w-[300px] sm:w-[350px] rounded-2xl bg-navy/85 border border-subtle hover:border-cyan/40 transition-colors p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[10px] uppercase">
                      <span className="text-cyan tracking-wider">{proj.domainLabel}</span>
                      <span className="text-muted font-bold">{proj.id}</span>
                    </div>

                    <h4 className="font-display font-semibold text-lg text-ink leading-snug">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-muted mt-2.5 leading-relaxed">{proj.desc}</p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {proj.stack.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-void border border-subtle font-mono text-[10px] text-ink/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-subtle">
                    <div className="flex items-center justify-between mb-3.5">
                      <div>
                        <span className="text-[10px] font-mono text-muted block">STANDARD</span>
                        <span className="font-display font-bold text-base text-ink">₹1,999</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-success block">PRO + ANYDESK</span>
                        <span className="font-display font-bold text-base text-cyan">₹3,999</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenKitModal(proj)}
                        className="py-2.5 px-3 rounded-xl bg-surface hover:bg-surface/60 border border-subtle text-ink text-xs font-medium transition-colors"
                      >
                        Inspect ZIP
                      </button>
                      <a
                        href={`https://wa.me/919344110269?text=${waMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-cyan hover:bg-white text-void text-xs font-semibold text-center transition-colors"
                      >
                        Order Kit
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 rounded-2xl bg-navy/60 border border-subtle">
            <p className="font-display font-semibold text-lg text-ink">
              No matching project kits found
            </p>
            <p className="text-xs text-muted mt-1">
              Try searching for LangGraph, CRDT, PQC, Honeypot, FastAPI, or reset filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-5 py-2.5 rounded-xl bg-cyan text-void text-xs font-semibold"
            >
              Show All 10 Kits
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
