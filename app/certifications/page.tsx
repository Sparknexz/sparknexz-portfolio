import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  ShieldAlert,
  ArrowRight,
  Clock,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Certifications — SparkNexz Academy Credentials',
  description:
    'Learn how SparkNexz issues course completion certificates based on module completion, practical assessments, and project evaluation.',
  alternates: { canonical: '/certifications' },
};

const criteria = [
  {
    step: '01',
    title: 'Course Completion Requirements',
    detail:
      'Complete all core modules and structured roadmap checkpoints within the enrolled SparkNexz Academy track.',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'Practical Assessments',
    detail:
      'Pass hands-on coding exercises and concept checks designed to verify real implementation ability rather than rote memorization.',
    icon: Code2,
  },
  {
    step: '03',
    title: 'Project Evaluation',
    detail:
      'Submit a working practical project or capstone build reviewed for code structure, responsiveness, and functionality.',
    icon: CheckCircle2,
  },
  {
    step: '04',
    title: 'SparkNexz-Issued Certificate',
    detail:
      'Receive a SparkNexz-issued Course Completion Certificate documenting the completed track and practical project scope.',
    icon: Award,
  },
];

export default function CertificationsPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Header */}
          <div className="max-w-3xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-cyan">
              SPARKNEXZ CERTIFICATIONS
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-ink tracking-tight leading-[1.06]">
              Skill-backed completion credentials.
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              SparkNexz completion certificates are earned by completing structured coursework, practical coding assessments, and project evaluations.
            </p>
          </div>

          {/* 4-Step Criteria */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {criteria.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-surface border border-subtle p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-cyan">{item.step}</span>
                    <Icon className="w-5 h-5 text-cyan" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-semibold text-xl text-ink">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </section>

          {/* Planned Digital Verification */}
          <section className="rounded-2xl bg-surface border border-subtle p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-violet/10 border border-violet/30 font-mono text-[11px] text-violet">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Planned Feature</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-ink">
                Digital Certificate Verification Portal
              </h2>
              <p className="text-sm text-muted leading-relaxed">
                Online credential lookup and unique verification IDs are planned for upcoming Academy releases so employers and institutions can verify SparkNexz completion records directly.
              </p>
            </div>
            <Link
              href="/academy"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>Explore Academy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>

          {/* Mandatory Transparency Disclosure */}
          <section className="rounded-2xl bg-void border border-strong p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2.5 text-cyan font-mono text-xs uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Credential Transparency Notice</span>
            </div>
            <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
              SparkNexz certificates are private course completion credentials issued by SparkNexz to recognize practical training and project completion. They are not government-recognized academic degrees, diplomas, or university qualifications unless explicitly authorized under a formal institutional partnership.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
