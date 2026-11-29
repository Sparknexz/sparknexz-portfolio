'use client';

import React, { useState } from 'react';

interface PricingSectionProps {
  onPrefillBrief: (category: string) => void;
}

export default function PricingSection({ onPrefillBrief }: PricingSectionProps) {
  const [pricingTab, setPricingTab] = useState<'business' | 'student'>('business');

  return (
    <section id="pricing" data-chapter="05 / PRICING" className="py-16 sm:py-24 bg-white border-y border-hairline">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
            Upfront &amp; Transparent
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-obsidian mt-2 tracking-tight">
            Choose Your Track
          </h2>

          {/* Interactive Pricing Audience Toggle */}
          <div className="mt-6 inline-flex bg-alabaster p-1.5 rounded-2xl border border-hairline">
            <button
              id="priceTab-business"
              onClick={() => setPricingTab('business')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                pricingTab === 'business'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'text-stone-600 hover:text-obsidian'
              }`}
            >
              Business Studio
            </button>
            <button
              id="priceTab-student"
              onClick={() => setPricingTab('student')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                pricingTab === 'student'
                  ? 'bg-obsidian text-white shadow-xs'
                  : 'text-stone-600 hover:text-obsidian'
              }`}
            >
              Final Year Student Kits
            </button>
          </div>
        </div>

        {/* Business Studio Pricing Grid */}
        {pricingTab === 'business' && (
          <div id="pricingGrid-business" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-up">
            {/* Starter */}
            <div className="bg-alabaster rounded-3xl p-7 border border-hairline flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-stone-500 uppercase">Starter Website</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-3xl text-obsidian">₹15,000+</span>
                  <span className="text-xs text-stone-500">/ one-time</span>
                </div>
                <p className="text-xs text-stone-600 mt-2">
                  Ideal for local businesses, clinics, consultants &amp; personal portfolios.
                </p>
                <ul className="mt-5 pt-5 border-t border-hairline space-y-2.5 text-xs font-medium text-stone-700">
                  <li>✓ Up to 5 Responsive Pages</li>
                  <li>✓ Direct WhatsApp &amp; Enquiry Form</li>
                  <li>✓ Basic On-Page SEO &amp; Speed Setup</li>
                  <li>✓ 7–10 Day Delivery</li>
                </ul>
              </div>
              <button
                onClick={() => onPrefillBrief('Starter Business Website (₹15,000+)')}
                className="mt-7 w-full py-3.5 rounded-xl bg-white hover:bg-obsidian hover:text-white text-obsidian border border-hairline text-xs font-bold transition-colors"
              >
                Select Starter Plan →
              </button>
            </div>

            {/* Custom Web App (Popular) */}
            <div className="bg-obsidian text-white rounded-3xl p-7 border-2 border-cobalt shadow-2xl flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-cobalt text-white font-mono text-[10px] font-bold uppercase">
                Most Popular
              </span>
              <div>
                <span className="font-mono text-xs font-bold text-azure-light uppercase">Custom Web App</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-3xl text-white">₹35,000+</span>
                  <span className="text-xs text-stone-400">/ milestone</span>
                </div>
                <p className="text-xs text-stone-300 mt-2">
                  For businesses needing custom portals, dashboards, bookings, or automation.
                </p>
                <ul className="mt-5 pt-5 border-t border-stone-800 space-y-2.5 text-xs font-medium text-stone-200">
                  <li>✓ Custom UI/UX &amp; Admin Dashboard</li>
                  <li>✓ Multi-Role Login &amp; Database Setup</li>
                  <li>✓ API, Payment &amp; Automated Alerts</li>
                  <li>✓ 14–21 Day Delivery</li>
                </ul>
              </div>
              <button
                onClick={() => onPrefillBrief('Custom Web Application (₹35,000+)')}
                className="mt-7 w-full py-3.5 rounded-xl bg-cobalt hover:bg-cobalt-dark text-white text-xs font-bold shadow-md transition-colors"
              >
                Start Custom Web App →
              </button>
            </div>

            {/* Full-Stack MVP */}
            <div className="bg-alabaster rounded-3xl p-7 border border-hairline flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-stone-500 uppercase">Full-Stack MVP</span>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-display font-extrabold text-3xl text-obsidian">₹65,000+</span>
                  <span className="text-xs text-stone-500">/ full IP</span>
                </div>
                <p className="text-xs text-stone-600 mt-2">
                  End-to-end SaaS or product builds engineered for startup founders.
                </p>
                <ul className="mt-5 pt-5 border-t border-hairline space-y-2.5 text-xs font-medium text-stone-700">
                  <li>✓ React / Next.js + Node / Python Backend</li>
                  <li>✓ Scalable Cloud Hosting &amp; CI/CD</li>
                  <li>✓ Complete Source Code &amp; API Docs</li>
                  <li>✓ 21–35 Day Delivery</li>
                </ul>
              </div>
              <button
                onClick={() => onPrefillBrief('Full-Stack Startup MVP (₹65,000+)')}
                className="mt-7 w-full py-3.5 rounded-xl bg-white hover:bg-obsidian hover:text-white text-obsidian border border-hairline text-xs font-bold transition-colors"
              >
                Scope Startup MVP →
              </button>
            </div>
          </div>
        )}

        {/* Student Kits Pricing Grid */}
        {pricingTab === 'student' && (
          <div id="pricingGrid-student" className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto animate-fade-up">
            {/* Standard Student Kit */}
            <div className="bg-alabaster rounded-3xl p-7 border border-hairline flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-stone-500 uppercase">Standard Student Kit</span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-3xl text-obsidian">₹1,999</span>
                  <span className="text-xs text-stone-500">complete ZIP bundle</span>
                </div>
                <p className="text-xs text-stone-600 mt-2">
                  Best for students comfortable setting up Python/Node environments using our guide.
                </p>
                <ul className="mt-5 pt-5 border-t border-hairline space-y-2.5 text-xs font-medium text-stone-700">
                  <li>✓ Complete Source Code + Database Schema</li>
                  <li>✓ Step-by-Step Local Setup README</li>
                  <li>✓ 60-Page Editable Base Report (.DOCX)</li>
                  <li>✓ Review Presentation Slides (.PPTX)</li>
                </ul>
              </div>
              <button
                onClick={() => onPrefillBrief('Student Standard Kit (₹1,999)')}
                className="mt-7 w-full py-3.5 rounded-xl bg-white hover:bg-obsidian hover:text-white text-obsidian border border-hairline text-xs font-bold transition-colors"
              >
                Order Standard Kit →
              </button>
            </div>

            {/* Pro Done-For-You Student Kit */}
            <div className="bg-obsidian text-white rounded-3xl p-7 border-2 border-sage shadow-2xl flex flex-col justify-between relative">
              <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-sage text-white font-mono text-[10px] font-bold uppercase">
                Recommended for Viva
              </span>
              <div>
                <span className="font-mono text-xs font-bold text-emerald-400 uppercase">Pro AnyDesk Setup Kit</span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display font-extrabold text-3xl text-white">₹3,999</span>
                  <span className="text-xs text-stone-400">done-for-you</span>
                </div>
                <p className="text-xs text-stone-300 mt-2">
                  Zero setup stress—we install it live on your laptop and customize the title/UI.
                </p>
                <ul className="mt-5 pt-5 border-t border-stone-800 space-y-2.5 text-xs font-medium text-stone-200">
                  <li>✓ Everything in Standard Kit</li>
                  <li>✓ 1-on-1 Live AnyDesk / Zoom Laptop Setup</li>
                  <li>✓ Custom Project Title &amp; Color Theme Tweak</li>
                  <li>✓ UML/DFD/ER Diagrams + 15 Viva Q&amp;A Sheet</li>
                </ul>
              </div>
              <button
                onClick={() => onPrefillBrief('Student Pro AnyDesk Kit (₹3,999)')}
                className="mt-7 w-full py-3.5 rounded-xl bg-sage hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition-colors"
              >
                Order Pro AnyDesk Kit →
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
