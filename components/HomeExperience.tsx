'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Code2,
  Package,
  Compass,
  PenTool,
  Terminal,
  Rocket,
  LifeBuoy,
  ExternalLink,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LearnBuildDeployVisual from '@/components/home/LearnBuildDeployVisual';
import { Reveal } from '@/components/motion/MotionPrimitives';
import { portfolioItems, ProjectClassification } from '@/data/portfolio';

const divisions = [
  {
    id: 'academy',
    title: 'SparkNexz Academy',
    badge: 'Education & SkillQuest',
    description:
      'Structured web development roadmaps, interactive coding tasks, and project-based learning integrated with our SkillQuest platform.',
    ctaLabel: 'Explore Academy',
    href: '/academy',
    icon: GraduationCap,
    accentBorder: 'hover:border-cyan/40',
    iconWrap: 'bg-cyan/10 text-cyan border-cyan/25',
    ctaClass: 'text-cyan hover:text-white',
  },
  {
    id: 'studio',
    title: 'SparkNexz Software Studio',
    badge: 'Custom Engineering',
    description:
      'Business websites, e-commerce storefronts, institutional management systems, admin dashboards, and AI-powered web applications.',
    ctaLabel: 'View Services',
    href: '/services',
    icon: Code2,
    accentBorder: 'hover:border-violet/40',
    iconWrap: 'bg-violet/10 text-violet border-violet/25',
    ctaClass: 'text-violet hover:text-white',
  },
  {
    id: 'store',
    title: 'SparkNexz Project Store',
    badge: 'Academic Project Kits',
    description:
      'Well-documented final-year engineering & MCA project kits with source code, architecture diagrams, setup guides, and viva preparation.',
    ctaLabel: 'Browse Project Kits',
    href: '/projects',
    icon: Package,
    accentBorder: 'hover:border-success/40',
    iconWrap: 'bg-success/10 text-success border-success/25',
    ctaClass: 'text-success hover:text-white',
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discover',
    detail: 'Align on goals, user workflows, and technical scope.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'Design',
    detail: 'Structure clean interfaces, information hierarchy, and data models.',
    icon: PenTool,
  },
  {
    num: '03',
    title: 'Develop',
    detail: 'Engineer modular, responsive codebases with clean APIs.',
    icon: Terminal,
  },
  {
    num: '04',
    title: 'Deploy',
    detail: 'Ship to edge cloud hosting with SSL, SEO, and performance checks.',
    icon: Rocket,
  },
  {
    num: '05',
    title: 'Support',
    detail: 'Provide ongoing maintenance, updates, and technical guidance.',
    icon: LifeBuoy,
  },
];

function getClassificationStyle(classification: ProjectClassification): string {
  switch (classification) {
    case 'Completed Client Project':
      return 'bg-success/10 text-success border-success/30';
    case 'Internal Product':
      return 'bg-cyan/10 text-cyan border-cyan/30';
    case 'Institutional System':
      return 'bg-violet/10 text-violet border-violet/30';
    case 'Demonstration Concept':
    default:
      return 'bg-surface text-muted border-strong';
  }
}

