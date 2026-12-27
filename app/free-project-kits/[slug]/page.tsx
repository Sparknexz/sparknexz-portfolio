import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, FileArchive, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DownloadKitButton from '@/components/DownloadKitButton';
import KitEnquiryForm from '@/components/KitEnquiryForm';
import { getKitBySlug, projectKitsCatalog } from '@/data/projectKits';

interface KitDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectKitsCatalog.map((kit) => ({ slug: kit.slug }));
}

export async function generateMetadata({ params }: KitDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const kit = getKitBySlug(slug);
  if (!kit) {
    return { title: 'Project Kit Not Found | SparkNexz' };
  }

  return {
    title: `${kit.id}: ${kit.title} (${kit.priceLabel}) | SparkNexz`,
    description: kit.description,
    alternates: {
      canonical: `/free-project-kits/${kit.slug}`,
    },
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

export default async function KitDetailPage({ params }: KitDetailPageProps) {
  const { slug } = await params;
  const kit = getKitBySlug(slug);
  if (!kit) {
    notFound();
  }

  const isFree = kit.priceType === 'free';

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-24 sm:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pb-24">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/free-project-kits"
              className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Free Project Kits</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded bg-cyan/10 text-cyan border border-cyan/25 font-mono text-xs font-bold">
                  {kit.id}
                </span>
                <span className="px-3 py-1 rounded bg-navy text-ink border border-subtle font-mono text-xs font-semibold">
                  {kit.category}
                </span>
                {isFree && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-success text-void font-mono text-xs font-bold uppercase">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    Free
                  </span>
                )}
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-[1.08]">
                {kit.title}
              </h1>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {kit.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {kit.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-navy border border-subtle font-mono text-xs text-ink/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-2 pt-2">
                {kit.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-success/15 text-success flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5 bg-navy/90 rounded-2xl border border-subtle p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-subtle">
                <div>
                  <span className="font-mono text-[11px] uppercase text-muted">
                    Price
                  </span>
                  <div className="font-display font-bold text-2xl text-ink">
                    {kit.priceLabel}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface text-cyan border border-subtle font-mono text-[11px] font-semibold">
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

              <div className="mt-5 pt-5 border-t border-subtle space-y-2.5">
                <Link
                  href="/#projects"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-surface hover:bg-surface/70 text-ink hover:text-cyan border border-subtle text-xs font-semibold transition-colors"
                >
                  <span>Explore Premium Project Kits</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/#contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-void hover:bg-surface text-muted hover:text-ink border border-subtle text-xs font-medium transition-colors"
                >
                  <span>Contact SparkNexz</span>
                </Link>
              </div>
            </aside>
          </div>

          <section className="mt-14 sm:mt-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-6">
              Verified Kit Contents
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {kit.verifiedContents
                .filter((item) => item.verified)
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-navy/75 rounded-2xl border border-subtle p-5"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink">
                        <span className="w-5 h-5 rounded-full bg-cyan/15 text-cyan flex items-center justify-center">
                          <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {item.label}
                      </span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed">{item.detail}</p>
                    <p className="mt-3 font-mono text-[11px] text-cyan bg-void px-2.5 py-1 rounded border border-subtle inline-block break-all">
                      {item.pathHint}
                    </p>
                  </div>
                ))}
            </div>
          </section>

          <section className="mt-14 sm:mt-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-6">
              Project Preview Screenshots
            </h2>
            <div className={kit.screenshots.length === 1 ? 'max-w-4xl' : 'grid grid-cols-1 md:grid-cols-3 gap-6'}>
              {kit.screenshots.map((shot) => (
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
          </section>

          <section className="mt-14 sm:mt-16 max-w-4xl">
            <KitEnquiryForm kitId={kit.id} kitTitle={kit.title} />
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
