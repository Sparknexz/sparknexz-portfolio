import React from 'react';
import { 
  ShieldCheck, 
  ArrowRight, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Code2, 
  Layers, 
  Sparkles, 
  Smartphone, 
  Building2, 
  GraduationCap,
  MessageCircle,
  Award,
  ChevronRight
} from 'lucide-react';

export default function Hero({ audienceMode, setAudienceMode }) {
  const isBusiness = audienceMode === 'business';

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const businessWhatsappUrl = "https://wa.me/919344110269?text=Hi%20SparkNexz,%20I%20would%20like%20to%20get%20a%20free%20project%20quote%20for%20my%20business%20website/web%20app.";
  const studentWhatsappUrl = "https://wa.me/919344110269?text=Hi%20SparkNexz,%20I%20am%20a%20final%20year%20student%20looking%20for%20a%20project%20kit.%20Please%20share%20the%20details.";

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-white via-slate-50/50 to-white">
      {/* Decorative Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-orange-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Centered Audience Switcher Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-200/80 shadow-sm backdrop-blur-sm">
            <button
              onClick={() => setAudienceMode('business')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isBusiness
                  ? 'bg-brand-blue text-white shadow-brand shadow-md scale-[1.02]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Building2 className={`w-4 h-4 ${isBusiness ? 'text-white' : 'text-brand-blue'}`} />
              <span>For Businesses & Startups</span>
              {isBusiness && <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>}
            </button>

            <button
              onClick={() => {
                setAudienceMode('student');
                scrollToSection('student-hub');
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                !isBusiness
                  ? 'bg-brand-orange text-white shadow-orange-glow shadow-md scale-[1.02]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <GraduationCap className={`w-4 h-4 ${!isBusiness ? 'text-white' : 'text-brand-orange'}`} />
              <span>For Final Year Students</span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] rounded bg-orange-100 text-orange-950 font-bold">
                Instagram @spark_nexz
              </span>
            </button>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Outcome-Led Copy */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* MSME Official Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-gold-bg text-brand-gold-text border border-brand-gold-border shadow-2xs">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping"></span>
              <Award className="w-4 h-4 text-amber-700 flex-shrink-0" />
              <span>MSME Registered Web Studio • Erode, Tamil Nadu</span>
              <span className="text-amber-800/80 hidden sm:inline">|</span>
              <span className="font-mono text-[11px] hidden sm:inline text-amber-900 font-bold">
                UDYAM-TN-07-0162855
              </span>
            </div>

            {/* Main Headline H1 */}
            {isBusiness ? (
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.18]">
                We Build <span className="text-brand-blue underline decoration-brand-orange decoration-4 underline-offset-4">High-Converting</span> Websites & Custom Web Applications That Grow Your Business.
              </h1>
            ) : (
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.18]">
                Ready-to-Submit <span className="text-brand-orange underline decoration-brand-blue decoration-4 underline-offset-4">Final Year Projects</span> with Code, Full Docs & AnyDesk Setup.
              </h1>
            )}

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              {isBusiness ? (
                <>
                  From fast corporate websites and automated booking portals to full-stack SaaS products — engineered for <strong className="font-semibold text-slate-900">sub-second speed</strong>, <strong className="font-semibold text-slate-900">mobile conversions</strong>, and <strong className="font-semibold text-slate-900">real business ROI</strong> in Erode and across India.
                </>
              ) : (
                <>
                  10 IEEE-standard academic project kits in <strong className="font-semibold text-slate-900">AI & Data Science, Full-Stack Web, and Cybersecurity</strong>. Includes 100% working source code, 60+ page report, PPT, and <strong className="font-semibold text-slate-900">1-on-1 AnyDesk local laptop execution</strong> for CSE, IT, BCA & MCA students.
                </>
              )}
            </p>

            {/* Primary Action Row */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              {isBusiness ? (
                <>
                  <a
                    href="#estimator"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-xl shadow-orange-glow transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-center"
                  >
                    <span>Get a Free Project Quote</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href="#work"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-brand-blue bg-white hover:bg-blue-50/60 border-2 border-brand-blue/30 hover:border-brand-blue rounded-xl transition-all duration-200 text-center"
                  >
                    <span>View Client Portfolio</span>
                    <Layers className="w-4 h-4 text-brand-blue" />
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="#student-hub"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-white bg-brand-orange hover:bg-brand-orange-hover rounded-xl shadow-orange-glow transition-all duration-200 hover:-translate-y-0.5 text-center"
                  >
                    <span>Explore 10 Project Kits (₹1,999)</span>
                    <ArrowRight className="w-5 h-5" />
                  </a>

                  <a
                    href={studentWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-brand-blue bg-white hover:bg-blue-50 border-2 border-brand-blue/30 rounded-xl transition-all duration-200 text-center"
                  >
                    <MessageCircle className="w-4 h-4 text-brand-blue" />
                    <span>Ask AnyDesk Setup on WhatsApp</span>
                  </a>
                </>
              )}
            </div>

            {/* Subtle Cross-Audience Link */}
            <div className="pt-1">
              {isBusiness ? (
                <button
                  onClick={() => {
                    setAudienceMode('student');
                    scrollToSection('student-hub');
                  }}
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-brand-orange transition-colors"
                >
                  <span className="p-1 rounded bg-orange-100 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors">
                    🎓
                  </span>
                  <span>Looking for Final-Year Engineering / MCA Projects? View 10 Ready-to-Submit Kits</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    setAudienceMode('business');
                    scrollToSection('solutions');
                  }}
                  className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-brand-blue transition-colors"
                >
                  <span className="p-1 rounded bg-blue-100 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                    🏢
                  </span>
                  <span>Looking for Business Websites & Custom Web Portals instead? Explore Studio Services</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              )}
            </div>

          </div>

          {/* Right Column: Interactive Studio Proof Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-500 to-brand-orange opacity-20 blur-xl"></div>
              
              <div className="relative bg-white rounded-2xl border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-7 space-y-6">
                
                {/* Header of proof card */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {isBusiness ? 'SparkNexz Studio Snapshot' : 'SparkNexz Academic Kit Specs'}
                    </span>
                  </div>
                  <span className="inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-brand-blue border border-blue-100">
                    Erode, Tamil Nadu
                  </span>
                </div>

                {isBusiness ? (
                  /* Business Proof Cards */
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-100/80 text-brand-blue flex-shrink-0">
                        <Zap className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Sub-800ms Page Loads</div>
                        <div className="text-xs text-slate-500">React + Vite modern stack. 0% slow bloated WordPress code.</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-orange-100 text-brand-orange flex-shrink-0">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">100% Code & IP Ownership</div>
                        <div className="text-xs text-slate-500">All Git repositories, domains, and database keys handed directly to you.</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-amber-100 text-amber-800 flex-shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Direct Founder Execution</div>
                        <div className="text-xs text-slate-500">No junior agency interns. You work directly with senior full-stack developers.</div>
                      </div>
                    </div>

                    {/* Quick WhatsApp CTA inside Card */}
                    <a
                      href={businessWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/60 text-brand-blue hover:from-blue-100 hover:to-indigo-100 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-slate-800">Quick WhatsApp Tech Chat</span>
                      </div>
                      <span className="text-xs font-semibold text-brand-blue flex items-center gap-1">
                        +91 93441 10269 <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  </div>
                ) : (
                  /* Student Proof Cards */
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-100 text-emerald-700 flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Full Deliverables Package</div>
                        <div className="text-xs text-slate-500">Clean source code + 60+ Page IEEE Docx report + PPT slides + Viva guide.</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-orange-100 text-brand-orange flex-shrink-0">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">1-on-1 AnyDesk Local Laptop Setup</div>
                        <div className="text-xs text-slate-500">We configure your Python/Node/DB environment & run it error-free on your PC.</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-100 text-brand-blue flex-shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Student Pricing Starting at ₹1,999</div>
                        <div className="text-xs text-slate-500">Transparent flat rates. Instant Google Drive delivery in 10 minutes.</div>
                      </div>
                    </div>

                    <a
                      href={studentWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-between p-3.5 rounded-xl bg-orange-50 border border-orange-200 text-brand-orange hover:bg-orange-100 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4 text-emerald-600" />
                        <span className="text-xs font-bold text-slate-800">Direct Project Hotline</span>
                      </div>
                      <span className="text-xs font-bold text-brand-orange flex items-center gap-1">
                        DM on WhatsApp <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </a>
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>

        {/* Trust & Credibility Bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-slate-100 shadow-2xs">
              <div className="p-2 rounded-lg bg-amber-50 text-amber-700 flex-shrink-0 border border-amber-200/60">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Udyam Registration</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 font-mono">UDYAM-TN-07-0162855</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-slate-100 shadow-2xs">
              <div className="p-2 rounded-lg bg-blue-50 text-brand-blue flex-shrink-0 border border-blue-100">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Execution Model</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">Direct Founder Execution</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-slate-100 shadow-2xs">
              <div className="p-2 rounded-lg bg-orange-50 text-brand-orange flex-shrink-0 border border-orange-100">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Turnaround Time</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">Fast 7 – 21 Day Delivery</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/70 border border-slate-100 shadow-2xs">
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-700 flex-shrink-0 border border-emerald-100">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Architecture</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900">SEO & Mobile-First Build</div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