export default function HomeExperience() {
  const featuredProjects = portfolioItems.filter((item) => item.featuredOnHome);

  return (
    <>
      <Navbar />

      <main className="min-h-screen">
        {/* 1. Hero Section */}
        <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_75%_25%,rgba(0,217,255,0.10),rgba(139,92,246,0.06)_45%,transparent_75%)]"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-subtle font-mono text-xs text-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  <span>Technology &amp; Education Platform</span>
                </div>

                <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
                  Learn. Build.{' '}
                  <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
                    Deploy.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-muted leading-relaxed max-w-xl">
                  SparkNexz bridges the gap between technical education and real-world software development through interactive learning, practical projects, and professional digital solutions.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/academy"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <span>Explore Academy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-elevated border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
                  >
                    <span>Build With Us</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>

                <div className="pt-4 border-t border-subtle flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted">
                  <span>MSME Registered (UDYAM-TN-07-0162855)</span>
                  <span>Erode, Tamil Nadu</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <LearnBuildDeployVisual />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Business Divisions */}
        <section className="py-16 sm:py-24 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-12">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  Core Divisions
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
                  Three focused pillars under one roof.
                </h2>
                <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
                  Whether you are a student mastering practical engineering skills or a business launching production software, each division is built around real outcomes.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {divisions.map((div, index) => {
                const Icon = div.icon;
                return (
                  <Reveal key={div.id} delay={index * 0.06}>
                    <div
                      className={`h-full rounded-2xl bg-surface border border-subtle ${div.accentBorder} p-6 sm:p-7 flex flex-col justify-between transition-colors`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-3">
                          <div
                            className={`w-11 h-11 rounded-xl border flex items-center justify-center ${div.iconWrap}`}
                          >
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
                            {div.badge}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-xl text-ink">
                          {div.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {div.description}
                        </p>
                      </div>

                      <div className="pt-6 mt-6 border-t border-subtle">
                        <Link
                          href={div.href}
                          className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${div.ctaClass}`}
                        >
                          <span>{div.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Featured Projects */}
        <section className="py-16 sm:py-24 border-t border-subtle bg-surface/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                  Featured Work &amp; Products
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
                  Real builds, internal products, and concepts.
                </h2>
                <p className="text-sm sm:text-base text-muted mt-2.5 leading-relaxed">
                  We clearly distinguish completed client deliveries, internal products, institutional systems, and demonstration concepts.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white transition-colors shrink-0"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <Reveal key={project.slug} delay={index * 0.04}>
                  <article className="h-full rounded-2xl bg-surface border border-subtle hover:border-strong p-6 flex flex-col justify-between transition-colors">
                    <div className="space-y-4">
                      {project.desktopImage && (
                        <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-void border border-subtle">
                          <Image
                            src={project.desktopImage}
                            alt={`${project.name} preview`}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover object-top"
                          />
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md border font-mono text-[11px] ${getClassificationStyle(
                            project.classification
                          )}`}
                        >
                          {project.classification}
                        </span>
                        <span className="font-mono text-[11px] text-muted">
                          {project.sector}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display font-semibold text-lg text-ink">
                          {project.name}
                        </h3>
                        <p className="text-sm text-muted mt-1.5 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-void border border-subtle font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-subtle flex items-center justify-between gap-3">
                      <Link
                        href={`/portfolio#${project.slug}`}
                        className="text-xs font-semibold text-ink hover:text-cyan transition-colors"
                      >
                        Project Details
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-cyan hover:text-white transition-colors"
                        >
                          <span>{project.domainLabel || 'Visit'}</span>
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

        {/* 4. How We Work */}
        <section className="py-16 sm:py-24 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="max-w-2xl mb-12">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                  How We Work
                </span>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight mt-2">
                  From discovery to long-term support.
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal key={step.num} delay={index * 0.05}>
                    <div className="h-full rounded-2xl bg-surface border border-subtle p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-cyan">{step.num}</span>
                        <Icon className="w-4 h-4 text-muted" aria-hidden="true" />
                      </div>
                      <h3 className="font-display font-semibold text-lg text-ink">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Final Dual-Audience CTA */}
        <section className="py-16 sm:py-24 border-t border-subtle">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* For Students */}
              <div className="rounded-2xl bg-surface border border-subtle p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                    For Students &amp; Learners
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                    Build practical skills and academic projects.
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    Start with structured web development tracks on SkillQuest or explore documented final-year project kits with setup guides and viva preparation.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/academy"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors"
                  >
                    <span>Explore Academy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-void border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors"
                  >
                    <span>Browse Project Store</span>
                  </Link>
                </div>
              </div>

              {/* For Businesses & Institutions */}
              <div className="rounded-2xl bg-surface border border-subtle p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-violet">
                    For Businesses &amp; Institutions
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                    Launch reliable websites and custom software.
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    Partner with SparkNexz Software Studio for business websites, e-commerce platforms, school management systems, and custom web applications.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-violet hover:bg-white hover:text-void text-white text-sm font-semibold transition-colors"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-void border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors"
                  >
                    <span>View Services</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
