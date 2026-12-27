'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, CheckCircle2 } from 'lucide-react';
import { portfolioItems, ProjectClassification } from '@/data/portfolio';

const filters: ('All' | ProjectClassification)[] = [
  'All',
  'Completed Client Project',
  'Internal Product',
  'Institutional System',
  'Demonstration Concept',
];

function getBadgeStyle(classification: ProjectClassification): string {
  switch (classification) {
    case 'Completed Client Project':
      return 'bg-success/10 text-success border-success/30';
    case 'Internal Product':
      return 'bg-cyan/10 text-cyan border-cyan/30';
    case 'Institutional System':
      return 'bg-violet/10 text-violet border-violet/30';
    case 'Demonstration Concept':
    default:
      return 'bg-void text-muted border-strong';
  }
}

export default function PortfolioClient() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectClassification>('All');

  const visibleItems =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.classification === activeFilter);

  return (
    <div className="space-y-8">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Portfolio filter">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === 'All'
              ? portfolioItems.length
              : portfolioItems.filter((i) => i.classification === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors ${
                isActive
                  ? 'bg-cyan text-void font-semibold'
                  : 'bg-surface border border-subtle text-muted hover:text-ink'
              }`}
            >
              {filter} ({count})
            </button>
          );
        })}
      </div>

      {/* Portfolio Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleItems.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="rounded-2xl bg-surface border border-subtle p-6 sm:p-8 flex flex-col justify-between gap-6 scroll-mt-28"
          >
            <div className="space-y-4">
              {item.desktopImage && (
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-void border border-subtle">
                  <Image
                    src={item.desktopImage}
                    alt={`${item.name} showcase`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-md border font-mono text-[11px] ${getBadgeStyle(
                    item.classification
                  )}`}
                >
                  {item.classification}
                </span>
                <span className="font-mono text-xs text-muted">{item.sector}</span>
              </div>

              <div>
                <h2 className="font-display font-bold text-2xl text-ink">
                  {item.name}
                </h2>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {item.overview}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Scope &amp; Deliverables
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-ink/90">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-cyan shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded bg-void border border-subtle font-mono text-[11px] text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {item.liveUrl && (
              <div className="pt-4 border-t border-subtle flex items-center justify-between">
                <span className="font-mono text-xs text-muted">Live Deployment</span>
                <a
                  href={item.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan hover:text-white transition-colors"
                >
                  <span>{item.domainLabel || 'Open Live Site'}</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
