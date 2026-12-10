'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
}: ProjectKitCardProps) {
  const isFree = kit.priceType === 'free';
  const primaryScreenshot = kit.screenshots[0];
  const detailHref = `/free-project-kits/${kit.slug}`;

  return (
    <article className="bg-navy/85 rounded-2xl border border-subtle hover:border-cyan/40 transition-colors overflow-hidden flex flex-col">
      {primaryScreenshot && (
        <Link
          href={detailHref}
          className="block relative bg-void border-b border-subtle overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan"
        >
          <div className="aspect-video w-full relative overflow-hidden">
            <Image
              src={primaryScreenshot.src}
              alt={primaryScreenshot.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>

          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-void/90 backdrop-blur-md border border-subtle font-mono text-[11px] font-bold text-ink">
              <span>{kit.id}</span>
              <span className="text-muted">•</span>
              <span className="text-cyan">{kit.category}</span>
            </span>

            {isFree ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-success text-void font-mono text-[11px] font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Free</span>
              </span>
            ) : (
              <span className="px-3 py-1 rounded-full bg-void text-ink font-mono text-[11px] font-bold border border-subtle">
                {kit.priceLabel}
              </span>
            )}
          </div>
        </Link>
      )}

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2.5 font-mono text-[10px] uppercase">
            <span className="px-2.5 py-0.5 rounded bg-cyan/10 text-cyan border border-cyan/25 font-bold">
              {kit.domainTag}
            </span>
            {isFree && (
              <span className="px-2.5 py-0.5 rounded bg-success/10 text-success border border-success/25 font-bold">
                No Login Required
              </span>
            )}
          </div>

          <h3 className="font-display font-bold text-xl sm:text-2xl text-ink leading-snug">
            <Link href={detailHref} className="hover:text-cyan transition-colors">
              {kit.title}
            </Link>
          </h3>

          <p className="text-sm text-muted mt-2.5 leading-relaxed">
            {kit.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {kit.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-void border border-subtle font-mono text-[11px] text-ink/85"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 pt-5 border-t border-subtle">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-muted mb-3">
              Verified Kit Contents
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {kit.verifiedContents
                .filter((item) => item.verified)
                .map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-2 text-xs font-medium text-ink/90"
                  >
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-cyan/15 text-cyan flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-subtle space-y-2.5">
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
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface hover:bg-surface/70 text-ink hover:text-cyan border border-subtle text-xs font-semibold transition-colors w-full sm:w-auto flex-1"
            >
              <span>Inspect Previews &amp; Contents</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-void hover:bg-surface text-muted hover:text-ink border border-subtle text-xs font-medium transition-colors w-full sm:w-auto"
            >
              <span>Explore Premium Kits</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
