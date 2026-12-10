import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { verifiedClientProjects } from '@/data/work';

export const metadata: Metadata = {
  title: 'Selected Work & Client Portfolio | SparkNexz',
  description:
    "Explore live production websites engineered by SparkNexz, including Yuva's Petcare and Yuva Naturals.",
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-success">
              LIVE CLIENT PORTFOLIO
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Shipped &amp; live in production.
            </h1>
            <p className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
              Verified client deployments engineered by SparkNexz. Every project below is live on the web and linked directly for inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {verifiedClientProjects.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl bg-navy/85 border border-subtle overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="px-4 py-3 bg-void border-b border-subtle flex items-center justify-between text-[11px] font-mono">
                    <span className="inline-flex items-center gap-1.5 text-ink/90">
                      <Lock className="w-3 h-3 text-success" aria-hidden="true" />
                      {project.domain}
                    </span>
                    <span className="text-success">● LIVE</span>
                  </div>

                  {project.desktopImage ? (
                    <div className="relative aspect-[16/10] w-full bg-void border-b border-subtle">
                      <Image
                        src={project.desktopImage}
                        alt={`${project.name} live website`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className={`p-8 bg-gradient-to-br ${project.gradient} border-b border-subtle`}>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Domain Currently Parked • Recording Slot Ready
                      </span>
                      <h2 className="font-display font-bold text-3xl text-ink mt-2">
                        {project.name}
                      </h2>
                      <p className="font-mono text-xs text-cyan mt-1">{project.category}</p>
                    </div>
                  )}

                  <div className="p-7 space-y-4">
                    <p className="text-sm text-muted leading-relaxed">{project.overview}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded bg-void border border-subtle font-mono text-[11px] text-ink/85"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-cyan hover:bg-white text-void text-xs font-semibold transition-colors"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-surface hover:bg-surface/70 border border-subtle text-ink text-xs font-medium transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
