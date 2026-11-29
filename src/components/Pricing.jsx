import React, { useState } from 'react';
import { pricingPackages, pricingFaqs } from '../data/pricingData';
import { 
  Check, 
  X, 
  Sparkles, 
  ArrowRight, 
  MessageSquare, 
  HelpCircle, 
  ChevronDown, 
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';

export default function Pricing() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const getWhatsappUrl = (msg) => {
    return `https://wa.me/919344110269?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="pricing" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-brand-blue border border-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>100% Upfront Pricing • Zero Hidden Retainers</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Transparent Investment Packages
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            No vague quotes or surprise agency retainers. You own 100% of the code, domain, and database from day one.
          </p>
        </div>

        {/* Pricing Cards Grid (3 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPackages.map((pkg) => {
            const isPopular = pkg.popular;

            return (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-2xl flex flex-col justify-between transition-all duration-300 hover:shadow-2xl ${
                  isPopular
                    ? 'border-2 border-brand-blue shadow-xl lg:-translate-y-2'
                    : 'border border-slate-200 shadow-sm'
                }`}
              >
                {/* Popular Pill Badge on Top */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-brand-blue text-white shadow-md">
                      <Sparkles className="w-3 h-3 text-brand-orange" />
                      <span>{pkg.badge}</span>
                    </span>
                  </div>
                )}

                {/* Card Header */}
                <div className="p-7 sm:p-8 border-b border-slate-100">
                  {!isPopular && (
                    <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 mb-3">
                      {pkg.badge}
                    </span>
                  )}
                  <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight mt-1">
                    {pkg.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 min-h-[40px]">
                    {pkg.idealFor}
                  </p>

                  {/* Price */}
                  <div className="mt-6 pt-6 border-t border-slate-100">
                    <div className="text-3xl sm:text-4xl font-black text-brand-blue tracking-tight">
                      {pkg.priceRange}
                    </div>
                    <div className="text-xs font-medium text-slate-500 mt-1 flex items-center gap-1">
                      <span>{pkg.priceNote}</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{pkg.timeline}</span>
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <div className="p-7 sm:p-8 space-y-4 flex-grow">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Package Features
                  </div>
                  <ul className="space-y-3">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <div className="w-4 h-4 rounded-full bg-blue-100 text-brand-blue flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                    {pkg.notIncluded && pkg.notIncluded.map((notFeat, nIdx) => (
                      <li key={`not-${nIdx}`} className="flex items-start gap-2.5 text-xs text-slate-400 line-through">
                        <div className="w-4 h-4 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <X className="w-3 h-3 stroke-[2]" />
                        </div>
                        <span>{notFeat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="p-7 sm:p-8 pt-0">
                  <a
                    href={getWhatsappUrl(pkg.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold rounded-xl transition-all duration-200 ${
                      isPopular
                        ? 'bg-brand-orange hover:bg-brand-orange-hover text-white shadow-orange-glow hover:-translate-y-0.5'
                        : 'bg-brand-blue hover:bg-brand-blue-hover text-white shadow-sm hover:-translate-y-0.5'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Discuss This Package</span>
                  </a>
                  <div className="text-center mt-2.5 text-[11px] text-slate-400">
                    Connects directly on WhatsApp • Instant Response
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Pricing FAQs Accordion */}
        <div className="mt-20 max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              Frequently Asked Questions About Pricing
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Have specific questions before booking? Here is how we handle contracts, payments, and ownership.
            </p>
          </div>

          <div className="space-y-3">
            {pricingFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-5 text-left text-sm sm:text-base font-bold text-slate-800 hover:text-brand-blue transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ml-3 ${
                        isOpen ? 'rotate-180 text-brand-blue' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
