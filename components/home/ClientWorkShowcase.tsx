'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock } from 'lucide-react';
import VideoSlot from '@/components/VideoSlot';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ClientWorkShowcaseProps {
  onPrefillBrief: (category: string) => void;
}

const clientBuilds = [
  {
    id: 'yuvas-petcare',
    slug: 'yuvas-petcare',
    index: '01',
    name: "Yuva's Petcare",
    domain: 'yuvaspetcare.in',
    url: 'https://yuvaspetcare.in',
    category: 'Veterinary & Pet Care Platform',
    briefCategory: 'Business Service Website (Like Yuvas Pet Care)',
    summary:
      'Custom .IN domain veterinary & pet care web platform engineered with mobile-first navigation, service discovery, and direct appointment enquiries.',
    deliverables: ['Custom .IN Domain', 'Appointment Enquiry Flow', 'Mobile-First UI', 'Local SEO'],
    gradient: 'from-electric/25 via-navy to-void',
  },
  {
    id: 'yuva-naturals',
    slug: 'yuva-naturals',
    index: '02',
    name: 'Yuva Naturals',
    domain: 'yuvanaturals.vercel.app',
    url: 'https://yuvanaturals.vercel.app/',
    category: 'D2C Product & E-Commerce Storefront',
    briefCategory: 'D2C Product Storefront (Like Yuva Naturals)',
    summary:
      'Brand-focused natural product storefront hosted on Vercel Edge for rapid mobile catalog browsing and friction-free customer enquiries.',
    deliverables: ['Product Catalogue', 'Vercel Edge Hosting', 'Brand UI/UX', 'Mobile Storefront'],
    gradient: 'from-success/20 via-navy to-void',
    desktopImage: '/images/work/yuvanaturals-desktop.png',
    mobileImage: '/images/work/yuvanaturals-mobile.png',
  },
];

