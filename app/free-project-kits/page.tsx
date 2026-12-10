import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectKitCard from '@/components/ProjectKitCard';
import KitEnquiryForm from '@/components/KitEnquiryForm';
import { getFreeProjectKits } from '@/data/projectKits';

export const metadata: Metadata = {
  title: 'Free Project Kits & Sample Resources | SparkNexz',
  description:
    'Download verified free sample final-year project kits from SparkNexz, including KIT-07 Decentralized Credential Verifier with source code, synopsis, review decks, and one-click runner.',
  alternates: {
    canonical: '/free-project-kits',
  },
  openGraph: {
    title: 'Free Project Kits & Sample Resources | SparkNexz',
    description:
      'Download KIT-07 Decentralized Credential Verifier for free — complete source code, phase-wise review presentations, project report reference, synopsis, viva guide, and one-click runner.',
    type: 'website',
    images: [
      {
        url: '/images/kits/SparkNexz_KIT07_Preview.png',
        width: 1280,
        height: 720,
        alt: 'VeriCred KIT-07 Decentralized Credential Verifier Preview',
      },
    ],
  },
};

export default function FreeProjectKitsPage() {
  const freeKits = getFreeProjectKits();
  const primaryKit = freeKits[0];

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-28">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 sm:pb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SPARKNEXZ ACADEMY • FREE RESOURCES</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.06]">
              Free Project Kits
            </h1>

            <p className="text-sm sm:text-base text-muted mt-4 leading-relaxed max-w-2xl">
              Download our verified sample project kit at zero cost and without any login wall. Inspect the code structure, academic documentation, and local runner before choosing a premium final-year kit.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success border border-success/25 font-mono text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                No Mandatory Login
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy text-ink border border-subtle font-mono text-xs font-semibold">
                <Layers className="w-3.5 h-3.5 text-cyan" aria-hidden="true" />
                Verified Academic Bundle
              </span>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {freeKits.map((kit) => (
              <ProjectKitCard
                key={kit.id}
                kit={kit}
                source="free-project-kits-page"
              />
            ))}

            <aside className="bg-navy/85 text-ink rounded-2xl p-7 sm:p-9 border border-subtle flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded bg-cyan/10 text-cyan border border-cyan/25 font-mono text-[11px] font-bold uppercase">
                  10 Specialized Final-Year Kits
                </span>

                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-4 leading-snug">
                  Ready for a Full Custom or Premium Project Kit?
                </h2>

                <p className="text-sm text-muted mt-3 leading-relaxed">
                  Explore our 10 submission-ready final-year kits across Agentic AI, Next-Gen Full-Stack, and Cybersecurity — available in Standard (₹1,999) and Pro + AnyDesk Live Setup (₹3,999).
                </p>

                <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-ink/90">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                    <span>Custom college title &amp; UI branding tweaks</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                    <span>60-page IEEE base report &amp; UML/DFD/ER diagrams</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                    <span>Live AnyDesk installation &amp; 1-on-1 viva walkthrough</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-subtle flex flex-col sm:flex-row gap-3">
                <Link
                  href="/#projects"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors flex-1"
                >
                  <span>Explore Premium Project Kits</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Contact SparkNexz</span>
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {primaryKit && (
          <section className="bg-navy/35 border-y border-subtle py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-cyan">
                    {primaryKit.id} • Visual Preview
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl text-ink mt-1">
                    Project Preview Screenshots
                  </h2>
                </div>
                <Link
                  href={`/free-project-kits/${primaryKit.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan hover:underline"
                >
                  <span>Open Full Project Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className={primaryKit.screenshots.length === 1 ? 'max-w-4xl' : 'grid grid-cols-1 md:grid-cols-3 gap-6'}>
                {primaryKit.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="bg-navy rounded-2xl border border-subtle overflow-hidden"
                  >
                    <div className="aspect-[16/10] relative bg-void overflow-hidden border-b border-subtle">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 896px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs font-medium text-ink/90">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <KitEnquiryForm
            kitId={primaryKit?.id}
            kitTitle={primaryKit?.title}
          />
        </section>
      </main>

      <Footer />
    </>
  );
}
