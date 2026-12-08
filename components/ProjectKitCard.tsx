'use client';

import React from 'react';
import Link from 'next/link';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { CatalogProjectKit } from '@/data/projectKits';
import DownloadKitButton from '@/components/DownloadKitButton';

interface ProjectKitCardProps {
  kit: CatalogProjectKit;
  source?: string;
  compact?: boolean;
}

export default function ProjectKitCard({
  kit,
  source = 'kit-card',
  compact = false,
}: ProjectKitCardProps) {
  const isFree = kit.priceType === 'free';
  const primaryScreenshot = kit.screenshots[0];
  const detailHref = `/free-project-kits/${kit.slug}`;

  return (
    <article className="bg-white rounded-3xl border border-hairline shadow-lg shadow-stone-200/40 hover:border-cobalt/50 hover:shadow-xl transition-all overflow-hidden flex flex-col">
      {/* Preview Screenshot Header */}
      {primaryScreenshot && (
        <Link
          href={detailHref}
          className="block relative bg-alabaster border-b border-hairline overflow-hidden group focus:outline-none focus:ring-2 focus:ring-inset focus:ring-cobalt"
        >
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={primaryScreenshot.src}
              alt={primaryScreenshot.alt}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          </div>

          {/* Top Floating Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-hairline font-mono text-[11px] font-bold text-obsidian shadow-xs">
              <span>{kit.id}</span>
              <span className="text-stone-300">•</span>
              <span className="text-cobalt">{kit.category}</span>
            </span>

            {isFree ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage text-white font-mono text-[11px] font-bold uppercase tracking-wider shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Free</span>
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-obsidian text-white font-mono text-[11px] font-bold shadow-sm">
                {kit.priceLabel}
              </span>
            )}
          </div>
        </Link>
      )}

      {/* Card Body */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 font-mono text-[10px] font-bold uppercase">
              {kit.domainTag}
            </span>
            {isFree && (
              <span className="px-2.5 py-0.5 rounded-full bg-sage-soft text-sage border border-emerald-200 font-mono text-[10px] font-bold uppercase">
                No Login Required
              </span>
            )}
          </div>

          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-obsidian leading-snug">
            <Link href={detailHref} className="hover:text-cobalt transition-colors">
              {kit.title}
            </Link>
          </h3>

          <p className="text-sm text-stone-600 mt-2 leading-relaxed">
            {kit.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {kit.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-alabaster border border-hairline font-mono text-[11px] font-semibold text-obsidian"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Verified Kit Contents */}
          <div className="mt-5 pt-5 border-t border-hairline">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-3">
              Verified Kit Contents
            </p>
            <ul className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'} gap-2`}>
              {kit.verifiedContents
                .filter((item) => item.verified)
                .map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2 text-xs font-semibold text-obsidian"
                  >
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-cobalt-soft text-cobalt flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Card Actions */}
        <div className="pt-4 border-t border-hairline space-y-2.5">
          {isFree && kit.download.enabled ? (
            <DownloadKitButton
              kitId={kit.id}
              kitTitle={kit.title}
              apiEndpoint={kit.download.apiEndpoint}
              archiveFilename={kit.download.archiveFilename}
              source={source}
            />
          ) : null}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            <Link
              href={detailHref}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-alabaster hover:bg-cobalt-soft text-obsidian hover:text-cobalt border border-hairline text-xs font-bold transition-colors w-full sm:w-auto flex-1"
            >
              <span>Inspect Previews &amp; Contents</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-stone-100 text-stone-700 border border-hairline text-xs font-bold transition-colors w-full sm:w-auto"
            >
              <span>Explore Premium Kits</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
