import { NextResponse } from 'next/server';
import { getAppBySlug } from '@/lib/apps-data';
import { verifyDownloadToken } from '@/lib/license';

export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  const key = searchParams.get('key');

  const app = getAppBySlug(params.slug);
  if (!app) {
    return NextResponse.json({ error: 'Application not found.' }, { status: 404 });
  }

  if (token) {
    const verified = verifyDownloadToken(token);
    if (!verified.valid || verified.appSlug !== params.slug) {
      return NextResponse.json({ error: 'Invalid or expired download link.' }, { status: 403 });
    }
  } else if (!key || !key.startsWith('CQOD-')) {
    return NextResponse.json({ error: 'Valid license key or signed token required.' }, { status: 401 });
  }

  const manifest = {
    brand: 'Coralqod Application Farm',
    application: app.name,
    version: app.latestVersion,
    platforms: app.platforms,
    licenseKey: key || 'VERIFIED-TOKEN',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    notes: 'In production, redirect this endpoint to a presigned S3 / R2 / Vercel Blob binary URL.',
  };

  return new NextResponse(JSON.stringify(manifest, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Content-Disposition': `attachment; filename="${app.slug}-v${app.latestVersion}-release-manifest.json"`,
    },
  });
}
