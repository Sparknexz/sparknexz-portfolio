import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service — SparkNexz',
  description:
    'Terms of Service governing SparkNexz website usage, Academy resources, Project Store kits, and Software Studio engagements.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 border-b border-subtle pb-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">
              LEGAL
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl text-ink">
              Terms of Service
            </h1>
            <p className="text-xs font-mono text-muted">
              SparkNexz • MSME UDYAM-TN-07-0162855 • Erode, Tamil Nadu
            </p>
          </div>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              1. Scope of Services
            </h2>
            <p>
              SparkNexz provides software development services, educational roadmaps via SparkNexz Academy, and academic project kits via SparkNexz Project Store. Specific commercial project timelines, deliverables, and pricing are agreed upon separately in writing for each client engagement.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              2. Academic Project Kits &amp; Educational Use
            </h2>
            <p>
              Project kits are provided as educational references, starter architectures, and learning materials. Students are responsible for understanding, customizing, and presenting their academic work in accordance with their institution&apos;s guidelines.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              3. Certifications Disclaimer
            </h2>
            <p>
              SparkNexz completion certificates are private course completion credentials issued by SparkNexz and are not government-recognized academic qualifications unless formally authorized.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              4. Contact
            </h2>
            <p>
              For questions regarding these terms, contact{' '}
              <a href="mailto:sparknexz@gmail.com" className="text-cyan hover:underline">
                sparknexz@gmail.com
              </a>{' '}
              or call +91 93441 10269.
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
