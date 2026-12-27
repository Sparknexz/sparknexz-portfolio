'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ArrowRight, ShieldCheck, MessageSquare } from 'lucide-react';
import {
  projectCategories,
  projectStoreItems,
  ProjectCategory,
} from '@/data/projectStore';

export default function ProjectStoreClient() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projectStoreItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.overview.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Search & Category Filters */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, stack, or kit ID..."
            aria-label="Search project kits"
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-subtle text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-cyan"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
              selectedCategory === 'All'
                ? 'bg-cyan text-void font-semibold'
                : 'bg-surface border border-subtle text-muted hover:text-ink'
            }`}
          >
            All ({projectStoreItems.length})
          </button>
          {projectCategories.map((cat) => {
            const count = projectStoreItems.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
                  isActive
                    ? 'bg-cyan text-void font-semibold'
                    : 'bg-surface border border-subtle text-muted hover:text-ink'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl bg-surface border border-subtle p-10 text-center space-y-3">
          <p className="text-base font-medium text-ink">
            No project kits match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg bg-void border border-subtle text-xs font-mono text-cyan hover:border-cyan/50 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isFree = project.availability === 'Free';
            const whatsappText = encodeURIComponent(
              `Hi SparkNexz! I'm interested in ${project.id}: ${project.title}. Please share kit details.`
            );

            return (
              <article
                key={project.id}
                className="rounded-2xl bg-surface border border-subtle hover:border-strong overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  {project.screenshots[0] && (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block relative aspect-video bg-void border-b border-subtle overflow-hidden"
                    >
                      <Image
                        src={project.screenshots[0].src}
                        alt={project.screenshots[0].alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top"
                      />
                    </Link>
                  )}

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-cyan">
                        {project.id} • {project.difficulty}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border font-mono text-[11px] ${
                          isFree
                            ? 'bg-success/10 text-success border-success/30'
                            : 'bg-violet/15 text-[#C4B5FD] border-violet/35'
                        }`}
                      >
                        {isFree && <ShieldCheck className="w-3 h-3" aria-hidden="true" />}
                        <span>{isFree ? 'Free Kit' : 'WhatsApp Enquiry'}</span>
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-[11px] text-muted">
                        {project.category}
                      </span>
                      <h2 className="font-display font-semibold text-lg text-ink mt-1">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="hover:text-cyan transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="text-sm text-muted mt-2 leading-relaxed line-clamp-3">
                        {project.overview}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-void border border-subtle font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-subtle bg-void/40 flex items-center justify-between gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan hover:text-white transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <a
                    href={`https://wa.me/919344110269?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
