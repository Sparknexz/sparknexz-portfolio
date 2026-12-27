import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { getKitById } from '@/data/projectKits';

export const runtime = 'nodejs';

// Vercel Serverless Functions cap HTTP response payloads at 4.5 MB.
// Archives above 4 MB are served via external object storage (KIT_07_DOWNLOAD_URL)
// or redirected to the Vercel Edge static CDN asset in /public/downloads/.
const SERVERLESS_STREAM_LIMIT_BYTES = 4 * 1024 * 1024;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const kitId = id?.trim();
  if (!kitId || !/^[A-Za-z0-9_-]+$/.test(kitId)) {
    return NextResponse.json({ error: 'Invalid project kit identifier.' }, { status: 400 });
  }

  const kit = getKitById(kitId);
  if (!kit || !kit.download.enabled || kit.priceType !== 'free') {
    return NextResponse.json({ error: 'Free project kit not found.' }, { status: 404 });
  }

  // 1. Prefer configured external object storage URL (S3, Cloudflare R2, release bucket)
  const externalUrl = process.env[kit.download.envUrlKey]?.trim();
  if (externalUrl) {
    try {
      const parsed = new URL(externalUrl);
      if (parsed.protocol === 'https:') {
        const redirectRes = NextResponse.redirect(parsed.toString(), { status: 302 });
        redirectRes.headers.set('Cache-Control', 'private, no-store');
        redirectRes.headers.set('X-Content-Type-Options', 'nosniff');
        return redirectRes;
      }
    } catch {
      return NextResponse.json(
        { error: 'Configured external storage URL is invalid.' },
        { status: 500 }
      );
    }
  }

  // 2. For archives > 4 MB (e.g. 12.3 MB KIT-07) or on Vercel, redirect to static Edge CDN
  const safeFilename = path.basename(kit.download.archiveFilename);
  const publicArchivePath = path.join(process.cwd(), 'public', 'downloads', safeFilename);
  try {
    const stat = await fs.stat(publicArchivePath);
    if (stat.size > SERVERLESS_STREAM_LIMIT_BYTES || process.env.VERCEL === '1') {
      const cdnUrl = new URL(`/downloads/${encodeURIComponent(safeFilename)}`, request.url);
      const cdnRes = NextResponse.redirect(cdnUrl, { status: 302 });
      cdnRes.headers.set('Cache-Control', 'private, no-store');
      cdnRes.headers.set('X-Content-Type-Options', 'nosniff');
      return cdnRes;
    }
  } catch {
    // Fall through to local storage check if not in public/downloads
  }

  // 3. Fallback for small local archives stored outside /public
  const archivePath = path.join(process.cwd(), 'storage', 'kits', safeFilename);
  try {
    const fileBuffer = await fs.readFile(archivePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${safeFilename}"`,
        'Content-Length': String(fileBuffer.byteLength),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'private, no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Project kit archive is temporarily unavailable.' },
      { status: 503 }
    );
  }
}
