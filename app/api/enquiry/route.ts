import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const kitId = typeof body?.kitId === 'string' ? body.kitId.trim() : 'KIT-07';
    const consent = body?.consent === true;

    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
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

    // 2. Optionally deliver to external webhook (e.g. Formspree, CRM, Slack/Discord, email relay)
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
