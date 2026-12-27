'use client';

import React, { useState } from 'react';

interface ContactSectionProps {
  prefilledCategory: string;
}

export default function ContactSection({ prefilledCategory }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const category = selectedCategory ?? (prefilledCategory || 'Starter Business Website (₹15,000+)');
  const setCategory = setSelectedCategory;
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi SparkNexz!%0A*Name:* ${encodeURIComponent(name.trim())}%0A*Interested In:* ${encodeURIComponent(category)}%0A*Details:* ${encodeURIComponent(message.trim() || 'Please share next steps.')}`;
    window.open(`https://wa.me/919344110269?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contact" data-chapter="06 / START BRIEF" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="bg-white rounded-3xl border border-hairline shadow-xl shadow-stone-200/50 p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-hairline">
          <div>
            <span className="font-mono text-xs font-bold uppercase text-cobalt">Direct Founder Response</span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-obsidian mt-1">
              Launch a Project Brief
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sage bg-sage-soft px-3.5 py-1.5 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-sage animate-ping"></span> Replies on WhatsApp
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">
              Your Name / Business or College
            </label>
            <input
              type="text"
              id="briefName"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Karthik / Apex Traders / CSE Final Year"
              className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-medium focus:outline-none focus:border-cobalt focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">
              Select Track / Package
            </label>
            <select
              id="briefCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-bold text-obsidian focus:outline-none focus:border-cobalt focus:bg-white"
            >
              <option value="Starter Business Website (₹15,000+)">Starter Business Website (₹15,000+)</option>
              <option value="Business Service Website (Like Yuvas Pet Care)">Business Service Website (Like Yuvas Pet Care)</option>
              <option value="D2C Product Storefront (Like Yuva Naturals)">D2C Product Storefront (Like Yuva Naturals)</option>
              <option value="Custom Web Application (₹35,000+)">Custom Web Application (₹35,000+)</option>
              <option value="Full-Stack Startup MVP (₹65,000+)">Full-Stack Startup MVP (₹65,000+)</option>
              <option value="Student Standard Kit (₹1,999)">Student Standard Kit (₹1,999)</option>
              <option value="Student Pro AnyDesk Kit (₹3,999)">Student Pro AnyDesk Kit (₹3,999)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-obsidian mb-1.5">
              Project Details or Selected Kit Title
            </label>
            <textarea
              id="briefMessage"
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us your website goal, deadline, or which final-year project kit you want..."
              className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-medium focus:outline-none focus:border-cobalt focus:bg-white"
            ></textarea>
          </div>

          <div className="sm:col-span-2 pt-1">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-obsidian hover:bg-cobalt text-white text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Send Brief via WhatsApp</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
