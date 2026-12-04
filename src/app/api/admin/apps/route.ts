import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (process.env.DATABASE_URL && role !== 'ADMIN') {
    return NextResponse.json({ error: 'Admin access required.' }, { status: 403 });
  }

  const body = (await req.json()) as { name?: string; tagline?: string; priceCents?: number };
  if (!body.name) {
    return NextResponse.json({ error: 'App name is required.' }, { status: 400 });
  }

  const slug = body.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const newApp = {
    id: `app_${slug}`,
    slug,
    name: body.name,
    tagline: body.tagline || 'Built by CoralQod Software Solutions.',
    description: body.tagline || 'Built by CoralQod Software Solutions.',
    longDescription: body.tagline || 'Built by CoralQod Software Solutions.',
    category: 'Productivity' as const,
    platforms: ['macOS', 'Web'] as const,
    priceCents: body.priceCents || 3900,
    pricingModel: 'ONE_TIME' as const,
    featured: false,
    popularityScore: 80,
    rating: 5.0,
    reviewCount: 0,
    accentColor: '#F0674A',
    secondaryColor: '#38BDF8',
    latestVersion: '1.0.0',
    demoUrl: `/apps/${slug}`,
    growthStage: 'Seeded' as const,
    features: [],
    requirements: { os: 'macOS / Web', memory: '4 GB', storage: '50 MB', network: 'Optional' },
    changelog: [],
    reviews: [],
    faqs: [],
    previewMetrics: [],
  };

  if (process.env.DATABASE_URL) {
    await prisma.appProduct.create({
      data: {
        slug: newApp.slug,
        name: newApp.name,
        tagline: newApp.tagline,
        description: newApp.description,
        longDescription: newApp.longDescription,
        category: newApp.category,
        platforms: [...newApp.platforms],
        priceCents: newApp.priceCents,
        features: [],
        requirements: newApp.requirements,
        faqs: [],
      },
    });
  }

  return NextResponse.json({ ok: true, app: newApp });
}
