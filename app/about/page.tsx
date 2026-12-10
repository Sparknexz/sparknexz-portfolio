import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Code2, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'About SparkNexz | Independent Digital Technology Studio (Erode, TN)',
  description:
    'SparkNexz is an MSME-registered digital technology studio in Erode, Tamil Nadu (UDYAM-TN-07-0162855), building custom websites, web software, and academic project kits.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              ABOUT SPARKNEXZ
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Engineering what&apos;s next from Erode, Tamil Nadu.
            </h1>
            <p className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
              SparkNexz is an MSME-registered digital technology studio focused on building fast, practical websites and custom web software for growing businesses, alongside submission-ready project kits for engineering and MCA students.
            </p>
          </div>

          {/* Verified Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-2xl bg-navy/80 border border-subtle p-6 sm:p-7">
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

            <div className="rounded-2xl bg-navy/80 border border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-success uppercase">
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Production Shipments</span>
              </div>
              <p className="font-display font-bold text-xl text-ink mt-3">
                Live Client Web Builds
              </p>
              <p className="text-xs text-muted mt-2 leading-relaxed">
                Deployed live websites including yuvaspetcare.in and yuvanaturals.vercel.app.
              </p>
            </div>

            <div className="rounded-2xl bg-navy/80 border border-subtle p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan uppercase">
                <Code2 className="w-4 h-4" aria-hidden="true" />
                <span>Studio Location</span>
              </div>
              <p className="font-display font-bold text-xl text-ink mt-3">
                Erode, Tamil Nadu
              </p>
              <p className="text-xs text-muted mt-2 leading-relaxed">
                0143, Suriyampalayam, RN Pudhur, Erode, Tamil Nadu – 638005.
              </p>
            </div>
          </div>

          {/* Approach */}
          <section className="rounded-2xl bg-navy/60 border border-subtle p-8 sm:p-12 space-y-6">
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-ink">
              Our Engineering Approach
            </h2>
            <p className="text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
              We avoid bloated page-builder templates and unnecessary layers. Every client project is scoped around measurable business utility — clear navigation, responsive mobile ergonomics, clean database schemas, and direct WhatsApp or API lead capture.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cyan hover:bg-white text-void text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-surface border border-subtle text-ink text-xs sm:text-sm font-medium hover:border-cyan/40 transition-colors"
              >
                <span>View Client Work</span>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
