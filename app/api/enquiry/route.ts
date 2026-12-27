import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export const runtime = 'nodejs';

// Per-instance sliding-window rate limiter (5 requests per 60s per IP).
// Note: Effective per warm serverless instance; distributed rate limiting requires Redis/WAF.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 16_384;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  if (ipRequests.size > 1000) {
    const firstKey = ipRequests.keys().next().value;
    if (firstKey) ipRequests.delete(firstKey);
  }
  return false;
}

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute before trying again.' },
      { status: 429 }
    );
  }

  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawText);

    // Honeypot spam check (must remain empty)
    if (typeof body?.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      return NextResponse.json(
        { error: 'Invalid submission.' },
        { status: 400 }
      );
    }

    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const kitId = typeof body?.kitId === 'string' ? body.kitId.trim() : 'GENERAL';
    const consent = body?.consent === true;

    if (!name || name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: 'Please enter a valid name (2–120 characters).' },
        { status: 400 }
      );
    }
    if (!email || email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (message.length > 2000) {
      return NextResponse.json(
        { error: 'Message must be 2,000 characters or fewer.' },
        { status: 400 }
      );
    }
    if (kitId.length > 80) {
      return NextResponse.json(
        { error: 'Invalid enquiry category.' },
        { status: 400 }
      );
    }
    if (!consent) {
      return NextResponse.json(
        { error: 'Explicit consent is required before submitting an enquiry.' },
        { status: 400 }
      );
    }

    const enquiryId = `ENQ-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    const record = {
      enquiryId,
      kitId,
      name,
      email,
      message,
      consent: true,
      receivedAt,
    };

    // 1. Durable external webhook delivery (required in serverless/production)
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      let parsed: URL;
      try {
        parsed = new URL(webhookUrl);
      } catch {
        return NextResponse.json(
          {
            ok: false,
            fallbackRequired: true,
            error:
              'Enquiry relay configuration is invalid. Please send your enquiry via WhatsApp (+91 93441 10269) or sparknexz@gmail.com.',
          },
          { status: 503 }
        );
      }

      if (parsed.protocol !== 'https:') {
        return NextResponse.json(
          {
            ok: false,
            fallbackRequired: true,
            error:
              'Enquiry relay requires HTTPS. Please contact SparkNexz directly via WhatsApp or sparknexz@gmail.com.',
          },
          { status: 503 }
        );
      }

      try {
        const hookRes = await fetch(parsed.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(8000),
        });

        if (!hookRes.ok) {
          return NextResponse.json(
            {
              ok: false,
              fallbackRequired: true,
              error:
                'Enquiry delivery service is temporarily unavailable. Please use WhatsApp or email sparknexz@gmail.com directly.',
            },
            { status: 503 }
          );
        }

        return NextResponse.json(
          {
            ok: true,
            enquiryId,
            kitId,
            deliveryMode: 'webhook',
            receivedAt,
            message: 'Enquiry delivered successfully. We will respond shortly.',
          },
          { status: 200 }
        );
      } catch {
        return NextResponse.json(
          {
            ok: false,
            fallbackRequired: true,
            error:
              'Unable to reach enquiry delivery service. Please use WhatsApp (+91 93441 10269) or sparknexz@gmail.com.',
          },
          { status: 503 }
        );
      }
    }

    // 2. Local development fallback only (never rely on ephemeral filesystem in production/serverless)
    const isProductionOrServerless =
      process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';

    if (isProductionOrServerless && process.env.ALLOW_LOCAL_ENQUIRY_STORAGE !== 'true') {
      return NextResponse.json(
        {
          ok: false,
          fallbackRequired: true,
          error:
            'Direct email relay is not configured on this deployment. Please send your enquiry via WhatsApp (+91 93441 10269) or sparknexz@gmail.com.',
        },
        { status: 503 }
      );
    }

    const enquiriesDir = path.join(process.cwd(), 'storage', 'enquiries');
    const enquiriesFile = path.join(enquiriesDir, 'enquiries.jsonl');
    await fs.mkdir(enquiriesDir, { recursive: true });
    await fs.appendFile(enquiriesFile, JSON.stringify(record) + '\n', 'utf8');

    return NextResponse.json(
      {
        ok: true,
        enquiryId,
        kitId,
        deliveryMode: 'local-dev',
        receivedAt,
        message: 'Enquiry saved locally (development mode).',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        fallbackRequired: true,
        error:
          'Unable to process enquiry. Please contact SparkNexz directly via WhatsApp (+91 93441 10269) or sparknexz@gmail.com.',
      },
      { status: 500 }
    );
  }
}
