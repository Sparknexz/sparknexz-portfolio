'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  GraduationCap,
  Code2,
  Package,
  Compass,
  PenTool,
  Terminal,
  Rocket,
  LifeBuoy,
  CheckCircle2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SparkEcosystemVisual from '@/components/home/SparkEcosystemVisual';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { portfolioItems, ProjectClassification } from '@/data/portfolio';
import { SKILLQUEST_URL } from '@/data/academy';

const processSteps = [
  { num: '01', title: 'Discover', detail: 'Scope goals & workflows', icon: Compass },
  { num: '02', title: 'Design', detail: 'UX & data architecture', icon: PenTool },
  { num: '03', title: 'Develop', detail: 'Clean modular code', icon: Terminal },
  { num: '04', title: 'Deploy', detail: 'Edge cloud & SEO', icon: Rocket },
  { num: '05', title: 'Support', detail: 'Updates & maintenance', icon: LifeBuoy },
];

const academyTrackPreview = [
  { label: 'HTML', status: 'Live' },
  { label: 'CSS', status: 'Live' },
  { label: 'JavaScript', status: 'Live' },
  { label: 'React', status: 'Soon' },
  { label: 'Full Stack', status: 'Soon' },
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

export default function HomeExperience() {
  const shouldReduceMotion = useReducedMotion();
  const yuvaNaturals = portfolioItems.find((p) => p.slug === 'yuva-naturals');
  const curatedProjects = portfolioItems.filter(
    (p) => p.featuredOnHome && p.slug !== 'yuva-naturals'
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        {/* 1. Editorial Hero Split */}
        <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_78%_20%,rgba(0,217,255,0.11),rgba(139,92,246,0.06)_45%,transparent_75%)]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Editorial Typography */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-7"
              >
                <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-surface/80 border border-subtle font-mono text-[11px] uppercase tracking-wider text-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  <span>Technology &amp; Education Studio</span>
                </div>

                <h1 className="font-display font-bold text-5xl sm:text-6xl xl:text-[4.6rem] text-ink tracking-[-0.03em] leading-[0.98]">
                  Learn.
                  <br />
                  Build.{' '}
                  <span className="bg-gradient-to-r from-cyan via-cyan to-violet bg-clip-text text-transparent">
                    Deploy.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                  SparkNexz bridges the gap between technical education and real-world software development through interactive learning, practical projects, and professional digital solutions.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/academy"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-sm font-semibold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <span>Explore Academy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface/80 hover:bg-surface border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <span>Build With Us</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="pt-5 border-t border-subtle flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-muted">
                  <span>MSME UDYAM-TN-07-0162855</span>
                  <span className="hidden sm:inline text-white/20">•</span>
                  <span>Erode, Tamil Nadu</span>
                </div>
              </motion.div>

              {/* Right Interactive Technology Ecosystem */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <SparkEcosystemVisual />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Asymmetric Business Divisions */}
        <section className="py-16 sm:py-24 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                    Three Focused Divisions
                  </span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
                    Education, engineering, and project systems.
                  </h2>
                </div>
                <p className="text-sm text-muted max-w-md">
                  Distinct workflows built for learners, final-year students, and growing organizations.
                </p>
              </div>
            </Reveal>

            {/* Division 01: Wide Editorial Academy Feature */}
            <Reveal>
              <div className="rounded-2xl bg-surface/80 border border-subtle p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    <span>01 / SPARKNEXZ ACADEMY</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                    Interactive coding roadmaps powered by SkillQuest.
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed max-w-2xl">
                    Move step-by-step from core web fundamentals to full-stack engineering with practical coding exercises, gamified progression, and evaluated projects.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href="/academy"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>Explore Academy</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={SKILLQUEST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-void border border-subtle hover:border-cyan/40 text-ink text-xs sm:text-sm font-medium transition-colors"
                    >
                      <span>Open SkillQuest</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Roadmap Strip */}
                <div className="lg:col-span-5 rounded-xl bg-void border border-subtle p-5 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                    <span>Learning Path</span>
                    <span className="text-cyan">SkillQuest + V2</span>
                  </div>
                  <div className="space-y-2">
                    {academyTrackPreview.map((step, i) => (
                      <div
                        key={step.label}
                        className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface/70 border border-subtle text-xs"
                      >
                        <span className="font-mono text-ink">
                          0{i + 1} · {step.label}
                        </span>
                        <span
                          className={`font-mono text-[10px] px-2 py-0.5 rounded ${
                            step.status === 'Live'
                              ? 'bg-success/10 text-success'
                              : 'bg-violet/10 text-violet'
                          }`}
                        >
                          {step.status === 'Live' ? 'Available' : 'Coming Soon'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Divisions 02 & 03: Asymmetric 7 / 5 Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 02: Software Studio (7 cols) */}
              <Reveal className="lg:col-span-7">
                <div className="h-full rounded-2xl bg-surface/80 border border-subtle p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-violet">
                      <Code2 className="w-4 h-4" aria-hidden="true" />
                      <span>02 / SPARKNEXZ SOFTWARE STUDIO</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                      Production websites, dashboards &amp; institutional software.
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      We partner with SMBs, startups, and educational institutions to replace slow templates and manual spreadsheets with fast, custom-engineered web platforms.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {[
                        'Business Websites & E-Commerce',
                        'School & College Systems',
                        'Custom Web Apps & CRM',
                        'AI Workflows & Cloud Support',
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-void border border-subtle text-xs text-ink/90"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-violet shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-subtle flex items-center justify-between">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-violet hover:text-white transition-colors"
                    >
                      <span>Explore Software Studio</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact"
                      className="font-mono text-xs text-muted hover:text-ink transition-colors"
                    >
                      Request Proposal →
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* 03: Project Store (5 cols) */}
              <Reveal delay={0.06} className="lg:col-span-5">
                <div className="h-full rounded-2xl bg-surface/80 border border-subtle p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-success">
                      <Package className="w-4 h-4" aria-hidden="true" />
                      <span>03 / SPARKNEXZ PROJECT STORE</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-ink">
                      Tangible, documented academic project kits.
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      Full-stack, AI, Cybersecurity, and IoT project kits complete with architecture diagrams, setup guides, and viva preparation.
                    </p>

                    <div className="rounded-xl bg-void border border-subtle p-3.5 flex items-center gap-3.5">
                      <div className="relative w-16 h-12 rounded-lg overflow-hidden border border-subtle shrink-0">
                        <Image
                          src="/images/kits/SparkNexz_KIT07_Preview.png"
                          alt="VeriCred KIT-07 preview"
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] text-success uppercase">
                          Free Sample • KIT-07
                        </p>
                        <p className="text-xs font-semibold text-ink truncate">
                          VeriCred Credential Verifier
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-subtle flex items-center justify-between">
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-success hover:text-white transition-colors"
                    >
                      <span>Browse Project Store</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/projects/decentralized-credential-verifier"
                      className="font-mono text-xs text-muted hover:text-ink transition-colors"
                    >
                      Free Kit →
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 3. Featured Portfolio Showcase (Device Mockups + Verified Index) */}
        <section className="py-16 sm:py-24 border-t border-subtle bg-surface/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  Selected Work &amp; Products
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
                  Verified deployments and honest concepts.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white transition-colors shrink-0"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Spotlight Case Study: Yuva Naturals Desktop + Mobile Composition */}
            {yuvaNaturals && (
              <Reveal>
                <div className="rounded-2xl bg-surface/85 border border-subtle p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded-md border font-mono text-[11px] ${getBadgeStyle(
                          yuvaNaturals.classification
                        )}`}
                      >
                        {yuvaNaturals.classification}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {yuvaNaturals.sector}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                      {yuvaNaturals.name}
                    </h3>
                    <p className="text-sm sm:text-base text-muted leading-relaxed">
                      {yuvaNaturals.overview}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {yuvaNaturals.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-void border border-subtle font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {yuvaNaturals.liveUrl && (
                      <div className="pt-2">
                        <a
                          href={yuvaNaturals.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-void border border-subtle hover:border-cyan/50 text-xs sm:text-sm font-semibold text-cyan transition-colors"
                        >
                          <span>Visit {yuvaNaturals.domainLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Desktop + Mobile Device Composition */}
                  <div className="lg:col-span-7 relative">
                    <div className="rounded-xl bg-void border border-subtle overflow-hidden shadow-2xl group">
                      <div className="px-3.5 py-2 border-b border-subtle flex items-center gap-1.5 bg-surface/60">
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="w-2 h-2 rounded-full bg-white/20" />
                        <span className="ml-2 font-mono text-[10px] text-muted">
                          {yuvaNaturals.domainLabel}
                        </span>
                      </div>
                      {yuvaNaturals.desktopImage && (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={yuvaNaturals.desktopImage}
                            alt={`${yuvaNaturals.name} desktop storefront`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 55vw"
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                    </div>

                    {yuvaNaturals.mobileImage && (
                      <div className="hidden sm:block absolute -bottom-4 -right-2 w-28 md:w-32 rounded-2xl bg-void border-2 border-strong shadow-2xl overflow-hidden">
                        <div className="relative aspect-[9/19]">
                          <Image
                            src={yuvaNaturals.mobileImage}
                            alt={`${yuvaNaturals.name} mobile view`}
                            fill
                            sizes="128px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )}

            {/* Curated Verified Index */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {curatedProjects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.04}>
                  <article className="h-full rounded-2xl bg-surface/70 border border-subtle hover:border-strong p-6 flex flex-col justify-between transition-colors">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-md border font-mono text-[10px] ${getBadgeStyle(
                            project.classification
                          )}`}
                        >
                          {project.classification}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {project.sector}
                        </span>
                      </div>

                      <h3 className="font-display font-semibold text-lg text-ink">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-subtle flex items-center justify-between gap-3">
                      <Link
                        href={`/portfolio#${project.slug}`}
                        className="text-xs font-semibold text-ink hover:text-cyan transition-colors"
                      >
                        Case Details
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-cyan hover:text-white transition-colors"
                        >
                          <span>{project.domainLabel || 'Live'}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Compact Delivery Process */}
        <section className="py-14 sm:py-20 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                  Engineering Process
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1.5">
                  Discover → Design → Develop → Deploy → Support
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {processSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="rounded-xl bg-surface/60 border border-subtle p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] text-cyan">{step.num}</span>
                      <Icon className="w-4 h-4 text-muted" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-semibold text-base text-ink">
                      {step.title}
                    </h3>
                    <p className="text-xs text-muted">{step.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Dual User Journey CTA */}
        <section className="py-14 sm:py-20 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-surface/80 border border-subtle p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                  Student Journey
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                  Start learning or pick a final-year kit.
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  Practice web engineering on SkillQuest or download our free VeriCred (KIT-07) architecture bundle.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/academy"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors"
                >
                  <span>Explore Academy</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-void border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors"
                >
                  <span>Project Store</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-surface/80 border border-subtle p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-violet">
                  Business &amp; Institutional Journey
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                  Build reliable software with our studio.
                </h2>
                <p className="text-sm text-muted leading-relaxed">
                  Launch custom websites, e-commerce platforms, or school and college management systems tailored to your workflow.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-violet hover:bg-white hover:text-void text-white text-sm font-semibold transition-colors"
                >
                  <span>Build With Us</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-void border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors"
                >
                  <span>View Services</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
