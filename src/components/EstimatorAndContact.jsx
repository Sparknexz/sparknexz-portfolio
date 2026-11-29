import React, { useState } from 'react';
import { 
  Calculator, 
  Send, 
  Sparkles, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  Coins, 
  HelpCircle,
  ShieldCheck,
  Building2,
  GraduationCap
} from 'lucide-react';

export default function EstimatorAndContact() {
  // Estimator States
  const [projectType, setProjectType] = useState('business-site'); // business-site | portal | saas | student
  const [complexity, setComplexity] = useState('standard'); // basic | standard | advanced
  const [timelineSpeed, setTimelineSpeed] = useState('standard'); // standard | express

  // Contact Form States
  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [selectedProjectType, setSelectedProjectType] = useState('Business Website');
  const [budgetTimeline, setBudgetTimeline] = useState('Within 2–3 weeks / Flexible budget');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Interactive Cost Calculation Logic
  const calculateEstimate = () => {
    let baseMin = 15000;
    let baseMax = 25000;
    let days = '7 – 10 Days';

    if (projectType === 'business-site') {
      if (complexity === 'basic') {
        baseMin = 15000;
        baseMax = 20000;
        days = '7 Days';
      } else if (complexity === 'standard') {
        baseMin = 20000;
        baseMax = 25000;
        days = '10 Days';
      } else {
        baseMin = 25000;
        baseMax = 32000;
        days = '12 – 14 Days';
      }
    } else if (projectType === 'portal') {
      if (complexity === 'basic') {
        baseMin = 35000;
        baseMax = 45000;
        days = '14 Days';
      } else if (complexity === 'standard') {
        baseMin = 45000;
        baseMax = 60000;
        days = '18 – 21 Days';
      } else {
        baseMin = 60000;
        baseMax = 75000;
        days = '21 – 25 Days';
      }
    } else if (projectType === 'saas') {
      if (complexity === 'basic') {
        baseMin = 75000;
        baseMax = 95000;
        days = '21 Days';
      } else if (complexity === 'standard') {
        baseMin = 95000;
        baseMax = 125000;
        days = '25 – 30 Days';
      } else {
        baseMin = 130000;
        baseMax = 180000;
        days = '30 – 40 Days';
      }
    } else if (projectType === 'student') {
      if (complexity === 'basic') {
        baseMin = 1999;
        baseMax = 1999;
        days = 'Instant (10 Mins)';
      } else {
        baseMin = 3999;
        baseMax = 3999;
        days = 'Same Day Setup';
      }
    }

    if (timelineSpeed === 'express' && projectType !== 'student') {
      baseMin = Math.round(baseMin * 1.15);
      baseMax = Math.round(baseMax * 1.15);
      days = 'Express Priority Delivery';
    }

    return {
      priceRange: projectType === 'student'
        ? (baseMin === baseMax ? `₹${baseMin.toLocaleString('en-IN')}` : `₹${baseMin.toLocaleString('en-IN')} – ₹${baseMax.toLocaleString('en-IN')}`)
        : `₹${baseMin.toLocaleString('en-IN')} – ₹${baseMax.toLocaleString('en-IN')}`,
      timeline: days
    };
  };

  const currentEstimate = calculateEstimate();

  // Format and submit WhatsApp message
  const handleQuickQuoteSubmit = (e) => {
    e.preventDefault();
    if (!clientName.trim()) {
      alert('Please enter your name or business name.');
      return;
    }

    const message = 
`*SparkNexz Quick Quote Request* 🚀
----------------------------------------
*Name / Business:* ${clientName}
*Phone / WhatsApp:* ${clientContact || 'Provided on chat'}
*Project Type:* ${selectedProjectType}
*Budget & Timeline:* ${budgetTimeline}
*Notes / Specifics:* ${additionalNotes || 'Looking for initial scope discussion & estimate.'}
----------------------------------------
_Inquiry submitted via sparknexz.com_`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919344110269?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="estimator" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-brand-blue border border-blue-200">
            <Calculator className="w-4 h-4 text-brand-blue" />
            <span>Interactive Project Estimator & Fast Quote</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Calculate Your Estimate & Contact Us
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Experiment with different project configurations below for an immediate ballpark estimate, or submit the 3-field quick form to chat directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Estimator Tool (7 Cols) */}
          <div className="lg:col-span-7 bg-slate-50/80 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-brand-blue text-white">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Interactive Scope Estimator</h3>
                  <p className="text-xs text-slate-500">Instant calculations based on standard engineering specs</p>
                </div>
              </div>
              <span className="text-xs font-bold text-brand-blue bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                Transparent
              </span>
            </div>

            {/* 1. Project Type Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setProjectType('business-site')}
                  className={`p-3 rounded-xl text-xs font-bold transition-all text-center border ${
                    projectType === 'business-site'
                      ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Business Website
                </button>
                <button
                  type="button"
                  onClick={() => setProjectType('portal')}
                  className={`p-3 rounded-xl text-xs font-bold transition-all text-center border ${
                    projectType === 'portal'
                      ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Custom Portal / App
                </button>
                <button
                  type="button"
                  onClick={() => setProjectType('saas')}
                  className={`p-3 rounded-xl text-xs font-bold transition-all text-center border ${
                    projectType === 'saas'
                      ? 'bg-brand-blue text-white border-brand-blue shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Startup MVP / SaaS
                </button>
                <button
                  type="button"
                  onClick={() => setProjectType('student')}
                  className={`p-3 rounded-xl text-xs font-bold transition-all text-center border ${
                    projectType === 'student'
                      ? 'bg-brand-orange text-white border-brand-orange shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Student Project Kit
                </button>
              </div>
            </div>

            {/* 2. Complexity / Scope Tier */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {projectType === 'student' ? '2. Setup Level' : '2. Complexity & Feature Depth'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {projectType === 'student' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setComplexity('basic')}
                      className={`p-3 rounded-xl text-xs font-bold text-left border ${
                        complexity === 'basic'
                          ? 'bg-white border-brand-orange text-brand-orange shadow-xs ring-2 ring-brand-orange/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="font-bold">Standard Kit (₹1,999)</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">Code + 60p Report + PPT</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComplexity('standard')}
                      className={`p-3 rounded-xl text-xs font-bold text-left border sm:col-span-2 ${
                        complexity !== 'basic'
                          ? 'bg-white border-brand-orange text-brand-orange shadow-xs ring-2 ring-brand-orange/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="font-bold">Pro AnyDesk Setup (₹3,999)</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">Includes 1-on-1 Laptop installation & viva demo</div>
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setComplexity('basic')}
                      className={`p-3 rounded-xl text-xs font-bold text-left border ${
                        complexity === 'basic'
                          ? 'bg-white border-brand-blue text-brand-blue shadow-xs ring-2 ring-brand-blue/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="font-bold">Essential / Core</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">Standard responsive pages & lead capture</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComplexity('standard')}
                      className={`p-3 rounded-xl text-xs font-bold text-left border ${
                        complexity === 'standard'
                          ? 'bg-white border-brand-blue text-brand-blue shadow-xs ring-2 ring-brand-blue/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="font-bold">Pro / Multi-Role</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">Admin CMS, bookings, or OTP flows</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComplexity('advanced')}
                      className={`p-3 rounded-xl text-xs font-bold text-left border ${
                        complexity === 'advanced'
                          ? 'bg-white border-brand-blue text-brand-blue shadow-xs ring-2 ring-brand-blue/20'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className="font-bold">Advanced / High-Scale</div>
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">Complex APIs, analytics & multi-tenant</div>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* 3. Delivery Urgency */}
            {projectType !== 'student' && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  3. Timeline Urgency
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTimelineSpeed('standard')}
                    className={`p-3 rounded-xl text-xs font-bold text-center border ${
                      timelineSpeed === 'standard'
                        ? 'bg-white border-brand-blue text-brand-blue shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                    }`}
                  >
                    Standard Sprint (7 – 21 Days)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimelineSpeed('express')}
                    className={`p-3 rounded-xl text-xs font-bold text-center border ${
                      timelineSpeed === 'express'
                        ? 'bg-white border-brand-orange text-brand-orange shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100/50'
                    }`}
                  >
                    Express Sprint (+15% priority rush)
                  </button>
                </div>
              </div>
            )}

            {/* Estimator Calculation Summary Card */}
            <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Estimated Investment
                </div>
                <div className="text-2xl sm:text-3xl font-black text-brand-blue tracking-tight">
                  {currentEstimate.priceRange}
                </div>
                <div className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Estimated Delivery: {currentEstimate.timeline}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/919344110269?text=${encodeURIComponent(
                  `Hi SparkNexz, I calculated an estimate on your website: ${projectType} (${complexity}) for ${currentEstimate.priceRange}. I'd like to talk through the details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-xl shadow-sm transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: 3-Field Quick Quote Form (5 Cols) */}
          <div id="contact" className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-lg space-y-5">
            
            <div className="space-y-1 pb-3 border-b border-slate-100">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-orange">
                Instant WhatsApp Quote Form
              </span>
              <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                Get a Custom Project Proposal
              </h3>
              <p className="text-xs text-slate-500">
                Fill this 60-second form. It opens directly in WhatsApp with all parameters organized for immediate developer review.
              </p>
            </div>

            <form onSubmit={handleQuickQuoteSubmit} className="space-y-4">
              
              {/* Field 1: Name / Business Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  1. Your Name / Business Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Anand Kumar (Apex Healthcare)"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50/50"
                />
              </div>

              {/* Field 2: Project Type Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  2. Project Type <span className="text-rose-500">*</span>
                </label>
                <select
                  value={selectedProjectType}
                  onChange={(e) => setSelectedProjectType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50/50"
                >
                  <option value="Business & Corporate Website">Business & Corporate Website (₹15,000 – ₹25,000)</option>
                  <option value="Pro Business & Booking Portal">Pro Business & Booking Portal (₹35,000 – ₹60,000)</option>
                  <option value="Custom Web App / Startup MVP">Custom Web App / Startup MVP (₹75,000+)</option>
                  <option value="Final-Year Student Project Kit">Final-Year Student Project Kit (₹1,999 / ₹3,999)</option>
                  <option value="Custom Consultation / Maintenance">Other Custom Consultation / Maintenance</option>
                </select>
              </div>

              {/* Field 3: Budget & Timeline */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  3. Expected Timeline & Budget
                </label>
                <select
                  value={budgetTimeline}
                  onChange={(e) => setBudgetTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50/50"
                >
                  <option value="Urgent (Deliver in 7–10 days)">Urgent (Deliver in 7–10 days)</option>
                  <option value="Standard (2–3 weeks)">Standard (2–3 weeks)</option>
                  <option value="Flexible / Long-term partner">Flexible / Long-term partner</option>
                  <option value="Student Submission within 48 Hours">Student Submission within 48 Hours</option>
                </select>
              </div>

              {/* Optional Field: Specific Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Brief Requirements / Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="e.g. Need WhatsApp booking, bilingual Tamil/English support, etc."
                  className="w-full px-3.5 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue bg-slate-50/50 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-brand-blue hover:bg-brand-blue-hover shadow-brand transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                <span>Send Quick Quote via WhatsApp</span>
              </button>

              <div className="pt-2 text-center text-[11px] text-slate-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Direct Founder Reply on +91 93441 10269 • Zero Spam</span>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
