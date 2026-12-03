'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, SlidersHorizontal, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { CORAL_APPS, type AppCategory, type Platform } from '@/lib/apps-data';
import { AppCard } from '@/components/sections/AppCard';
import { SplitText } from '@/components/motion/SplitText';

const CATEGORIES: ('All' | AppCategory)[] = [
  'All',
  'Productivity',
  'Automation',
  'Analytics',
  'Design',
  'Developer Tools',
];

const PLATFORMS: ('All' | Platform)[] = ['All', 'macOS', 'Windows', 'Linux', 'Web'];

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | AppCategory>('All');
  const [platform, setPlatform] = useState<'All' | Platform>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category') as AppCategory | null;
    if (cat && CATEGORIES.includes(cat)) {
      setCategory(cat);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CORAL_APPS.filter((app) => {
      const matchesQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.tagline.toLowerCase().includes(q) ||
        app.description.toLowerCase().includes(q);
      const matchesCat = category === 'All' || app.category === category;
      const matchesPlatform = platform === 'All' || app.platforms.includes(platform);
      const matchesPrice = app.priceCents / 100 <= maxPrice;
      return matchesQuery && matchesCat && matchesPlatform && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceCents - b.priceCents;
      if (sortBy === 'price-desc') return b.priceCents - a.priceCents;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.popularityScore - a.popularityScore;
    });
  }, [query, category, platform, maxPrice, sortBy]);

  return (
    <div className="relative">
      {/* Studio Editorial Header */}
      <section className="relative overflow-hidden border-b border-border py-20 lg:py-24">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="organic-mesh pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-muted">
            <span className="text-primary">[ 01 / CULTIVAR CATALOG ]</span>
            <span>SHOWING {String(filtered.length).padStart(2, '0')} OF {String(CORAL_APPS.length).padStart(2, '0')} RELEASES</span>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SplitText
                as="h1"
                text="Harvested software, built to own."
                className="font-display text-fluid-3xl font-extrabold text-fg"
              />
            </div>
            <p className="text-sm leading-relaxed text-muted lg:col-span-4">
              Every application in the Coralqod index ships directly through this storefront with
              instant cryptographic license keys and signed cross-platform builds.
            </p>
          </div>
        </div>
      </section>

      {/* Architectural Filter Bar */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-5 sm:p-6">
          <div className="grid gap-4 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cultivars (Seedline, webhooks, analytics)..."
                aria-label="Search applications"
                className="w-full rounded-full border border-border bg-bg/90 py-2.5 pl-11 pr-4 font-mono text-xs text-fg placeholder:text-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 md:col-span-3">
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-primary" />
              <label htmlFor="platform-select" className="sr-only">
                Platform
              </label>
              <select
                id="platform-select"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as 'All' | Platform)}
                className="w-full rounded-full border border-border bg-bg/90 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-fg focus:border-primary focus:outline-none"
              >
                {PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    OS: {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-3 md:col-span-2">
              <label htmlFor="price-range" className="whitespace-nowrap font-mono text-[11px] uppercase text-muted">
                ≤ ${maxPrice}
              </label>
              <input
                id="price-range"
                type="range"
                min={20}
                max={100}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--primary)]"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="sort-select" className="sr-only">
                Sort apps
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'popular' | 'price-asc' | 'price-desc' | 'rating')
                }
                className="w-full rounded-full border border-border bg-bg/90 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-fg focus:border-primary focus:outline-none"
              >
                <option value="popular">Popular</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price ↑</option>
                <option value="price-desc">Price ↓</option>
              </select>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-widest text-muted">
              Filter:
            </span>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  category === cat
                    ? 'bg-primary font-bold text-primary-fg'
                    : 'border border-border bg-bg/60 text-muted hover:border-primary/40 hover:text-fg'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Animated Card Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((app, index) => (
              <motion.div
                key={app.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <AppCard app={app} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-3xl border border-border bg-surface p-14 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              [ 0 MATCHES FOUND ]
            </p>
            <p className="mt-3 font-display text-2xl font-bold text-fg">
              No cultivars match your active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setPlatform('All');
                setMaxPrice(100);
              }}
              className="mt-6 rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
            >
              Reset Index
            </button>
          </div>
        )}

        {/* Bundle Callout */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondary">
              [ ALL-ACCESS ECOSYSTEM ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg sm:text-3xl">
              Unlock every Coralqod release with Greenhouse Pass.
            </h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/10 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary hover:text-primary-fg"
          >
            <span>Compare Plans</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
