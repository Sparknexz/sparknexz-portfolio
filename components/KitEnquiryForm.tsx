'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageSquare } from 'lucide-react';
import { trackKitEvent } from '@/lib/analytics';

interface KitEnquiryFormProps {
  kitId?: string;
  kitTitle?: string;
}

export default function KitEnquiryForm({
  kitId = 'KIT-07',
  kitTitle = 'VeriCred — Decentralized Credential Verifier',
}: KitEnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      setStatus('error');
      setFeedback('Please check the consent box before submitting.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, kitId, consent }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not submit enquiry. Please check your details.');
        return;
      }

      trackKitEvent('kit_enquiry_submit', {
        kitId,
        kitTitle,
        source: 'optional-enquiry-form',
        statusCode: res.status,
      });

      setStatus('submitted');
      setFeedback(
        data.enquiryId
          ? `Thank you! Your optional enquiry (${data.enquiryId}) has been saved.`
          : 'Thank you! Your optional enquiry has been saved.'
      );
      setName('');
      setEmail('');
      setMessage('');
      setConsent(false);
    } catch {
      setStatus('error');
      setFeedback('Network error. You can also reach us directly on WhatsApp or email.');
    }
  };

  const whatsappHref = `https://wa.me/919344110269?text=${encodeURIComponent(
    `Hi SparkNexz! I downloaded ${kitId} (${kitTitle}) and would like to enquire about customization or premium project kits.`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-hairline shadow-lg shadow-stone-200/40 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-hairline">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase text-cobalt">
            Optional Enquiry • No Login Needed
          </span>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl text-obsidian mt-1">
            Need Customization or Academic Support?
          </h3>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sage-soft hover:bg-emerald-100 text-sage border border-emerald-200 text-xs font-bold transition-colors shrink-0"
        >
          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
          <span>WhatsApp SparkNexz</span>
        </a>
      </div>

      <p className="text-xs sm:text-sm text-stone-600 mt-4">
        Downloading <span className="font-mono font-semibold text-obsidian">{kitId}</span> is completely free and open. Only fill out this optional form if you want SparkNexz to follow up with you about custom project modifications, IEEE documentation, or premium kits.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4" noValidate>
        <div>
          <label htmlFor="enquiry-name" className="block text-xs font-bold text-obsidian mb-1.5">
            Your Name
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Karthik / Final Year CSE"
            className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-medium text-obsidian focus:outline-none focus:border-cobalt focus:bg-white"
          />
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-xs font-bold text-obsidian mb-1.5">
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-medium text-obsidian focus:outline-none focus:border-cobalt focus:bg-white"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="block text-xs font-bold text-obsidian mb-1.5">
            Project Notes or Questions (Optional)
          </label>
          <textarea
            id="enquiry-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us if you need custom features, college report formatting, or AnyDesk setup help."
            className="w-full px-4 py-3 rounded-xl bg-alabaster border border-hairline text-xs font-medium text-obsidian focus:outline-none focus:border-cobalt focus:bg-white resize-y"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-stone-300 text-cobalt focus:ring-cobalt"
            />
            <span className="text-xs text-stone-600 leading-relaxed">
              I explicitly consent to SparkNexz contacting me at the email provided regarding this project kit enquiry. (Unchecked by default; you can still download the free kit without submitting.)
            </span>
          </label>
        </div>

        <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-obsidian hover:bg-cobalt disabled:opacity-70 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{status === 'submitting' ? 'Sending...' : 'Send Optional Enquiry'}</span>
          </button>

          <div aria-live="polite" className="text-xs font-medium">
            {status === 'submitted' && (
              <span className="inline-flex items-center gap-1.5 text-sage font-semibold">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                {feedback}
              </span>
            )}
            {status === 'error' && (
              <span className="inline-flex items-center gap-1.5 text-red-600 font-semibold">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                {feedback}
              </span>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
