import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactPageClient from '@/components/ContactPageClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Contact SparkNexz | Start a Project or Student Kit Enquiry',
  description:
    'Launch a project brief via WhatsApp or submit a consent-based enquiry to SparkNexz in Erode, Tamil Nadu.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              CONTACT SPARKNEXZ
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Let&apos;s build what&apos;s next.
            </h1>
            <p className="text-base text-muted mt-4 leading-relaxed">
              Reach out directly on WhatsApp (+91 93441 10269), email sparknexz@gmail.com, or launch your brief below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12 font-mono text-xs">
            <a
              href="tel:+919344110269"
              className="rounded-xl bg-navy/75 border border-subtle p-4 hover:border-cyan/40 transition-colors"
            >
              <span className="text-muted block text-[10px]">PHONE / WHATSAPP</span>
              <span className="text-ink mt-1 block">+91 93441 10269</span>
            </a>
            <a
              href="mailto:sparknexz@gmail.com"
              className="rounded-xl bg-navy/75 border border-subtle p-4 hover:border-cyan/40 transition-colors"
            >
              <span className="text-muted block text-[10px]">EMAIL</span>
              <span className="text-ink mt-1 block">sparknexz@gmail.com</span>
            </a>
            <div className="rounded-xl bg-navy/75 border border-subtle p-4">
              <span className="text-muted block text-[10px]">STUDIO ADDRESS</span>
              <span className="text-ink mt-1 block">RN Pudhur, Erode, TN – 638005</span>
            </div>
          </div>

          <Suspense fallback={<div className="h-64 rounded-2xl bg-navy/60 border border-subtle" />}>
            <ContactPageClient
              emailRelayConfigured={Boolean(process.env.ENQUIRY_WEBHOOK_URL?.trim())}
            />
          </Suspense>
        </div>
      </main>

      <Footer />
    </>
  );
}
