export type AnalyticsEventName =
  | 'kit_download_click'
  | 'kit_download_success'
  | 'kit_download_error'
  | 'kit_enquiry_submit';

export interface AnalyticsPayload {
  kitId: string;
  kitTitle?: string;
  source?: string;
  statusCode?: number;
  error?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
    va?: (event: string, data?: Record<string, unknown>) => void;
  }
}

/**
 * Dispatches analytics events to any configured provider (GA4, Plausible, Vercel Analytics)
 * and emits a DOM CustomEvent for internal telemetry listeners.
 */
export function trackKitEvent(event: AnalyticsEventName, payload: AnalyticsPayload): void {
  if (typeof window === 'undefined') return;

  const eventData: Record<string, unknown> = {
    kit_id: payload.kitId,
    kit_title: payload.kitTitle ?? '',
    source: payload.source ?? 'web',
    ...(payload.statusCode !== undefined ? { status_code: payload.statusCode } : {}),
    ...(payload.error ? { error: payload.error } : {}),
  };

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', event, eventData);
    }
    if (typeof window.plausible === 'function') {
      window.plausible(event, { props: eventData });
    }
    if (typeof window.va === 'function') {
      window.va('event', { name: event, ...eventData });
    }
    window.dispatchEvent(
      new CustomEvent('sparknexz:analytics', {
        detail: { event, payload: eventData, timestamp: new Date().toISOString() },
      })
    );
  } catch {
    // Non-blocking telemetry: never interrupt user download flow
  }
}
