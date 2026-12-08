import type { Metadata } from 'next';
import Link from 'next/link';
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
      <Navbar scrollProgress={0} activeChapter="FREE RESOURCES" />

      <main className="min-h-screen">
        {/* Hero Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 font-mono text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SPARKNEXZ FREE RESOURCES</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-obsidian tracking-tight leading-[1.08]">
              Free Project Kits
            </h1>

            <p className="text-sm sm:text-base text-stone-600 mt-4 leading-relaxed max-w-2xl">
              Download our verified sample project kit at zero cost and without any login wall. Inspect the code structure, academic documentation, and local runner before choosing a premium final-year kit.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage-soft text-sage border border-emerald-200 font-mono text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                No Mandatory Login
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-obsidian border border-hairline font-mono text-xs font-bold">
                <Layers className="w-3.5 h-3.5 text-cobalt" aria-hidden="true" />
                Verified Academic Bundle
              </span>
            </div>
          </div>
        </section>

        {/* Free Kits Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {freeKits.map((kit) => (
              <ProjectKitCard
                key={kit.id}
                kit={kit}
                source="free-project-kits-page"
              />
            ))}

            {/* Explore Premium Kits & Custom Engineering CTA Card */}
            <aside className="bg-obsidian text-alabaster rounded-3xl p-7 sm:p-9 border border-stone-800 flex flex-col justify-between shadow-xl">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-azure-light font-mono text-[11px] font-bold uppercase">
                  10 Specialized Final-Year Kits
                </span>

                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-4 leading-snug">
                  Ready for a Full Custom or Premium Project Kit?
                </h2>

                <p className="text-sm text-stone-300 mt-3 leading-relaxed">
                  Explore our 10 submission-ready final-year kits across Agentic AI, Next-Gen Full-Stack, and Cybersecurity — available in Standard (₹1,999) and Pro + AnyDesk Live Setup (₹3,999).
                </p>

                <ul className="mt-6 space-y-2.5 text-xs sm:text-sm text-stone-200">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-azure-light shrink-0" />
                    <span>Custom college title &amp; UI branding tweaks</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-azure-light shrink-0" />
                    <span>60-page IEEE base report &amp; UML/DFD/ER diagrams</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-azure-light shrink-0" />
                    <span>Live AnyDesk installation &amp; 1-on-1 viva walkthrough</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-800 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/#projects"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white text-xs sm:text-sm font-bold transition-colors flex-1"
                >
                  <span>Explore Premium Project Kits</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Contact SparkNexz</span>
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* Project Preview Screenshots Section */}
        {primaryKit && (
          <section className="bg-white/70 border-y border-hairline py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-cobalt">
                    {primaryKit.id} • Visual Preview
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-obsidian mt-1">
                    Project Preview Screenshots
                  </h2>
                </div>
                <Link
                  href={`/free-project-kits/${primaryKit.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cobalt hover:underline"
                >
                  <span>Open Full Project Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className={primaryKit.screenshots.length === 1 ? 'max-w-4xl' : 'grid grid-cols-1 md:grid-cols-3 gap-6'}>
                {primaryKit.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="bg-white rounded-2xl border border-hairline overflow-hidden shadow-md shadow-stone-200/40"
                  >
                    <div className="aspect-[16/10] bg-alabaster overflow-hidden border-b border-hairline">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs font-semibold text-obsidian">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Optional Contact & Email Enquiry with Explicit Consent */}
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
