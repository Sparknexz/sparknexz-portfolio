'use client';

import React, { useState } from 'react';
import { Download, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { trackKitEvent } from '@/lib/analytics';

interface DownloadKitButtonProps {
  kitId: string;
  kitTitle: string;
  apiEndpoint: string;
  archiveFilename: string;
  source?: string;
  label?: string;
  className?: string;
}

export default function DownloadKitButton({
  kitId,
  kitTitle,
  apiEndpoint,
  archiveFilename,
  source = 'card',
  label = 'Download Free Project Kit',
  className = '',
}: DownloadKitButtonProps) {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleDownload = async () => {
    if (status === 'downloading') return;

    setStatus('downloading');
    setErrorMessage('');

    trackKitEvent('kit_download_click', {
      kitId,
      kitTitle,
      source,
    });

    try {
      const response = await fetch(apiEndpoint, {
        method: 'GET',
        cache: 'no-store',
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        const msg = errPayload.error || `Download failed (HTTP ${response.status})`;
        trackKitEvent('kit_download_error', {
          kitId,
          kitTitle,
          source,
          statusCode: response.status,
          error: msg,
        });
        setStatus('error');
        setErrorMessage(msg);
        return;
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = archiveFilename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);

      trackKitEvent('kit_download_success', {
        kitId,
        kitTitle,
        source,
        statusCode: response.status,
      });

      setStatus('success');
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      try {
        const anchor = document.createElement('a');
        anchor.href = apiEndpoint;
        anchor.download = archiveFilename;
        anchor.rel = 'noopener noreferrer';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setStatus('success');
        setTimeout(() => setStatus('idle'), 4000);
      } catch {
        trackKitEvent('kit_download_error', {
          kitId,
          kitTitle,
          source,
          error: 'Network error during download',
        });
        setStatus('error');
        setErrorMessage('Unable to start download. Please try again.');
      }
    }
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleDownload}
        disabled={status === 'downloading'}
        aria-busy={status === 'downloading'}
        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-cyan hover:bg-white disabled:opacity-75 text-void text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy ${className}`}
      >
        {status === 'downloading' ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Preparing ZIP Archive...</span>
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>Download Started</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>

      <div aria-live="polite" className="min-h-[18px] mt-1.5">
        {status === 'error' && errorMessage && (
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </p>
        )}
        {status === 'success' && (
          <p className="text-[11px] font-mono text-success font-medium">
            ✓ {archiveFilename} downloaded. No login required.
          </p>
        )}
      </div>
    </div>
  );
}
