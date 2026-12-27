import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { studioServices } from '@/data/services';

export const metadata: Metadata = {
  title: 'Software Studio & Services — SparkNexz',
  description:
    'Professional software development services from SparkNexz: business websites, e-commerce solutions, school & college management systems, custom web apps, CRM dashboards, AI apps, and support.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-violet">
              SPARKNEXZ SOFTWARE STUDIO
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
              Reliable software engineered for real business operations.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              We partner with small and medium businesses, startups, and educational institutions to build fast websites, management systems, and custom web applications.
            </p>
          </div>

          {/* 8 Services Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {studioServices.map((svc) => (
              <article
                key={svc.slug}
                className="rounded-2xl bg-surface border border-subtle hover:border-strong p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-cyan">{svc.num}</span>
                    <span className="font-mono text-[11px] text-muted uppercase tracking-wider">
                      {svc.shortTitle}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-display font-bold text-2xl text-ink">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-muted mt-2 leading-relaxed">
                      {svc.intro}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-void border border-subtle p-4 space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Customer Problem
                      </p>
                      <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                        {svc.customerProblem}
                      </p>
                    </div>
                    <div className="rounded-xl bg-void border border-subtle p-4 space-y-1.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan">
                        Proposed Solution
                      </p>
                      <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                        {svc.proposedSolution}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Business Benefits
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink/85">
                        {svc.businessBenefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-success shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2">
                        Typical Deliverables
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ink/85">
                        {svc.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet mt-1.5 shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-subtle flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/contact?track=${encodeURIComponent(svc.briefCategory)}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Request Proposal</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-muted hover:text-ink transition-colors"
                  >
                    <span>Service Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Studio CTA */}
          <section className="rounded-2xl bg-surface border border-subtle p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                Have a custom requirement or institutional project?
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Share your goals and scope with SparkNexz. We will respond with a clear technical approach and next steps.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-violet hover:bg-white hover:text-void text-white text-sm font-semibold transition-colors shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
