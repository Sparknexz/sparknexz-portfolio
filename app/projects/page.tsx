import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectStoreClient from '@/components/ProjectStoreClient';

export const metadata: Metadata = {
  title: 'SparkNexz Project Store — Final-Year Engineering & Academic Kits',
  description:
    'Explore final-year engineering and MCA project kits across Web Development, AI, Cybersecurity, IoT, Data Analytics, and Full-Stack Applications — starting with the free VeriCred KIT-07 bundle.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-success">
              SPARKNEXZ PROJECT STORE
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-[1.05]">
              Structured academic project kits for final-year students.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Every project kit includes architecture documentation, setup instructions, and viva preparation. Start with our free VeriCred (KIT-07) sample or enquire on WhatsApp for specialized kits.
            </p>
          </div>

          <ProjectStoreClient />
        </div>
      </main>

      <Footer />
    </>
  );
}
