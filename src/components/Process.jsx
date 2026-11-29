import React from 'react';
import { 
  Search, 
  Palette, 
  Code, 
  Rocket, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: '15-Min Discovery & Scope',
      subtitle: 'Day 1',
      desc: 'We map out your business objectives, target audience, conversion paths, and required feature specifications on a quick WhatsApp or Google Meet call.',
      icon: Search,
      badge: 'Zero Fluff'
    },
    {
      step: '02',
      title: 'UI/UX Wireframe & Approval',
      subtitle: 'Days 2 – 4',
      desc: 'Interactive Figma / prototype mockups designed for mobile & desktop screens. You review the user experience and approve before a single line of backend code is written.',
      icon: Palette,
      badge: 'Client Signed Off'
    },
    {
      step: '03',
      title: 'Full-Stack Dev & Testing',
      subtitle: 'Days 5 – 14',
      desc: 'Engineered with React, modern APIs, database indexing, and sub-second caching. Thoroughly tested across iOS, Android, tablets, and desktop resolutions.',
      icon: Code,
      badge: '98+ PageSpeed'
    },
    {
      step: '04',
      title: 'Live Launch & Handover',
      subtitle: 'Day 15+',
      desc: 'Domain DNS pointing, SSL security installation, Google Maps schema indexing, and 100% full GitHub repository and database credentials handed over to you.',
      icon: Rocket,
      badge: 'Complete IP Handover'
    }
  ];

  return (
    <section id="process" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-brand-orange border border-orange-200">
            <Zap className="w-3.5 h-3.5 text-brand-orange" />
            <span>Predictable, Milestone-Based Execution</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our 4-Step Engineering Delivery Process
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            No endless delays or disappearing freelancers. Every phase has clear deliverables, client review check-ins, and strict delivery timelines.
          </p>
        </div>

        {/* Horizontal Timeline Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {steps.map((st, idx) => {
            const IconComp = st.icon;

            return (
              <div
                key={st.step}
                className="relative bg-slate-50/70 hover:bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group"
              >
                {/* Step Number Watermark */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-brand-blue group-hover:bg-brand-blue group-hover:text-white flex items-center justify-center transition-colors shadow-2xs">
                    <IconComp className="w-6 h-6" />
                  </div>
                  
                  <span className="text-2xl font-black text-slate-200 group-hover:text-brand-orange/40 transition-colors font-mono">
                    {st.step}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                      {st.subtitle}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[11px] font-semibold text-slate-500 bg-slate-200/60 px-2 py-0.5 rounded">
                      {st.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-brand-blue transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                {/* Bottom line indicator */}
                <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Founder Verified</span>
                </div>
              </div>
            );
          })}

        </div>

        {/* Founder Commitment Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-900 via-brand-blue to-indigo-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400/20 text-amber-300 border border-amber-300/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SparkNexz Founder Guarantee</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Direct Senior Developer Communication. Zero Junior Middlemen.
            </h4>
            <p className="text-sm text-blue-100 max-w-2xl">
              You will never be handed off to an account manager who doesn't understand code. Every line of logic is crafted and monitored directly by our founders.
            </p>
          </div>

          <a
            href="https://wa.me/919344110269?text=Hi%20SparkNexz,%20I%20would%20like%20to%20schedule%20a%20Discovery%20Call%20for%20my%20business%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-xl shadow-md transition-all duration-200 active:scale-95"
          >
            <span>Start Discovery on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
