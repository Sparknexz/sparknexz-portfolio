'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import KitEnquiryForm from '@/components/KitEnquiryForm';

const trackOptions = [
  'Starter Business Website (₹15,000+)',
  'Business Service Website (Like Yuvas Pet Care)',
  'D2C Product Storefront (Like Yuva Naturals)',
  'Custom Web Application (₹35,000+)',
  'Full-Stack Startup MVP (₹65,000+)',
  'Student Standard Kit (₹1,999)',
  'Student Pro AnyDesk Kit (₹3,999)',
];

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [category, setCategory] = useState(trackOptions[0]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const track = searchParams.get('track');
    if (track && trackOptions.includes(track)) {
      setCategory(track);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi SparkNexz!%0A*Name:* ${encodeURIComponent(name.trim())}%0A*Interested In:* ${encodeURIComponent(category)}%0A*Details:* ${encodeURIComponent(message.trim() || 'Please share next steps.')}`;
    window.open(`https://wa.me/919344110269?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-12">
      {/* Preserved WhatsApp Brief Builder */}
      <div className="rounded-2xl bg-navy/90 border border-subtle p-6 sm:p-10 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-subtle">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              Direct Founder Response
            </span>
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-ink mt-1">
              Launch a Project Brief
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-mono text-success bg-success/10 px-3.5 py-1.5 rounded-full border border-success/30 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-success" />
            <span>Replies on WhatsApp</span>
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contactName" className="block text-xs font-medium text-ink mb-2">
              Your Name / Business or College
            </label>
            <input
              type="text"
              id="contactName"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Karthik / Apex Traders / CSE Final Year"
              className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
            />
          </div>

          <div>
            <label htmlFor="contactCategory" className="block text-xs font-medium text-ink mb-2">
              Select Track / Package
            </label>
            <select
              id="contactCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink focus:outline-none focus:border-cyan"
            >
              {trackOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="contactMessage" className="block text-xs font-medium text-ink mb-2">
              Project Details or Selected Kit Title
            </label>
            <textarea
              id="contactMessage"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us your website goal, deadline, or which final-year project kit you want..."
              className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
            />
          </div>

          <div className="sm:col-span-2 pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Send Brief via WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      {/* Consent-Based Email Enquiry API Form */}
      <KitEnquiryForm kitId="GENERAL" kitTitle="SparkNexz Project Enquiry" />
    </div>
  );
}
