import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { academyCourses, SKILLQUEST_URL } from '@/data/academy';

export const metadata: Metadata = {
  title: 'Course Catalogue — SparkNexz Academy',
  description:
    'Explore SparkNexz Academy courses across HTML Fundamentals, CSS & Responsive Design, JavaScript, React Development, Git & GitHub, and Full-Stack Development.',
  alternates: { canonical: '/academy/courses' },
};

export default function AcademyCoursesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              COURSE CATALOGUE
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight leading-[1.06]">
              Structured Web &amp; Full-Stack Tracks
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Foundational tracks are active on{' '}
              <a
                href={SKILLQUEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan hover:underline"
              >
                SparkNexz SkillQuest
              </a>
              . Upcoming modules are clearly marked Coming Soon while SkillQuest V2 is under active development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {academyCourses.map((course) => {
              const isAvailable = course.status === 'Available on SkillQuest';
              return (
                <article
                  key={course.id}
                  className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted">
                        {course.roadmapStep} • {course.level}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-[11px] ${
                          isAvailable
                            ? 'bg-success/10 text-success border-success/30'
                            : 'bg-violet/10 text-violet border-violet/30'
                        }`}
                      >
                        {isAvailable ? (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{course.status}</span>
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display font-semibold text-xl sm:text-2xl text-ink">
                        {course.title}
                      </h2>
                      <p className="text-sm text-muted mt-2 leading-relaxed">
                        {course.summary}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        Key Topics
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink/90">
                        {course.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan mt-1.5 shrink-0" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl bg-void border border-subtle p-3.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Practical Task
                      </p>
                      <p className="text-xs sm:text-sm text-ink mt-1">
                        {course.practicalTask}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-subtle flex items-center justify-between gap-3">
                    {isAvailable ? (
                      <a
                        href={SKILLQUEST_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <span>Practice on SkillQuest</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        href="/contact?track=Academy+Courses"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-void border border-subtle hover:border-strong text-ink text-xs sm:text-sm font-medium transition-colors"
                      >
                        <span>Notify Me / Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                    <span className="font-mono text-[11px] text-muted">
                      {course.category}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
