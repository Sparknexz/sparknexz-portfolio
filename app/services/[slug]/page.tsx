import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CapabilityDemoVisual from '@/components/CapabilityDemoVisual';
import { getServiceBySlug, studioServices } from '@/data/services';
import { getClientProjectBySlug } from '@/data/work';

interface ServiceDetailProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return studioServices.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: ServiceDetailProps): Metadata {
  const svc = getServiceBySlug(params.slug);
  if (!svc) return { title: 'Service Not Found | SparkNexz' };

  return {
    title: `${svc.title} | SparkNexz Services`,
    description: svc.intro,
    alternates: { canonical: `/services/${svc.slug}` },
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailProps) {
  const svc = getServiceBySlug(params.slug);
  if (!svc) notFound();

  const relatedClient = svc.relatedClientSlug
    ? getClientProjectBySlug(svc.relatedClientSlug)
    : undefined;

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Services</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-cyan">
                <span>SERVICE {svc.num}</span>
                <span className="text-muted">•</span>
                <span>{svc.deliveryWindow}</span>
                <span className="text-muted">•</span>
                <span>{svc.startingPrice}</span>
              </div>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.06]">
                {svc.title}
              </h1>

              <p className="text-base sm:text-lg text-muted leading-relaxed">
                {svc.intro}
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href={`/contact?track=${encodeURIComponent(svc.briefCategory)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Start a Project Brief</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy border border-subtle hover:border-cyan/40 text-ink text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>View Pricing</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <CapabilityDemoVisual type={svc.demoType} />
            </div>
          </div>

          {/* Problems Addressed & Capabilities */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-subtle">
            <section className="rounded-2xl bg-navy/70 border border-subtle p-7 sm:p-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                Business Problems Addressed
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">
                What this solves
              </h2>
              <ul className="space-y-3 pt-2">
                {svc.problemsAddressed.map((problem) => (
                  <li key={problem} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-navy/70 border border-subtle p-7 sm:p-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-wider text-success">
                Included Capabilities
              </span>
              <h2 className="font-display font-bold text-2xl text-ink">
                Technical deliverables
              </h2>
              <ul className="space-y-3 pt-2">
                {svc.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-ink/90 leading-relaxed">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-cyan/15 text-cyan flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Development Process */}
          <section className="mt-16 pt-12 border-t border-subtle">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan">
              Delivery Workflow
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-2 mb-8">
              How we build it
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {svc.processSteps.map((step) => (
                <div key={step.step} className="rounded-2xl bg-navy/50 border border-subtle p-6">
                  <span className="font-mono text-xs text-cyan">{step.step}</span>
                  <p className="text-sm text-muted mt-3 leading-relaxed">{step.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Related Client Work (Verified Only) */}
          {relatedClient && (
            <section className="mt-16 pt-12 border-t border-subtle">
              <div className="rounded-2xl bg-navy/85 border border-subtle p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <span className="font-mono text-xs uppercase tracking-wider text-success">
                    Related Live Client Build
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-2">
                    {relatedClient.name}
                  </h2>
                  <p className="text-sm text-muted mt-2 leading-relaxed">
                    {relatedClient.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <Link
                    href={`/work/${relatedClient.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={relatedClient.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-surface border border-subtle text-ink text-xs font-medium hover:border-cyan/40 transition-colors"
                  >
                    <span>{relatedClient.domain}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
