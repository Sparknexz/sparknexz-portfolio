import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { getKitById } from '@/data/projectKits';

export const runtime = 'nodejs';

export async function GET(
  _request: NextRequest,
  context: { params: { id: string } }
) {
  const kitId = context.params?.id?.trim();
  if (!kitId || !/^[A-Za-z0-9_-]+$/.test(kitId)) {
    return NextResponse.json({ error: 'Invalid project kit identifier.' }, { status: 400 });
  }

  const kit = getKitById(kitId);
  if (!kit || !kit.download.enabled || kit.priceType !== 'free') {
    return NextResponse.json({ error: 'Free project kit not found.' }, { status: 404 });
  }

  // Prefer external object storage URL when configured (e.g., S3, Cloudflare R2, or release bucket)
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

  // Fallback to verified local archive stored outside /public
  const safeFilename = path.basename(kit.download.archiveFilename);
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
