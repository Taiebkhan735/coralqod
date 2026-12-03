import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CORAL_APPS, getAppBySlug } from '@/lib/apps-data';
import { buildPageMetadata, softwareAppJsonLd } from '@/lib/seo';
import { AppDetailClient } from '@/components/sections/AppDetailClient';

export function generateStaticParams() {
  return CORAL_APPS.map((app) => ({ slug: app.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const app = getAppBySlug(params.slug);
  if (!app) {
    return buildPageMetadata({ title: 'App Not Found — CoralQod', description: 'Application not found.' });
  }
  return buildPageMetadata({
    title: `${app.name} — ${app.tagline} | CoralQod`,
    description: app.description,
    path: `/apps/${app.slug}`,
  });
}

export default function AppDetailPage({ params }: { params: { slug: string } }) {
  const app = getAppBySlug(params.slug);
  if (!app) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppJsonLd(app)) }}
      />
      <AppDetailClient app={app} />
    </>
  );
}
