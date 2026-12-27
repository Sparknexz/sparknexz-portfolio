import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PortfolioClient from '@/components/PortfolioClient';

export const metadata: Metadata = {
  title: 'Portfolio — SparkNexz Client Work, Products & Concepts',
  description:
    'Explore SparkNexz completed client websites, internal products like SkillQuest, institutional systems, and demonstration concepts.',
  alternates: { canonical: '/portfolio' },
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
                PORTFOLIO &amp; PRODUCTS
              </span>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
                Verified deliveries, internal builds, and concepts.
              </h1>
              <p className="text-base sm:text-lg text-muted leading-relaxed">
                Every entry is transparently labeled as a Completed Client Project, Internal Product, Institutional System, or Demonstration Concept.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <PortfolioClient />
        </div>
      </main>

      <Footer />
    </>
  );
}
