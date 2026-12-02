'use client';

import React, { useState, useRef } from 'react';
import { projectsData, ProjectKit } from '@/data/projects';

interface ProjectRunwayProps {
  onOpenKitModal: (project: ProjectKit) => void;
}

export default function ProjectRunway({ onOpenKitModal }: ProjectRunwayProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'security'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollRunway = (offset: number) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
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
    <section id="projects" data-chapter="04 / STUDENT KITS" className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header + Manual Runway Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 font-mono text-xs font-bold mb-2">
              <span>🎓 SUBMISSION SEASON CATALOGUE • @spark_nexz</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian tracking-tight">
              10 Final-Year Project Kits
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-2 max-w-2xl">
              Filter by domain, inspect the exact ZIP bundle structure, or order directly on WhatsApp with custom project title &amp; UI tweaks.
            </p>
          </div>

          {/* Runway Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={() => scrollRunway(-400)}
              aria-label="Previous Kits"
              className="w-12 h-12 rounded-2xl bg-white hover:bg-obsidian hover:text-white text-obsidian border border-hairline flex items-center justify-center shadow-2xs transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scrollRunway(400)}
              aria-label="Next Kits"
              className="w-12 h-12 rounded-2xl bg-obsidian hover:bg-cobalt text-white flex items-center justify-center shadow-sm transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Filter Pills & Live Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2" id="categoryFilterGroup">
            <button
              onClick={() => setActiveCategory('all')}
              data-cat="all"
              className={`filter-pill px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'all'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-hairline hover:border-cobalt hover:text-cobalt'
              }`}
            >
              All Kits (10)
            </button>
            <button
              onClick={() => setActiveCategory('ai')}
              data-cat="ai"
              className={`filter-pill px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'ai'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-hairline hover:border-cobalt hover:text-cobalt'
              }`}
            >
              Agentic AI &amp; Multimodal (4)
            </button>
            <button
              onClick={() => setActiveCategory('fullstack')}
              data-cat="fullstack"
              className={`filter-pill px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'fullstack'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-hairline hover:border-cobalt hover:text-cobalt'
              }`}
            >
              Next-Gen Full-Stack &amp; Edge (4)
            </button>
            <button
              onClick={() => setActiveCategory('security')}
              data-cat="security"
              className={`filter-pill px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === 'security'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'bg-white text-stone-700 border border-hairline hover:border-cobalt hover:text-cobalt'
              }`}
            >
              Cybersecurity &amp; Privacy (2)
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search LangGraph, CRDT, PQC, Honeypot, FastAPI..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-hairline text-xs font-medium text-obsidian focus:outline-none focus:border-cobalt"
            />
            <svg
              className="w-4 h-4 text-stone-400 absolute left-3 top-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Horizontal Scroll Runway Track */}
        {filteredProjects.length > 0 ? (
          <div
            id="projectsRunwayTrack"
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
                  className="snap-start shrink-0 w-[305px] sm:w-[355px] bg-white rounded-3xl p-6 border border-hairline hover:border-cobalt/60 hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-full font-mono text-[10px] font-bold uppercase bg-cobalt-soft text-cobalt">
                        {proj.domainLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-stone-400">{proj.id}</span>
                    </div>

                    <h3 className="font-display font-bold text-lg text-obsidian leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-stone-600 mt-2 leading-relaxed">{proj.desc}</p>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {proj.stack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-alabaster border border-hairline font-mono text-[10px] font-semibold text-obsidian"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-hairline">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-[10px] font-mono text-stone-400 block">STANDARD</span>
                        <span className="font-display font-extrabold text-base text-obsidian">₹1,999</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-mono text-sage font-bold block">PRO + ANYDESK</span>
                        <span className="font-display font-extrabold text-base text-cobalt">₹3,999</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onOpenKitModal(proj)}
                        className="py-2.5 px-3 rounded-xl bg-alabaster hover:bg-stone-200 border border-hairline text-obsidian text-xs font-bold transition-colors"
                      >
                        Inspect ZIP
                      </button>
                      <a
                        href={`https://wa.me/919344110269?text=${waMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-obsidian hover:bg-cobalt text-white text-xs font-bold text-center transition-colors"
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
          /* Empty Search State */
          <div id="noProjectsState" className="text-center py-12 bg-white rounded-3xl border border-hairline">
            <p className="font-display font-bold text-lg text-obsidian">No matching project kits found</p>
            <p className="text-xs text-stone-500 mt-1">Try searching for LangGraph, CRDT, PQC, Honeypot, FastAPI, or reset filters.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-5 py-2.5 rounded-xl bg-cobalt text-white text-xs font-bold"
            >
              Show All 10 Kits
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
