import { NextRequest, NextResponse } from 'next/server';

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

    return NextResponse.json(
      {
        ok: true,
        kitId,
        receivedAt: new Date().toISOString(),
        message: 'Enquiry validated. You can also connect directly via WhatsApp or email.',
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
