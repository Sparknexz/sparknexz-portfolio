'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight } from 'lucide-react';
import { projectsData, ProjectKit, getProjectSlug } from '@/data/projects';
import KitModal from '@/components/Modals';

export default function AcademyCatalogClient() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'fullstack' | 'security'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalProject, setModalProject] = useState<ProjectKit | null>(null);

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

  return (
    <>
      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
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
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                activeCategory === cat.id
                  ? 'bg-cyan text-void border-cyan font-semibold'
                  : 'bg-navy/70 text-muted border-subtle hover:text-ink hover:border-strong'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <label htmlFor="academySearch" className="sr-only">
            Search project kits
          </label>
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-3" aria-hidden="true" />
          <input
            id="academySearch"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search LangGraph, CRDT, PQC, FastAPI..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy border border-subtle text-xs text-ink placeholder:text-muted/70 focus:outline-none focus:border-cyan"
          />
        </div>
      </div>

      {/* Grid of 10 Kits */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => {
            const slug = getProjectSlug(proj);
            const waMsg = encodeURIComponent(
              `Hi SparkNexz! I want to order ${proj.id}: ${proj.title} (Final-Year Project Kit). Please share details.`
            );
            return (
              <article
                key={proj.id}
                className="rounded-2xl bg-navy/85 border border-subtle hover:border-cyan/40 transition-colors p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[10px] uppercase">
                    <span className="text-cyan">{proj.domainLabel}</span>
                    <span className="text-muted font-bold">{proj.id}</span>
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ink leading-snug">
                    <Link href={`/academy/${slug}`} className="hover:text-cyan transition-colors">
                      {proj.title}
                    </Link>
                  </h3>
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

                <div className="mt-6 pt-4 border-t border-subtle space-y-3">
                  <div className="flex items-center justify-between">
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
                      onClick={() => setModalProject(proj)}
                      className="py-2.5 px-3 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs font-medium transition-colors"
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

                  <Link
                    href={`/academy/${slug}`}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-[11px] font-mono text-muted hover:text-cyan transition-colors"
                  >
                    <span>View Project Details</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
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
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
            }}
            className="mt-4 px-5 py-2.5 rounded-full bg-cyan text-void text-xs font-semibold"
          >
            Show All 10 Kits
          </button>
        </div>
      )}

      <KitModal project={modalProject} onClose={() => setModalProject(null)} />
    </>
  );
}
