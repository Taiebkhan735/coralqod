'use client';

import Link from 'next/link';
import { ArrowUpRight, Plus, Star } from 'lucide-react';
import { TiltSpotlightCard } from '@/components/motion/TiltSpotlightCard';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';
import { formatPrice, type CoralApp } from '@/lib/apps-data';

export function AppCard({
  app,
  index,
  featuredLayout = false,
}: {
  app: CoralApp;
  index?: number;
  featuredLayout?: boolean;
}) {
  const { addItem } = useCart();
  const { playTone } = useSound();
  const code = index !== undefined ? String(index + 1).padStart(2, '0') : app.latestVersion;

  return (
    <TiltSpotlightCard
      accentColor={app.accentColor}
      cursorMode="view"
      cursorLabel="CASE"
      className={`flex h-full flex-col justify-between ${featuredLayout ? 'p-8 sm:p-10' : 'p-6 sm:p-7'}`}
    >
      <div onMouseEnter={() => playTone(510, 0.05)}>
        <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-semibold" style={{ color: app.accentColor }}>
              [{code}]
            </span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              {app.category}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-xs text-muted">
            <Star className="h-3.5 w-3.5 fill-primary text-primary" />
            <span className="text-fg">{app.rating.toFixed(1)}</span>
          </div>
        </div>

        <Link href={`/apps/${app.slug}`} className="mt-6 block group/link">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className={`font-display font-extrabold tracking-tight text-fg transition-colors group-hover/link:text-primary ${
                featuredLayout ? 'text-3xl sm:text-4xl' : 'text-2xl'
              }`}
            >
              {app.name}
            </h3>
            {app.badge && (
              <span className="rounded-full border border-border bg-surface-2 px-3 py-0.5 font-mono text-[10px] uppercase tracking-widest text-muted">
                {app.badge}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm font-medium text-secondary">{app.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{app.description}</p>
        </Link>
      </div>

      <div className="mt-8 border-t border-border pt-5">
        <div className="mb-4 flex flex-wrap gap-1.5">
          {app.platforms.map((platform) => (
            <span
              key={platform}
              className="rounded-full border border-border bg-bg/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted"
            >
              {platform}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="font-display text-2xl font-bold text-fg">
              {formatPrice(app.priceCents)}
            </span>
            <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-muted">
              {app.pricingModel === 'SUBSCRIPTION' ? '/ yr or mo' : 'one-time'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playTone(660, 0.08);
                addItem({
                  slug: app.slug,
                  name: app.name,
                  tagline: app.tagline,
                  priceCents: app.priceCents,
                  accentColor: app.accentColor,
                  tier: 'standard',
                });
              }}
              aria-label={`Add ${app.name} to basket`}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary-fg transition-transform hover:scale-105"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Harvest</span>
            </button>

            <Link
              href={`/apps/${app.slug}`}
              aria-label={`Inspect ${app.name}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-2 text-fg transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </TiltSpotlightCard>
  );
}
