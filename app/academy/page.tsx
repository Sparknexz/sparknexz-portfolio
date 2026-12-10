import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AcademyCatalogClient from '@/components/AcademyCatalogClient';
import DownloadKitButton from '@/components/DownloadKitButton';
import { getFreeProjectKits } from '@/data/projectKits';

export const metadata: Metadata = {
  title: 'SparkNexz Academy — Final-Year Engineering & MCA Project Kits',
  description:
    'Explore 10 submission-ready final-year engineering & MCA project kits across Agentic AI, Next-Gen Full-Stack, and Cybersecurity, plus the free VeriCred KIT-07 sample bundle.',
  alternates: { canonical: '/academy' },
};

export default function AcademyPage() {
  const freeKit = getFreeProjectKits()[0];

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-14">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              SPARKNEXZ ACADEMY
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Learn by building what&apos;s next.
            </h1>
            <p className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
              Complete academic project bundles for CSE, IT, BCA &amp; MCA students — tested source code, 60-page editable IEEE report, review presentations, and optional 1-on-1 AnyDesk local laptop setup.
            </p>
          </div>

          {/* Free Sample Kit Spotlight */}
          {freeKit && (
            <section className="rounded-2xl bg-navy/85 border border-subtle overflow-hidden grid grid-cols-1 lg:grid-cols-12 mb-16">
              <Link
                href={`/free-project-kits/${freeKit.slug}`}
                className="lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[220px] bg-void border-b lg:border-b-0 lg:border-r border-subtle overflow-hidden group"
              >
                {freeKit.screenshots[0] && (
                  <Image
                    src={freeKit.screenshots[0].src}
                    alt={freeKit.screenshots[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-void/90 backdrop-blur-md border border-subtle font-mono text-[11px] text-success">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>FREE SAMPLE • {freeKit.id}</span>
                </div>
              </Link>

              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] text-cyan uppercase tracking-wider">
                    {freeKit.domainTag} • No Login Required
                  </span>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-2">
                    {freeKit.title}
                  </h2>
                  <p className="text-sm text-muted mt-2.5 leading-relaxed">
                    {freeKit.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-subtle items-start">
                  <DownloadKitButton
                    kitId={freeKit.id}
                    kitTitle={freeKit.title}
                    apiEndpoint={freeKit.download.apiEndpoint}
                    archiveFilename={freeKit.download.archiveFilename}
                    source="academy-page"
                    label="Download Free Kit (12.3 MB)"
                  />
                  <Link
                    href={`/free-project-kits/${freeKit.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-sm font-medium transition-colors"
                  >
                    <span>Inspect Kit Contents</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </section>
          )}

          {/* Searchable 10-Kit Catalogue */}
          <section>
            <div className="mb-8">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                10 Specialized Final-Year Project Kits
              </h2>
              <p className="text-sm text-muted mt-1">
                Standard Bundle <span className="text-ink font-mono">₹1,999</span> • Pro + AnyDesk Setup <span className="text-cyan font-mono">₹3,999</span>
              </p>
            </div>
            <AcademyCatalogClient />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
