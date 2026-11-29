import React, { useState } from 'react';
import { solutionsData } from '../data/solutionsData';
import { 
  Globe, 
  LayoutDashboard, 
  CalendarCheck, 
  Rocket, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Clock, 
  Sparkles,
  MessageSquare
} from 'lucide-react';

const iconMap = {
  Globe: Globe,
  LayoutDashboard: LayoutDashboard,
  CalendarCheck: CalendarCheck,
  Rocket: Rocket,
};

export default function Solutions() {
  const [selectedSolution, setSelectedSolution] = useState(null);

  const getWhatsappUrl = (solutionTitle) => {
    const text = encodeURIComponent(`Hi SparkNexz, I am interested in discussing your "${solutionTitle}" solution for my business.`);
    return `https://wa.me/919344110269?text=${text}`;
  };

  return (
    <section id="solutions" className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-brand-blue border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>Engineered for Measurable ROI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Core Web Solutions Built for Growing Businesses
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            We don't build generic brochureware. Every web asset we deliver is custom-engineered with clean code, sub-second speed, and direct lead capture mechanisms.
          </p>
        </div>

        {/* Bento Grid Layout (2x2 / Responsive Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {solutionsData.map((solution, idx) => {
            const IconComponent = iconMap[solution.icon] || Globe;
            const isFeatured = idx === 0 || idx === 1;

            return (
              <div
                key={solution.id}
                className="group relative bg-white rounded-2xl p-7 sm:p-8 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Subtle Brand Gradient Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-blue via-indigo-500 to-brand-orange opacity-80 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Row: Icon + Badge + Starting Price */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-13 h-13 p-3.5 rounded-xl bg-blue-50 text-brand-blue border border-blue-100/80 group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300 flex-shrink-0">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {solution.badge}
                      </span>
                      <span className="text-xs font-semibold text-brand-orange mt-1">
                        Starting from {solution.priceStarting}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight group-hover:text-brand-blue transition-colors mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700 mb-3">
                    {solution.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-6">
                    {solution.description}
                  </p>

                  {/* Highlight Metric Pill */}
                  <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-50 border border-orange-200 text-xs font-bold text-orange-950">
                    <Zap className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" />
                    <span>{solution.highlightMetric}</span>
                  </div>

                  {/* Key Capabilities Bullet Points */}
                  <div className="space-y-2.5 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      What's Included
                    </span>
                    {solution.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Ideal For */}
                  <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 mb-6">
                    <strong className="text-slate-800 font-semibold">Best suited for: </strong>
                    {solution.idealFor}
                  </div>
                </div>

                {/* Bottom Row: Delivery Time + CTA */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Delivery: <strong className="text-slate-800 font-semibold">{solution.deliveryTime}</strong></span>
                  </div>

                  <a
                    href={getWhatsappUrl(solution.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold text-brand-blue hover:text-white bg-blue-50 hover:bg-brand-blue rounded-lg transition-all duration-200"
                  >
                    <span>Discuss Scope</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Banner for Custom Consultation */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-slate-900">
              Need a tailored system architecture or multi-branch portal?
            </h4>
            <p className="text-sm text-slate-600">
              We provide free 15-minute technical discovery calls directly with our lead engineer in Erode.
            </p>
          </div>

          <a
            href="https://wa.me/919344110269?text=Hi%20SparkNexz,%20I%20have%20a%20custom%20web%20portal%20project%20and%20need%20a%20technical%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-brand-blue hover:bg-brand-blue-hover rounded-xl shadow-brand transition-all duration-200"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat Directly With Lead Developer</span>
          </a>
        </div>

      </div>
    </section>
  );
}
