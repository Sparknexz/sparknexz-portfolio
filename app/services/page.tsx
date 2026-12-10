import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CapabilityDemoVisual from '@/components/CapabilityDemoVisual';
import { studioServices } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services | SparkNexz — Digital Product & Web Engineering Studio',
  description:
    'Explore SparkNexz digital engineering services: Business Websites & E-commerce, Custom Web Applications, Booking & Management Systems, and Startup MVP Development.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              STUDIO SERVICES
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Engineering built around real business needs.
            </h1>
            <p className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
              From conversion-focused storefronts to multi-role web software and startup MVPs, every system is engineered with clean code, transparent milestones, and direct founder communication.
            </p>
          </div>

          <div className="space-y-16">
            {studioServices.map((svc, idx) => (
              <section
                key={svc.slug}
                className="pt-12 border-t border-subtle grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
              >
                <div className={`lg:col-span-5 space-y-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3 font-mono text-xs text-cyan">
                    <span>{svc.num}</span>
                    <span className="w-6 h-[1px] bg-cyan/40" aria-hidden="true" />
                    <span>{svc.deliveryWindow}</span>
                    <span className="text-muted">•</span>
                    <span>{svc.startingPrice}</span>
                  </div>

                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">
                    {svc.title}
                  </h2>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {svc.intro}
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-ink/90 pt-1">
                    {svc.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${svc.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contact?track=${encodeURIComponent(svc.briefCategory)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-ink hover:text-cyan transition-colors"
                    >
                      <span>Request Quote</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <CapabilityDemoVisual type={svc.demoType} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
