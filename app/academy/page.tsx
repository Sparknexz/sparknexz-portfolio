import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ExternalLink,
  BookOpen,
  Layers,
  Award,
  CheckCircle2,
  Sparkles,
  Package,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AcademyRoadmapClient from '@/components/AcademyRoadmapClient';
import { academyCourses, academyPillars, SKILLQUEST_URL } from '@/data/academy';

export const metadata: Metadata = {
  title: 'SparkNexz Academy — Structured Coding Roadmaps & SkillQuest',
  description:
    'Learn HTML, CSS, JavaScript, React, Git, and Full-Stack development through structured roadmaps, interactive coding tasks on SkillQuest, and project-based learning.',
  alternates: { canonical: '/academy' },
};

export default function AcademyPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Header */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
                SPARKNEXZ ACADEMY
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
                Practical technical education built around real code.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
                Designed for college students and aspiring developers who want structured learning roadmaps, interactive coding tasks on SkillQuest, and hands-on project experience.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href={SKILLQUEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors"
                >
                  <span>Launch SkillQuest</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/academy/courses"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-surface hover:bg-surface-elevated border border-subtle hover:border-strong text-ink text-sm font-medium transition-colors"
                >
                  <span>Browse Course Catalogue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* SkillQuest Integration Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan/10 border border-cyan/30 font-mono text-[11px] text-cyan">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Interactive Platform</span>
                  </span>
                  <span className="font-mono text-[11px] text-success">Live</span>
                </div>

                <div>
                  <h2 className="font-display font-bold text-2xl text-ink">
                    SparkNexz SkillQuest
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    Practice HTML, CSS, and JavaScript through gamified coding modules, structured checkpoints, and interactive tasks.
                  </p>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-ink/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" aria-hidden="true" />
                    <span>Interactive coding &amp; practical exercises</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" aria-hidden="true" />
                    <span>Gamified learning milestones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan shrink-0" aria-hidden="true" />
                    <span>SkillQuest V2 curriculum expansion in progress</span>
                  </li>
                </ul>

                <a
                  href={SKILLQUEST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-void border border-subtle hover:border-cyan/50 text-ink hover:text-cyan text-sm font-semibold transition-colors"
                >
                  <span>Open SkillQuest Platform</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          {/* Interactive Learning Roadmap */}
          <AcademyRoadmapClient />

          {/* Learning Pillars */}
          <section className="space-y-8">
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
                How You Learn
              </span>
              <h2 className="font-display font-bold text-3xl text-ink mt-2">
                From fundamentals to project deployment.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academyPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-surface border border-subtle p-6 space-y-2.5"
                >
                  <h3 className="font-display font-semibold text-lg text-ink">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Structured Roadmap Preview */}
          <section className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet">
                  Curriculum Roadmap
                </span>
                <h2 className="font-display font-bold text-3xl text-ink mt-2">
                  Core Engineering Tracks
                </h2>
              </div>
              <Link
                href="/academy/courses"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white transition-colors"
              >
                <span>View Full Course Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {academyCourses.map((course) => {
                const isAvailable = course.status === 'Available on SkillQuest';
                return (
                  <article
                    key={course.id}
                    className="rounded-2xl bg-surface border border-subtle p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-muted">
                          {course.roadmapStep}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-md border font-mono text-[11px] ${
                            isAvailable
                              ? 'bg-success/10 text-success border-success/30'
                              : 'bg-violet/10 text-violet border-violet/30'
                          }`}
                        >
                          {course.status}
                        </span>
                      </div>

                      <h3 className="font-display font-semibold text-lg text-ink">
                        {course.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed">
                        {course.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-subtle flex items-center justify-between text-xs">
                      <span className="font-mono text-muted">{course.level}</span>
                      <Link
                        href="/academy/courses"
                        className="font-semibold text-cyan hover:text-white transition-colors inline-flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Bottom Cross-Links: Certifications & Project Store */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-surface border border-subtle p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/25 flex items-center justify-center text-cyan">
                  <Award className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-xl text-ink">
                  Assessments &amp; Completion Certificates
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Learn how SparkNexz evaluates practical tasks, project submissions, and issues course completion certificates.
                </p>
              </div>
              <Link
                href="/certifications"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:text-white transition-colors"
              >
                <span>Read Certification Policy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl bg-surface border border-subtle p-7 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-violet/10 border border-violet/25 flex items-center justify-center text-violet">
                  <Package className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display font-semibold text-xl text-ink">
                  Final-Year Project Kits
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Looking for complete academic project architectures with setup guides and viva preparation? Explore the Project Store.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-violet hover:text-white transition-colors"
              >
                <span>Explore Project Store</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
