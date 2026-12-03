import type { Metadata } from 'next';
import type { CoralApp } from './apps-data';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://coralqod.com';

export function buildPageMetadata({
  title,
  description,
  path = '/',
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'CoralQod',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CoralQod',
    url: SITE_URL,
    description:
      'CoralQod is an organic-tech application farm cultivating fast, local-first software applications sold directly through the web.',
  };
}

export function softwareAppJsonLd(app: CoralApp) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.description,
    applicationCategory: app.category,
    operatingSystem: app.platforms.join(', '),
    softwareVersion: app.latestVersion,
    offers: {
      '@type': 'Offer',
      price: (app.priceCents / 100).toFixed(2),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: app.rating,
      reviewCount: Math.max(app.reviewCount, 1),
    },
  };
}
