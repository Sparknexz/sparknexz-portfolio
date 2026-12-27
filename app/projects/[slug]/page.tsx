import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Cpu,
  Terminal,
  HelpCircle,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DownloadKitButton from '@/components/DownloadKitButton';
import { getProjectStoreItemBySlug, projectStoreItems } from '@/data/projectStore';

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectStoreItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getProjectStoreItemBySlug(slug);
  if (!item) return { title: 'Project Not Found | SparkNexz' };

  return {
    title: `${item.id}: ${item.title} — SparkNexz Project Store`,
    description: item.overview,
    alternates: { canonical: `/projects/${item.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectStoreItemBySlug(slug);
  if (!project) notFound();

  const isFree = project.availability === 'Free';
  const whatsappText = encodeURIComponent(
    `Hi SparkNexz! I would like to enquire about ${project.id}: ${project.title}.`
  );

  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <nav aria-label="Breadcrumb">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted hover:text-cyan transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Project Store</span>
            </Link>
          </nav>

          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-cyan">{project.id}</span>
                <span className="text-muted">•</span>
                <span className="font-mono text-xs text-muted">{project.category}</span>
                <span className="text-muted">•</span>
                <span className="font-mono text-xs text-muted">
                  Difficulty: {project.difficulty}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border font-mono text-[11px] ${
                    isFree
                      ? 'bg-success/10 text-success border-success/30'
                      : 'bg-violet/10 text-violet border-violet/30'
                  }`}
                >
                  {isFree && <ShieldCheck className="w-3 h-3" aria-hidden="true" />}
                  <span>{project.availability}</span>
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink tracking-tight leading-[1.08]">
                {project.title}
              </h1>

              <p className="text-base sm:text-lg text-muted leading-relaxed">
                {project.overview}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-surface border border-subtle font-mono text-xs text-ink/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Panel */}
            <div className="lg:col-span-4 rounded-2xl bg-surface border border-subtle p-6 space-y-4">
              <h2 className="font-display font-semibold text-lg text-ink">
                {isFree ? 'Free Sample Kit Download' : 'Project Kit Enquiry'}
              </h2>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {isFree
                  ? 'Download the complete verified ZIP bundle directly without login or email walls.'
                  : 'Connect with SparkNexz on WhatsApp for kit walkthrough, setup support, and academic documentation details.'}
              </p>

              {isFree && project.freeDownloadEndpoint && project.freeDownloadFilename ? (
                <DownloadKitButton
                  kitId={project.id}
                  kitTitle={project.title}
                  apiEndpoint={project.freeDownloadEndpoint}
                  archiveFilename={project.freeDownloadFilename}
                  source="project-detail"
                  label="Download Free Kit (ZIP)"
                />
              ) : null}

              <a
                href={`https://wa.me/919344110269?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-colors ${
                  isFree
                    ? 'bg-void border border-subtle hover:border-cyan/50 text-ink hover:text-cyan'
                    : 'bg-cyan hover:bg-white text-void'
                }`}
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Screenshots (when available) */}
          {project.screenshots.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-ink">
                Screenshots &amp; Architecture Diagrams
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="rounded-2xl bg-surface border border-subtle overflow-hidden"
                  >
                    <div className="relative aspect-video bg-void">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-contain p-2"
                      />
                    </div>
                    <figcaption className="px-4 py-3 border-t border-subtle text-xs text-muted">
                      {shot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* Problem Statement & Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7 space-y-3">
              <h2 className="font-display font-semibold text-xl text-ink">
                Problem Statement
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                {project.problemStatement}
              </p>
            </section>

            <section className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7 space-y-3">
              <h2 className="font-display font-semibold text-xl text-ink">
                Key Features
              </h2>
              <ul className="space-y-2 text-sm text-ink/90">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-cyan shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Architecture, Demo, Documentation, Setup, Viva */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl bg-surface border border-subtle p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>System Architecture</span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {project.architecture}
              </p>
            </section>

            <section className="rounded-2xl bg-surface border border-subtle p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-violet font-mono text-xs uppercase">
                <Terminal className="w-4 h-4" aria-hidden="true" />
                <span>Demo &amp; Setup Guide</span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {project.demoInfo}
              </p>
              <p className="text-sm text-ink/90 leading-relaxed">
                {project.setupGuide}
              </p>
            </section>

            <section className="rounded-2xl bg-surface border border-subtle p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-success font-mono text-xs uppercase">
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Documentation Included</span>
              </div>
              <ul className="space-y-1.5 text-sm text-muted">
                {project.documentation.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-success mt-2 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-surface border border-subtle p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-cyan font-mono text-xs uppercase">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>Viva Preparation</span>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {project.vivaPreparation}
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
