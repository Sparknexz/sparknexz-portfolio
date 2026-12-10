import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Pricing | SparkNexz — Business Studio & Student Kit Packages',
  description:
    'Transparent milestone pricing for SparkNexz Business Websites (₹15,000+), Custom Web Apps (₹35,000+), Startup MVPs (₹65,000+), and Final-Year Student Project Kits (₹1,999 / ₹3,999).',
  alternates: { canonical: '/pricing' },
};

const businessPlans = [
  {
    name: 'Starter Website',
    price: '₹15,000+',
    cadence: 'one-time',
    track: 'Starter Business Website (₹15,000+)',
    desc: 'Ideal for local businesses, clinics, consultants & personal portfolios.',
    features: [
      'Up to 5 Responsive Pages',
      'Direct WhatsApp & Enquiry Form',
      'On-Page SEO & Speed Setup',
      '7–10 Day Delivery',
    ],
    featured: false,
  },
  {
    name: 'Custom Web App',
    price: '₹35,000+',
    cadence: 'milestone',
    track: 'Custom Web Application (₹35,000+)',
    desc: 'For businesses needing custom portals, dashboards, bookings, or automation.',
    features: [
      'Custom UI/UX & Admin Dashboard',
      'Multi-Role Login & Database Setup',
      'API, Payment & Automated Alerts',
      '14–21 Day Delivery',
    ],
    featured: true,
  },
  {
    name: 'Full-Stack MVP',
    price: '₹65,000+',
    cadence: 'full IP',
    track: 'Full-Stack Startup MVP (₹65,000+)',
    desc: 'End-to-end SaaS or product builds engineered for startup founders.',
    features: [
      'React / Next.js + Node / Python Backend',
      'Scalable Cloud Hosting & CI/CD',
      'Complete Source Code & API Docs',
      '21–35 Day Delivery',
    ],
    featured: false,
  },
];

const studentPlans = [
  {
    name: 'Standard Student Kit',
    price: '₹1,999',
    cadence: 'complete ZIP bundle',
    track: 'Student Standard Kit (₹1,999)',
    desc: 'Best for students comfortable setting up Python/Node environments using our guide.',
    features: [
      'Complete Source Code + Database Schema',
      'Step-by-Step Local Setup README',
      '60-Page Editable Base Report (.DOCX)',
      'Review Presentation Slides (.PPTX)',
    ],
    featured: false,
  },
  {
    name: 'Pro AnyDesk Setup Kit',
    price: '₹3,999',
    cadence: 'done-for-you',
    track: 'Student Pro AnyDesk Kit (₹3,999)',
    desc: 'Zero setup stress — we install it live on your laptop and customize the title/UI.',
    features: [
      'Everything in Standard Kit',
      '1-on-1 Live AnyDesk / Zoom Laptop Setup',
      'Custom Project Title & Color Theme Tweak',
      'UML/DFD/ER Diagrams + 15 Viva Q&A Sheet',
    ],
    featured: true,
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen pt-28 sm:pt-36 pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">
              TRANSPARENT PRICING
            </span>
            <h1 className="font-display font-bold text-4xl sm:text-6xl text-ink tracking-tight mt-3 leading-[1.04]">
              Clear scope. Upfront pricing.
            </h1>
            <p className="text-base sm:text-lg text-muted mt-5 leading-relaxed">
              Choose a Business Studio engineering track or a Final-Year Student Project Kit bundle. Every package prefills directly into our WhatsApp brief builder.
            </p>
          </div>

          {/* Business Studio Track */}
          <section className="mb-20">
            <div className="mb-8">
              <span className="font-mono text-xs uppercase tracking-wider text-cyan">
                01 / BUSINESS STUDIO
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">
                Websites, Custom Software &amp; MVPs
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {businessPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-7 flex flex-col justify-between relative ${
                    plan.featured
                      ? 'bg-surface border border-cyan/50 shadow-[0_0_40px_rgba(0,229,255,0.08)]'
                      : 'bg-navy/75 border border-subtle'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-cyan text-void font-mono text-[10px] font-bold uppercase">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <span className={`font-mono text-xs uppercase ${plan.featured ? 'text-cyan' : 'text-muted'}`}>
                      {plan.name}
                    </span>
                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="font-display font-bold text-3xl text-ink">{plan.price}</span>
                      <span className="text-xs text-muted">/ {plan.cadence}</span>
                    </div>
                    <p className="text-xs text-muted mt-2.5 leading-relaxed">{plan.desc}</p>
                    <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink/90">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-cyan shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?track=${encodeURIComponent(plan.track)}`}
                    className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-semibold transition-colors ${
                      plan.featured
                        ? 'bg-cyan hover:bg-white text-void'
                        : 'bg-surface hover:bg-ink hover:text-void text-ink border border-subtle'
                    }`}
                  >
                    <span>Select {plan.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Student Kits Track */}
          <section>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider text-success">
                  02 / SPARKNEXZ ACADEMY
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">
                  Final-Year Student Project Kits
                </h2>
              </div>
              <Link href="/free-project-kits" className="font-mono text-xs text-cyan hover:underline">
                Try Free KIT-07 Sample First →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              {studentPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-2xl p-7 flex flex-col justify-between relative ${
                    plan.featured ? 'bg-surface border border-success/50' : 'bg-navy/75 border border-subtle'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-success text-void font-mono text-[10px] font-bold uppercase">
                      Recommended for Viva
                    </span>
                  )}
                  <div>
                    <span className={`font-mono text-xs uppercase ${plan.featured ? 'text-success' : 'text-muted'}`}>
                      {plan.name}
                    </span>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display font-bold text-3xl text-ink">{plan.price}</span>
                      <span className="text-xs text-muted">{plan.cadence}</span>
                    </div>
                    <p className="text-xs text-muted mt-2.5 leading-relaxed">{plan.desc}</p>
                    <ul className="mt-6 pt-5 border-t border-subtle space-y-2.5 text-xs text-ink/90">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className={`w-3.5 h-3.5 shrink-0 ${plan.featured ? 'text-success' : 'text-cyan'}`} aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/contact?track=${encodeURIComponent(plan.track)}`}
                    className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-xs font-semibold transition-colors ${
                      plan.featured
                        ? 'bg-success hover:bg-emerald-400 text-void'
                        : 'bg-surface hover:bg-ink hover:text-void text-ink border border-subtle'
                    }`}
                  >
                    <span>Order {plan.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
