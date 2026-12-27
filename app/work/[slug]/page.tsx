import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getClientProjectBySlug, verifiedClientProjects } from '@/data/work';

interface WorkDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return verifiedClientProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getClientProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found | SparkNexz' };

  return {
    title: `${project.name} — Client Case Study | SparkNexz`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const project = getClientProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Client Work</span>
            </Link>
          </nav>

          <div className="space-y-5 max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan">
              {project.index} / {project.category}
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight leading-[1.05]">
              {project.name}
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              {project.overview}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Visit Live Website ({project.domain})</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href={`/contact?track=${encodeURIComponent(project.briefCategory)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy border border-subtle hover:border-cyan/40 text-ink text-xs sm:text-sm font-medium transition-colors"
              >
                <span>Start a Similar Project</span>
              </Link>
            </div>
          </div>

          {/* Presentation Frame */}
          <div className="mt-12 rounded-2xl bg-navy/85 border border-subtle overflow-hidden">
            <div className="px-4 py-3 bg-void border-b border-subtle flex items-center justify-between font-mono text-xs">
              <span className="inline-flex items-center gap-1.5 text-ink">
                <Lock className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                {project.domain}
              </span>
              <span className="text-success">● LIVE IN PRODUCTION</span>
            </div>
            {project.desktopImage ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 bg-void">
                <div className="lg:col-span-9 relative aspect-[16/10] border-b lg:border-b-0 lg:border-r border-subtle">
                  <Image
                    src={project.desktopImage}
                    alt={`${project.name} desktop storefront`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 75vw"
                    className="object-cover object-top"
                  />
                </div>
                {project.mobileImage && (
                  <div className="lg:col-span-3 relative aspect-[9/16] max-h-[420px] mx-auto w-full max-w-[240px] my-4 rounded-xl overflow-hidden border border-subtle">
                    <Image
                      src={project.mobileImage}
                      alt={`${project.name} mobile storefront`}
                      fill
                      sizes="240px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
              </div>
            ) : (
              <div className={`p-10 sm:p-16 bg-gradient-to-br ${project.gradient}`}>
                <p className="font-mono text-xs uppercase tracking-widest text-muted">
                  Domain Currently Parked • Ready for Client Screen Recording / Screenshots
                </p>
                <p className="font-display font-bold text-3xl sm:text-5xl text-ink mt-3">
                  {project.name}
                </p>
              </div>
            )}
          </div>

          {/* Requirements & Implemented Features */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="rounded-2xl bg-navy/70 border border-subtle p-7 space-y-4">
              <h2 className="font-display font-bold text-2xl text-ink">
                Documented Scope &amp; Goals
              </h2>
              <ul className="space-y-3">
                {project.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-sm text-muted leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-navy/70 border border-subtle p-7 space-y-4">
              <h2 className="font-display font-bold text-2xl text-ink">
                Implemented Features
              </h2>
              <ul className="space-y-3">
                {project.implementedFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-ink/90 leading-relaxed">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-cyan/15 text-cyan flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Tech Stack */}
          <section className="mt-10 rounded-2xl bg-navy/50 border border-subtle p-7">
            <span className="font-mono text-xs uppercase tracking-wider text-muted">
              Technology Stack
            </span>
            <div className="flex flex-wrap gap-2.5 mt-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-lg bg-void border border-subtle font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
