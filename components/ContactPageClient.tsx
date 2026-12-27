'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, AlertCircle, MessageSquare, Mail } from 'lucide-react';

const enquiryCategories = [
  'Website Development',
  'Custom Software',
  'Student Projects',
  'Academy Courses',
  'Institutional Collaboration',
  'Other Enquiries',
];

interface ContactPageClientProps {
  emailRelayConfigured?: boolean;
}

export default function ContactPageClient({
  emailRelayConfigured = false,
}: ContactPageClientProps) {
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(() => {
    const track = searchParams.get('track');
    return track && enquiryCategories.includes(track) ? track : enquiryCategories[0];
  });
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackRequired, setFallbackRequired] = useState(false);
  const [successInfo, setSuccessInfo] = useState<{
    enquiryId: string;
    message: string;
  } | null>(null);

  const validateFields = (requireEmailAndConsent: boolean): string | null => {
    if (name.trim().length < 2) {
      return 'Please enter your name, business, or college name.';
    }
    if (requireEmailAndConsent) {
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'Please enter a valid email address so we can reply.';
      }
      if (!consent) {
        return 'Please confirm consent before submitting your email enquiry.';
      }
    }
    if (message.trim().length < 5) {
      return 'Please include a short description of your requirement.';
    }
    return null;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const err = validateFields(false);
    if (err) {
      setErrorMsg(err);
      return;
    }
    const text = `Hi SparkNexz!%0A*Category:* ${encodeURIComponent(
      category
    )}%0A*Name:* ${encodeURIComponent(name.trim())}%0A*Details:* ${encodeURIComponent(
      message.trim()
    )}`;
    window.open(`https://wa.me/919344110269?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = async () => {
    setErrorMsg(null);
    setFallbackRequired(false);
    setSuccessInfo(null);
    const err = validateFields(true);
    if (err) {
      setErrorMsg(err);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          kitId: category,
          message: `[${category}] ${message.trim()}`,
          consent,
          companyWebsite,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFallbackRequired(Boolean(data?.fallbackRequired));
        setErrorMsg(data?.error || 'Unable to submit enquiry. Please try WhatsApp or email directly.');
      } else {
        setSuccessInfo({
          enquiryId: data.enquiryId,
          message: data.message || 'Enquiry submitted successfully.',
        });
        setMessage('');
      }
    } catch {
      setFallbackRequired(true);
      setErrorMsg('Network error while submitting. Please contact sparknexz@gmail.com or WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-surface border border-subtle p-6 sm:p-10 shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-subtle">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              Business &amp; Student Enquiries
            </span>
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-ink mt-1">
              Start a Conversation
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-mono text-success bg-success/10 px-3.5 py-1.5 rounded-full border border-success/30 self-start sm:self-auto">
            <span className="w-2 h-2 rounded-full bg-success" />
            <span>WhatsApp &amp; Email</span>
          </span>
        </div>

        <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-5" noValidate>
          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contactCompanyWebsite">Company Website</label>
            <input
              id="contactCompanyWebsite"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contactName" className="block text-xs font-medium text-ink mb-2">
                Your Name / Business or College *
              </label>
              <input
                type="text"
                id="contactName"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Karthik / Apex Traders / CSE Final Year"
                className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
              />
            </div>

            <div>
              <label htmlFor="contactCategory" className="block text-xs font-medium text-ink mb-2">
                Enquiry Category *
              </label>
              <select
                id="contactCategory"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-sm text-ink focus:outline-none focus:border-cyan"
              >
                {enquiryCategories.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {emailRelayConfigured && (
            <>
              <div>
                <label htmlFor="contactEmail" className="block text-xs font-medium text-ink mb-2">
                  Email Address (required for Email Enquiry)
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="contactMessage" className="block text-xs font-medium text-ink mb-2">
              Project or Course Details *
            </label>
            <textarea
              id="contactMessage"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your website goals, software workflow, project kit ID, or institutional requirements..."
              className="w-full px-4 py-3 rounded-xl bg-void border border-subtle text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-cyan"
            />
          </div>

          {emailRelayConfigured && (
            <label className="flex items-start gap-2.5 text-xs text-muted cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded border-subtle bg-void text-cyan focus:ring-cyan"
              />
              <span>
                I agree to let SparkNexz store my enquiry details to respond to this request (for email submissions).
              </span>
            </label>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 space-y-2 text-xs sm:text-sm text-red-300"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
              {fallbackRequired && (
                <div className="flex flex-wrap gap-2 pl-6 pt-1">
                  <a
                    href={`https://wa.me/919344110269?text=${encodeURIComponent(
                      `Hi SparkNexz!\nCategory: ${category}\nName: ${name.trim()}\nDetails: ${message.trim()}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan text-void text-xs font-semibold"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:sparknexz@gmail.com?subject=${encodeURIComponent(
                      `SparkNexz Enquiry: ${category}`
                    )}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-void border border-subtle text-ink text-xs font-medium"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email sparknexz@gmail.com</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {successInfo && (
            <div
              role="status"
              className="rounded-xl bg-success/10 border border-success/30 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-success"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">
                  Enquiry Recorded ({successInfo.enquiryId})
                </p>
                <p className="text-ink/85 mt-0.5">{successInfo.message}</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-cyan hover:bg-white text-void text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>Send via WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {emailRelayConfigured ? (
              <button
                type="button"
                disabled={submitting}
                onClick={handleEmailSubmit}
                className="w-full py-3.5 px-5 rounded-xl bg-void border border-subtle hover:border-cyan/50 text-ink hover:text-cyan text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Submitting...' : 'Submit Email Enquiry'}</span>
              </button>
            ) : (
              <a
                href={`mailto:sparknexz@gmail.com?subject=${encodeURIComponent(
                  `SparkNexz Enquiry: ${category}`
                )}&body=${encodeURIComponent(
                  `Name / Organization: ${name.trim()}\nCategory: ${category}\n\n${message.trim()}`
                )}`}
                className="w-full py-3.5 px-5 rounded-xl bg-void border border-subtle hover:border-cyan/50 text-ink hover:text-cyan text-sm font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email sparknexz@gmail.com</span>
              </a>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
