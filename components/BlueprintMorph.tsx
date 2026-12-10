'use client';

import React, { useState, useEffect, useRef } from 'react';

const stageMeta = [
  { num: '01', title: 'Web Performance Blueprint' },
  { num: '02', title: 'Full-Stack System Architecture' },
  { num: '03', title: 'Academic Project Bundle' }
];

export default function BlueprintMorph() {
  const [activeStage, setActiveStage] = useState(0);
  const [isSparkNexzBenchmark, setIsSparkNexzBenchmark] = useState(true);
  const [activeArchLayer, setActiveArchLayer] = useState<'frontend' | 'backend' | 'database'>('frontend');

  const pillarRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      pillarRefs.current.forEach((pillar, idx) => {
        if (!pillar) return;
        const rect = pillar.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.5 && rect.bottom >= window.innerHeight * 0.25) {
          setActiveStage(idx);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="capabilities" data-chapter="03 / CAPABILITIES" className="py-16 sm:py-24 bg-white border-y border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">Core Capabilities</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian mt-2 tracking-tight">
            Engineered With Precision.
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mt-2">
            Scroll through our three focused pillars—watch the interactive blueprint stage morph live as you move down.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT PINNED INTERACTIVE MORPH STAGE (Desktop Sticky) */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="bg-obsidian text-white rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-2xl relative overflow-hidden">
              
              {/* Stage Header + Step Progress Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span id="stageBadgeNumber" className="px-2.5 py-0.5 rounded-md bg-cobalt text-white font-bold">
                    {stageMeta[activeStage].num}
                  </span>
                  <span id="stageBadgeTitle" className="text-stone-300 uppercase tracking-wider">
                    {stageMeta[activeStage].title}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveStage(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        activeStage === idx ? 'w-6 bg-azure-light' : 'w-2.5 bg-stone-700'
                      }`}
                      aria-label={`Switch to blueprint ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* MORPH STATE 0: Business Website Lighthouse Simulator */}
              {activeStage === 0 && (
                <div id="morphPanel-0" className="spring-panel mt-6 space-y-5 animate-fade-up">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-stone-400">Live Architecture Audit</span>
                    <button
                      onClick={() => setIsSparkNexzBenchmark(!isSparkNexzBenchmark)}
                      id="speedToggleBtn"
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-colors ${
                        isSparkNexzBenchmark
                          ? 'bg-cobalt text-white hover:bg-cobalt-dark'
                          : 'bg-stone-700 text-white'
                      }`}
                    >
                      {isSparkNexzBenchmark ? 'SparkNexz Build' : 'Generic Template'}
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-charcoal p-4 rounded-2xl border border-stone-800">
                      <span
                        id="metricPerf"
                        className={`font-display font-extrabold text-2xl sm:text-3xl ${
                          isSparkNexzBenchmark ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {isSparkNexzBenchmark ? '99' : '46'}
                      </span>
                      <span className="block text-[10px] font-mono text-stone-400 mt-1">Performance</span>
                    </div>
                    <div className="bg-charcoal p-4 rounded-2xl border border-stone-800">
                      <span
                        id="metricSeo"
                        className={`font-display font-extrabold text-2xl sm:text-3xl ${
                          isSparkNexzBenchmark ? 'text-emerald-400' : 'text-sky-400'
                        }`}
                      >
                        {isSparkNexzBenchmark ? '100' : '62'}
                      </span>
                      <span className="block text-[10px] font-mono text-stone-400 mt-1">SEO Score</span>
                    </div>
                    <div className="bg-charcoal p-4 rounded-2xl border border-stone-800">
                      <span
                        id="metricLoad"
                        className={`font-display font-extrabold text-2xl sm:text-3xl ${
                          isSparkNexzBenchmark ? 'text-azure-light' : 'text-rose-400'
                        }`}
                      >
                        {isSparkNexzBenchmark ? '0.8s' : '4.7s'}
                      </span>
                      <span className="block text-[10px] font-mono text-stone-400 mt-1">First Paint</span>
                    </div>
                  </div>
                  <p id="benchmarkCaption" className="text-xs text-stone-400 bg-charcoal/60 p-3.5 rounded-xl border border-stone-800/80">
                    {isSparkNexzBenchmark
                      ? 'Clean semantic Tailwind & HTML architecture for instant mobile loads.'
                      : 'Heavy page-builder plugins slow down mobile devices and lose leads.'}
                  </p>
                </div>
              )}

              {/* MORPH STATE 1: Full-Stack Architecture Switcher */}
              {activeStage === 1 && (
                <div id="morphPanel-1" className="spring-panel mt-6 space-y-4 animate-fade-up">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-stone-400">System Stack Inspector</span>
                    <div className="flex gap-1 bg-charcoal p-1 rounded-xl border border-stone-800 text-[11px] font-mono">
                      {(['frontend', 'backend', 'database'] as const).map((layer) => (
                        <button
                          key={layer}
                          onClick={() => setActiveArchLayer(layer)}
                          id={`archBtn-${layer}`}
                          className={`px-2.5 py-1 rounded-lg uppercase ${
                            activeArchLayer === layer
                              ? 'bg-cobalt text-white font-bold'
                              : 'text-stone-400'
                          }`}
                        >
                          {layer === 'frontend' ? 'UI' : layer === 'backend' ? 'API' : 'DB'}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div
                    id="archCodePreview"
                    className="bg-black/70 rounded-2xl p-4 font-mono text-xs text-emerald-400 leading-relaxed border border-stone-800"
                  >
                    {activeArchLayer === 'frontend' && (
                      <>
                        {'// Responsive Component Layer'}<br />
                        &lt;AppShell auth=&quot;JWT_RoleGuard&quot;&gt;<br />
                        &nbsp;&nbsp;&lt;DashboardMetrics realtime /&gt;<br />
                        &nbsp;&nbsp;&lt;WhatsAppLeadWebhook /&gt;<br />
                        &lt;/AppShell&gt;
                      </>
                    )}
                    {activeArchLayer === 'backend' && (
                      <>
                        {'// REST API & Business Logic'}<br />
                        POST /api/v1/leads/capture<br />
                        → Validate Schema + RateLimit<br />
                        → Trigger Instant Notification
                      </>
                    )}
                    {activeArchLayer === 'database' && (
                      <>
                        {'// Normalized Relational Schema'}<br />
                        users (id, role, email, hash)<br />
                        bookings (id, status, slot_time)<br />
                        audit_logs (id, event, created_at)
                      </>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] font-mono text-stone-300">
                    <span className="px-2.5 py-1 rounded-md bg-charcoal border border-stone-800">React / Next.js</span>
                    <span className="px-2.5 py-1 rounded-md bg-charcoal border border-stone-800">Node / Python</span>
                    <span className="px-2.5 py-1 rounded-md bg-charcoal border border-stone-800">MySQL / MongoDB</span>
                  </div>
                </div>
              )}

              {/* MORPH STATE 2: Final-Year Student Kit Checklist */}
              {activeStage === 2 && (
                <div id="morphPanel-2" className="spring-panel mt-6 space-y-3 animate-fade-up">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs text-emerald-400 font-bold">
                      📦 Complete Student Submission Bundle
                    </span>
                    <span className="font-mono text-xs text-stone-400">₹1,999 – ₹3,999</span>
                  </div>
                  <div className="space-y-2 text-xs font-medium">
                    <div className="flex items-center justify-between bg-charcoal px-3.5 py-2.5 rounded-xl border border-stone-800">
                      <span>📁 Full Frontend + Backend Source Code</span>
                      <span className="font-mono text-[10px] text-emerald-400 font-bold">TESTED</span>
                    </div>
                    <div className="flex items-center justify-between bg-charcoal px-3.5 py-2.5 rounded-xl border border-stone-800">
                      <span>📄 60-Page Editable IEEE / College Report</span>
                      <span className="font-mono text-[10px] text-sky-300 font-bold">.DOCX</span>
                    </div>
                    <div className="flex items-center justify-between bg-charcoal px-3.5 py-2.5 rounded-xl border border-stone-800">
                      <span>📊 Review 1, 2 &amp; Final PPT + UML Diagrams</span>
                      <span className="font-mono text-[10px] text-indigo-300 font-bold">.PPTX</span>
                    </div>
                    <div className="flex items-center justify-between bg-charcoal px-3.5 py-2.5 rounded-xl border border-stone-800">
                      <span>🖥️ 1-on-1 Live AnyDesk Laptop Setup + Viva Q&amp;A</span>
                      <span className="font-mono text-[10px] text-azure-light font-bold">PRO KIT</span>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* RIGHT SCROLLING NARRATIVE PILLARS (TRIGGERS LEFT STAGE MORPH) */}
          <div className="lg:col-span-6 space-y-8 sm:space-y-12">
            
            {/* Pillar 01 */}
            <div
              ref={(el) => { pillarRefs.current[0] = el; }}
              data-pillar="0"
              onClick={() => setActiveStage(0)}
              className={`capability-pillar bg-alabaster rounded-3xl p-7 sm:p-9 transition-all cursor-pointer ${
                activeStage === 0
                  ? 'border-2 border-obsidian shadow-md'
                  : 'border border-hairline'
              }`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cobalt-soft text-cobalt font-mono text-xs font-bold">
                01 / BUSINESS &amp; BRAND WEBSITES
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mt-4">
                High-Converting Websites That Turn Visitors Into Enquiries.
              </h3>
              <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                We design and code modern, mobile-first websites for businesses, clinics, D2C brands, and institutes—engineered with direct WhatsApp lead capture, fast load times, and clean on-page SEO.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">Custom UI/UX</span>
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">WhatsApp Lead Funnel</span>
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">Google SEO Ready</span>
              </div>
            </div>

            {/* Pillar 02 */}
            <div
              ref={(el) => { pillarRefs.current[1] = el; }}
              data-pillar="1"
              onClick={() => setActiveStage(1)}
              className={`capability-pillar bg-alabaster rounded-3xl p-7 sm:p-9 transition-all cursor-pointer ${
                activeStage === 1
                  ? 'border-2 border-obsidian shadow-md'
                  : 'border border-hairline'
              }`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-azure-soft text-azure font-mono text-xs font-bold">
                02 / CUSTOM FULL-STACK WEB APPS
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mt-4">
                Tailored Web Portals, Admin Panels &amp; Workflow Automation.
              </h3>
              <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                Need more than a brochure site? We build custom web applications from scratch—featuring secure user authentication, role-based dashboards, REST APIs, and clean database architecture.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">React / Next.js</span>
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">Node.js / Python API</span>
                <span className="px-3 py-1 rounded-lg bg-white border border-hairline text-xs font-mono font-semibold">MySQL / MongoDB</span>
              </div>
            </div>

            {/* Pillar 03 */}
            <div
              ref={(el) => { pillarRefs.current[2] = el; }}
              data-pillar="2"
              onClick={() => setActiveStage(2)}
              className={`capability-pillar bg-alabaster rounded-3xl p-7 sm:p-9 transition-all cursor-pointer ${
                activeStage === 2
                  ? 'border-2 border-obsidian shadow-md'
                  : 'border border-hairline'
              }`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage-soft text-sage font-mono text-xs font-bold">
                03 / FINAL-YEAR ENGINEERING &amp; MCA KITS
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mt-4">
                Complete Source Code + IEEE Documentation + Local Setup.
              </h3>
              <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                Built for CSE, IT, BCA &amp; MCA students during submission season. Every project bundle includes tested source code, database schema, 60-page editable report, review PPTs, and 1-on-1 AnyDesk installation.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-obsidian hover:bg-cobalt text-white text-xs font-bold transition-colors"
                >
                  <span>Browse All 10 Project Kits</span>
                  <span>→</span>
                </a>
                <span className="font-mono text-xs font-bold text-stone-500">Starting at ₹1,999</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
