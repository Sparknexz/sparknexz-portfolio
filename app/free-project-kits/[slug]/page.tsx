import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, FileArchive, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DownloadKitButton from '@/components/DownloadKitButton';
import KitEnquiryForm from '@/components/KitEnquiryForm';
import { getKitBySlug, projectKitsCatalog } from '@/data/projectKits';

interface KitDetailPageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return projectKitsCatalog.map((kit) => ({ slug: kit.slug }));
}

export function generateMetadata({ params }: KitDetailPageProps): Metadata {
  const kit = getKitBySlug(params.slug);
  if (!kit) {
    return { title: 'Project Kit Not Found | SparkNexz' };
  }

  return {
    title: `${kit.id}: ${kit.title} (${kit.priceLabel}) | SparkNexz`,
    description: kit.description,
    openGraph: {
      title: `${kit.id}: ${kit.title} — ${kit.priceLabel} | SparkNexz`,
      description: kit.description,
      type: 'article',
      images: kit.screenshots[0]
        ? [
            {
              url: kit.screenshots[0].src,
              width: 1280,
              height: 720,
              alt: kit.screenshots[0].alt,
            },
          ]
        : undefined,
    },
  };
}

export default function KitDetailPage({ params }: KitDetailPageProps) {
  const kit = getKitBySlug(params.slug);
  if (!kit) {
    notFound();
  }

  const isFree = kit.priceType === 'free';

  return (
    <>
      <Navbar scrollProgress={0} activeChapter={`${kit.id} / DETAILS`} />

      <main className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/free-project-kits"
              className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-cobalt transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Free Project Kits</span>
            </Link>
          </nav>

          {/* Header Summary + Download Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 font-mono text-xs font-bold">
                  {kit.id}
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-obsidian border border-hairline font-mono text-xs font-bold">
                  {kit.category}
                </span>
                {isFree && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sage text-white font-mono text-xs font-bold uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Free
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian tracking-tight leading-[1.1]">
                {kit.title}
              </h1>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {kit.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {kit.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white border border-hairline font-mono text-xs font-semibold text-obsidian"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 pt-2">
                {kit.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-sage-soft text-sage flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Download Action Panel */}
            <aside className="lg:col-span-5 bg-white rounded-3xl border border-hairline p-6 sm:p-7 shadow-xl shadow-stone-200/40">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-hairline">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase text-stone-500">
                    Price
                  </span>
                  <div className="font-display font-extrabold text-2xl text-obsidian">
                    {kit.priceLabel}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cobalt-soft text-cobalt font-mono text-[11px] font-bold">
                  <FileArchive className="w-3.5 h-3.5" aria-hidden="true" />
                  {kit.download.estimatedSizeLabel}
                </span>
              </div>

              <div className="mt-5">
                {isFree && kit.download.enabled && (
                  <DownloadKitButton
                    kitId={kit.id}
                    kitTitle={kit.title}
                    apiEndpoint={kit.download.apiEndpoint}
                    archiveFilename={kit.download.archiveFilename}
                    source="kit-detail-page"
                  />
                )}
              </div>

              <div className="mt-5 pt-5 border-t border-hairline space-y-2.5">
                <Link
                  href="/#projects"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-alabaster hover:bg-cobalt-soft text-obsidian hover:text-cobalt border border-hairline text-xs font-bold transition-colors"
                >
                  <span>Explore Premium Project Kits</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-stone-100 text-stone-700 border border-hairline text-xs font-bold transition-colors"
                >
                  <span>Contact SparkNexz</span>
                </Link>
              </div>
            </aside>
          </div>

          {/* Verified Kit Contents Breakdown */}
          <section className="mt-14 sm:mt-16">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mb-6">
              Verified Kit Contents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {kit.verifiedContents
                .filter((item) => item.verified)
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-hairline p-5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-obsidian">
                        <span className="w-5 h-5 rounded-full bg-cobalt-soft text-cobalt flex items-center justify-center">
                          <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item.label}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{item.detail}</p>
                    <p className="mt-3 font-mono text-[11px] font-semibold text-cobalt bg-cobalt-soft/60 px-2.5 py-1 rounded-md inline-block">
                      {item.pathHint}
                    </p>
                  </div>
                ))}
            </div>
          </section>

          {/* Project Preview Screenshots */}
          <section className="mt-14 sm:mt-16">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mb-6">
              Project Preview Screenshots
            </h2>
            <div className={kit.screenshots.length === 1 ? 'max-w-4xl' : 'grid grid-cols-1 md:grid-cols-3 gap-6'}>
              {kit.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="bg-white rounded-2xl border border-hairline overflow-hidden shadow-md shadow-stone-200/40"
                >
                  <div className="aspect-[16/10] bg-alabaster overflow-hidden border-b border-hairline">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-semibold text-obsidian">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* Optional Enquiry Form */}
          <section className="mt-14 sm:mt-16 max-w-4xl">
            <KitEnquiryForm kitId={kit.id} kitTitle={kit.title} />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
