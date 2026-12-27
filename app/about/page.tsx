import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Code2, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About SparkNexz — Technology & Education Brand (Erode, TN)',
  description:
    'SparkNexz is an MSME-registered technology and education brand in Erode, Tamil Nadu (UDYAM-TN-07-0162855), bridging technical education and software engineering.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              ABOUT SPARKNEXZ
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
              Learn. Build. Deploy.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              SparkNexz is an MSME-registered technology and education brand based in Erode, Tamil Nadu. We bridge practical technical education and real-world software engineering across SparkNexz Academy, Software Studio, and Project Store.
            </p>
          </div>

          {/* Verified Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan uppercase">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>MSME Registration</span>
              </div>
              <p className="font-display font-bold text-xl text-ink mt-3">
                UDYAM-TN-07-0162855
              </p>
              <p className="text-xs text-muted mt-2 leading-relaxed">
                Registered Micro Enterprise under Government of India (NIC 62011 &amp; 62012 — Computer Programming &amp; Consultancy).
              </p>
            </div>

            <div className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-success uppercase">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Live Ecosystem</span>
              </div>
              <p className="font-display font-bold text-xl text-ink mt-3">
                Academy, Studio &amp; Store
              </p>
              <p className="text-xs text-muted mt-2 leading-relaxed">
                Powering SkillQuest learning modules, custom client websites, institutional workflows, and documented academic project kits.
              </p>
            </div>

            <div className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-violet uppercase">
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>Registered Location</span>
              </div>
              <p className="font-display font-bold text-xl text-ink mt-3">
                Erode, Tamil Nadu
              </p>
              <p className="text-xs text-muted mt-2 leading-relaxed">
                0143, Suriyampalayam, RN Pudhur, Erode, Tamil Nadu – 638005.
              </p>
            </div>
          </div>

          {/* Engineering Philosophy */}
          <section className="rounded-2xl bg-surface border border-subtle p-8 sm:p-10 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">
              Built for practical credibility
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
              We focus on clean, maintainable software and honest technical education. Every client build is engineered for fast mobile performance and clear conversion, while every student kit and course track emphasizes real implementation over passive theory.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/academy"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Explore Academy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-void border border-subtle hover:border-strong text-ink text-xs sm:text-sm font-medium transition-colors"
              >
                <span>Software Studio</span>
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-void border border-subtle hover:border-strong text-ink text-xs sm:text-sm font-medium transition-colors"
              >
                <span>View Portfolio</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
