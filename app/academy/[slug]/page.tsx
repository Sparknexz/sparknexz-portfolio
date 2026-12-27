import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getProjectBySlug, getProjectSlug, projectsData } from '@/data/projects';

interface AcademyDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((kit) => ({ slug: getProjectSlug(kit) }));
}

export async function generateMetadata({ params }: AcademyDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const kit = getProjectBySlug(slug);
  if (!kit) return { title: 'Project Kit Not Found | SparkNexz Academy' };

  return {
    title: `${kit.id}: ${kit.title} | SparkNexz Academy`,
    description: kit.desc,
    alternates: { canonical: `/academy/${getProjectSlug(kit)}` },
  };
}

export default async function AcademyDetailPage({ params }: AcademyDetailProps) {
  const { slug } = await params;
  const kit = getProjectBySlug(slug);
  if (!kit) notFound();

  const stdMsg = encodeURIComponent(
    `Hi SparkNexz! I want the *Standard Kit (₹1,999)* for ${kit.id}: ${kit.title}.`
  );
  const proMsg = encodeURIComponent(
    `Hi SparkNexz! I want the *Pro AnyDesk Setup Kit (₹3,999)* for ${kit.id}: ${kit.title}.`
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Academy Catalogue</span>
            </Link>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="px-3 py-1 rounded bg-cyan/10 text-cyan border border-cyan/25 font-bold">
                  {kit.id}
                </span>
                <span className="px-3 py-1 rounded bg-navy text-ink border border-subtle">
                  {kit.domainLabel}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-[1.08]">
                {kit.title}
              </h1>

              <p className="text-base text-muted leading-relaxed">{kit.desc}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                {kit.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-md bg-navy border border-subtle font-mono text-xs text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {kit.id === 'KIT-07' && (
                <div className="pt-2">
                  <Link
                    href="/free-project-kits/decentralized-credential-verifier"
                    className="inline-flex items-center gap-2 text-xs font-mono text-success hover:underline"
                  >
                    <span>Free VeriCred sample version available for instant download →</span>
                  </Link>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5 rounded-2xl bg-navy/90 border border-subtle p-6 sm:p-7 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase text-cyan">
                  Bundle Packages
                </span>
                <div className="mt-4 grid grid-cols-2 gap-4 pb-5 border-b border-subtle">
                  <div>
                    <span className="font-mono text-[10px] text-muted block">STANDARD</span>
                    <span className="font-display font-bold text-2xl text-ink">₹1,999</span>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] text-success block">PRO + ANYDESK</span>
                    <span className="font-display font-bold text-2xl text-cyan">₹3,999</span>
                  </div>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs text-ink/90">
                {[
                  'Full Frontend + Backend Source Code',
                  'SQL / JSON Database Schema & Sample Data',
                  '60-Page Editable Base Report (.DOCX)',
                  'Review 1, 2 & Final Presentations (.PPTX)',
                  'Architecture, UML, DFD & ER Diagrams',
                  'Pro includes 1-on-1 Live AnyDesk Laptop Setup',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-cyan mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2.5 pt-2">
                <a
                  href={`https://wa.me/919344110269?text=${proMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                >
                  <span>Order Pro + AnyDesk (₹3,999)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/919344110269?text=${stdMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center py-3.5 px-4 rounded-xl bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs font-medium transition-colors"
                >
                  Order Standard Bundle (₹1,999)
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
