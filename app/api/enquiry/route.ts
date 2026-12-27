import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export const runtime = 'nodejs';

// Lightweight per-instance sliding-window rate limiter (5 requests per 60s per IP)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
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
    const body = await request.json();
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

    // 1. Persist locally to storage/enquiries/enquiries.jsonl
    const enquiriesDir = path.join(process.cwd(), 'storage', 'enquiries');
    const enquiriesFile = path.join(enquiriesDir, 'enquiries.jsonl');
    await fs.mkdir(enquiriesDir, { recursive: true });
    await fs.appendFile(enquiriesFile, JSON.stringify(record) + '\n', 'utf8');

    // 2. Optionally deliver to external webhook (HTTPS only)
    let webhookDelivered = false;
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const parsed = new URL(webhookUrl);
        if (parsed.protocol === 'https:') {
          const hookRes = await fetch(parsed.toString(), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record),
          });
          webhookDelivered = hookRes.ok;
        }
      } catch {
        webhookDelivered = false;
      }
    }

    return NextResponse.json(
      {
        ok: true,
        enquiryId,
        kitId,
        stored: true,
        webhookDelivered,
        receivedAt,
        message: 'Enquiry saved. You can also connect directly via WhatsApp or email.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to save enquiry. Please contact SparkNexz directly via WhatsApp or email.' },
      { status: 500 }
    );
  }
}
