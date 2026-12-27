import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — SparkNexz',
  description:
    'Privacy Policy explaining how SparkNexz handles enquiry form submissions, downloads, and website communications.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="text-xs font-mono text-muted">
              SparkNexz • MSME UDYAM-TN-07-0162855 • Erode, Tamil Nadu
            </p>
          </div>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry through our contact form, we collect only the details you voluntarily provide: your name, email address, selected enquiry category, and project or course message.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              2. How We Use Your Information
            </h2>
            <p>
              We use submitted contact details solely to respond to your business, institutional, or student enquiry and to provide requested information about SparkNexz services, Academy courses, or Project Store kits. We do not sell or rent personal information to third parties.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              3. Free Sample Downloads &amp; External Links
            </h2>
            <p>
              Free sample kits such as VeriCred (KIT-07) are available without login or mandatory email registration. External links (such as SparkNexz SkillQuest or WhatsApp) are governed by their respective platform privacy terms.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
            <h2 className="font-display font-semibold text-xl text-ink">
              4. Contact for Data Requests
            </h2>
            <p>
              To request correction or deletion of an enquiry you submitted, please email{' '}
              <a href="mailto:sparknexz@gmail.com" className="text-cyan hover:underline">
                sparknexz@gmail.com
              </a>
              .
            </p>
          </section>
        </article>
      </main>

      <Footer />
    </>
  );
}