export default function ClientWorkShowcase({ onPrefillBrief }: ClientWorkShowcaseProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const triggerEl = triggerRef.current;
    const trackEl = trackRef.current;
    if (!triggerEl || !trackEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 1024;
    if (prefersReduced || !isDesktop) return;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => -(trackEl.scrollWidth - window.innerWidth + 128);

      gsap.to(trackEl, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: triggerEl,
          start: 'top top',
          end: () => `+=${Math.abs(getScrollAmount()) + 400}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" className="relative border-t border-subtle overflow-hidden">
      <SectionAtmosphere variant="showroom" />

      {/* Desktop Pinned Horizontal Showroom */}
      <div
        ref={triggerRef}
        className="hidden lg:flex relative z-10 min-h-[100svh] flex-col justify-center py-16"
      >
        <div className="max-w-7xl mx-auto px-8 w-full mb-8 flex items-end justify-between">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
              CHAPTER 04 / SELECTED WORK
            </span>
            <h2 className="font-display font-bold text-4xl xl:text-5xl text-ink tracking-tight mt-2">
              Shipped &amp; live in production.
            </h2>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs">
            <span className="text-muted">SCROLL HORIZONTALLY →</span>
            <Link href="/work" className="text-cyan hover:underline underline-offset-4">
              All Case Studies →
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex items-stretch gap-10 pl-8 xl:pl-[calc((100vw-80rem)/2+2rem)] pr-16 w-max"
        >
          {clientBuilds.map((project) => (
            <article
              key={project.id}
              className="w-[78vw] max-w-[1040px] shrink-0 rounded-2xl bg-navy/85 border border-subtle overflow-hidden grid grid-cols-12 shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            >
              {/* Layered Desktop + Mobile Showroom Frame */}
              <div className="col-span-7 border-r border-subtle flex flex-col">
                <div className="px-4 py-3 bg-void border-b border-subtle flex items-center justify-between">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink/85">
                    <Lock className="w-3 h-3 text-success" aria-hidden="true" />
                    {project.domain}
                  </span>
                  <span className="font-mono text-[10px] text-success">● LIVE</span>
                </div>

                <VideoSlot
                  title={`${project.name} showroom preview`}
                  className="flex-1 min-h-[340px]"
                  fallback={
                    project.desktopImage ? (
                      <div className="relative w-full h-full bg-void">
                        <Image
                          src={project.desktopImage}
                          alt={`${project.name} live desktop storefront`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 600px"
                          className="object-cover object-top"
                        />
                        {project.mobileImage && (
                          <div className="absolute bottom-3 right-4 w-28 h-48 rounded-2xl bg-void border border-strong overflow-hidden shadow-2xl">
                            <Image
                              src={project.mobileImage}
                              alt={`${project.name} mobile storefront`}
                              fill
                              sizes="112px"
                              className="object-cover object-top"
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        className={`relative w-full h-full bg-gradient-to-br ${project.gradient} p-8 flex items-end justify-between`}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-20 left-1/4 w-72 h-72 rounded-full bg-cyan/10 blur-3xl"
                        />
                        <div className="relative z-10">
                          <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                            Domain Currently Parked • Video Slot Ready
                          </span>
                          <p className="font-display font-bold text-3xl text-ink mt-2">
                            {project.name}
                          </p>
                        </div>

                        <div
                          aria-hidden="true"
                          className="relative z-10 w-32 h-48 rounded-2xl bg-void/95 border border-strong p-3 flex flex-col justify-between shadow-2xl translate-y-3"
                        >
                          <div className="w-10 h-1 rounded-full bg-white/20 mx-auto" />
                          <div className="space-y-2">
                            <div className="w-full h-14 rounded bg-surface border border-subtle" />
                            <div className="w-3/4 h-2 rounded bg-white/20" />
                            <div className="w-1/2 h-2 rounded bg-cyan/70" />
                          </div>
                          <div className="w-full h-5 rounded bg-cyan/20 border border-cyan/40" />
                        </div>
                      </div>
                    )
                  }
                />
              </div>

              {/* Project Details & Actions */}
              <div className="col-span-5 p-8 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs text-cyan uppercase tracking-wider">
                    {project.index} / {project.category}
                  </span>
                  <h3 className="font-display font-bold text-3xl text-ink mt-3">
                    <Link href={`/work/${project.slug}`} className="hover:text-cyan transition-colors">
                      {project.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted mt-3 leading-relaxed">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.deliverables.map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-1 rounded bg-void border border-subtle font-mono text-[11px] text-ink/85"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-subtle flex flex-col gap-2.5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                  >
                    <span>View Live Website</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs font-medium transition-colors"
                    >
                      Case Study
                    </Link>
                    <button
                      type="button"
                      onClick={() => onPrefillBrief(project.briefCategory)}
                      className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-void hover:bg-surface border border-subtle text-muted hover:text-ink text-xs font-medium transition-colors"
                    >
                      Similar Project
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Mobile Native Vertical Stack */}
      <div className="lg:hidden relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 space-y-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan">
              CHAPTER 04 / SELECTED WORK
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
              Shipped &amp; live in production.
            </h2>
          </div>
          <Link href="/work" className="font-mono text-xs text-cyan shrink-0">
            All →
          </Link>
        </div>

        <div className="space-y-8">
          {clientBuilds.map((project) => (
            <article
              key={project.id}
              className="rounded-2xl bg-navy/85 border border-subtle overflow-hidden"
            >
              <div className="px-4 py-3 bg-void border-b border-subtle flex items-center justify-between text-[11px] font-mono">
                <span className="text-ink">{project.domain}</span>
                <span className="text-success">● LIVE</span>
              </div>
              <div className={`p-6 bg-gradient-to-br ${project.gradient}`}>
                <span className="font-mono text-[10px] uppercase text-muted">
                  Temporary Visual • Video Slot Ready
                </span>
                <h3 className="font-display font-bold text-2xl text-ink mt-1">
                  <Link href={`/work/${project.slug}`}>{project.name}</Link>
                </h3>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-muted leading-relaxed">{project.summary}</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-cyan text-void text-xs font-semibold"
                  >
                    <span>View Live Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href={`/work/${project.slug}`}
                    className="px-5 py-3 rounded-full bg-surface border border-subtle text-ink text-xs font-medium text-center"
                  >
                    Case Study
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
