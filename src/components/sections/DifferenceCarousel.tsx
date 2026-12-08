'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Plus, ArrowUpRight } from 'lucide-react';
import { CORAL_APPS, formatPrice } from '@/lib/apps-data';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';

export function DifferenceCarousel() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { addItem } = useCart();
  const { playTone } = useSound();

  const ordered = [
    ...CORAL_APPS.filter((a) => a.featured),
    ...CORAL_APPS.filter((a) => !a.featured),
  ];
  const total = ordered.length;

  const prev = () => setActiveIdx((i) => Math.max(0, i - 1));
  const next = () => setActiveIdx((i) => Math.min(total - 1, i + 1));

  return (
    <section
      id="featured-apps"
      aria-labelledby="difference-heading"
      className="overflow-hidden py-20 text-[#1F2340] sm:py-28"
      style={{
        background: 'linear-gradient(180deg, #F7F5F2 0%, #F4E6E0 100%)',
      }}
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-8">
        {/* Top Row: Pill + Editorial Heading */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="traced-pill-dark">The Catalog</span>
          </div>
          <div className="lg:col-span-7">
            <h2
              id="difference-heading"
              className="font-editorial text-3xl font-normal leading-[1.1] tracking-tight text-[#1F2340] sm:text-5xl"
            >
              Most software rents your workflow. CoralQod gives you ownership.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#555a75] sm:text-base">
              Six focused desktop and web releases engineered for sub-50ms responsiveness, offline
              cryptographic keys, and clean cross-platform binaries.
            </p>
            <div className="mt-5">
              <Link
                href="/apps"
                className="border-b border-dotted border-[#1F2340]/50 pb-1 text-sm font-medium text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
              >
                Explore all {CORAL_APPS.length} releases
              </Link>
            </div>
          </div>
        </div>

        {/* Blurred-Side-Slide Interactive Carousel */}
        <div className="mt-14">
          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6"
              style={{
                transform: `translateX(calc(-${activeIdx} * (min(88vw, 430px) + 1.5rem)))`,
              }}
            >
              {ordered.map((app, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={app.slug}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-[88vw] max-w-[430px] shrink-0 cursor-pointer space-y-3 transition-[filter,opacity,transform] duration-500 ${
                      isActive
                        ? 'opacity-100 blur-0'
                        : 'opacity-80 lg:scale-[0.985] lg:opacity-70 lg:blur-[3.5px]'
                    }`}
                  >
                    {/* Top Visual + Headline Card */}
                    <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_28px_rgba(31,35,64,0.06)] sm:p-6">
                      <div className="relative flex h-56 flex-col justify-between overflow-hidden rounded-[14px] bg-[#1C1F36] p-5 text-white">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-45"
                          style={{
                            background: `radial-gradient(circle, ${app.accentColor}, transparent 70%)`,
                          }}
                        />
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: app.accentColor }}
                            />
                            {app.category}
                          </span>
                          <span className="font-mono text-xs text-white/80">
                            v{app.latestVersion}
                          </span>
                        </div>

                        <div className="relative z-10 space-y-2.5">
                          <div className="grid grid-cols-3 gap-2">
                            {app.previewMetrics.slice(0, 3).map((m) => (
                              <div
                                key={m.label}
                                className="rounded-xl border border-white/10 bg-white/5 p-2.5"
                              >
                                <p className="truncate font-mono text-[10px] uppercase tracking-wider text-white/70">
                                  {m.label}
                                </p>
                                <p className="mt-1 truncate font-display text-sm font-bold text-white">
                                  {m.value}
                                </p>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-xs text-white/75">
                            <span>{app.platforms.join(' · ')}</span>
                            <span className="font-mono">{app.rating.toFixed(1)} ★</span>
                          </div>
                        </div>
                      </div>

                      <Link href={`/apps/${app.slug}`} prefetch={false} className="mt-5 block">
                        <h3 className="font-editorial text-2xl font-normal leading-[1.15] text-[#1F2340] hover:text-[#b4341a] sm:text-[1.75rem]">
                          {app.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-snug text-[#555a75]">
                          {app.tagline}
                        </p>
                      </Link>
                    </div>

                    {/* Bottom Info & Actions Stacked Card */}
                    <div className="rounded-[20px] bg-white p-5 shadow-[0_8px_28px_rgba(31,35,64,0.05)] sm:p-6">
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#555a75]">
                        Why builders pick it
                      </p>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#555a75]">
                        {app.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between border-t border-[#1F2340]/10 pt-4">
                        <div>
                          <span className="font-display text-xl font-bold text-[#1F2340]">
                            {formatPrice(app.priceCents)}
                          </span>
                          <span className="ml-1.5 font-mono text-xs text-[#555a75]">
                            {app.pricingModel === 'SUBSCRIPTION' ? '/ yr' : 'one-time'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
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
                            aria-label={`Buy ${app.name}`}
                            className="inline-flex items-center gap-1 rounded-full bg-[#b4341a] px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Buy</span>
                          </button>
                          <Link
                            href={`/apps/${app.slug}`}
                            prefetch={false}
                            aria-label={`Inspect ${app.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1F2340]/15 text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              disabled={activeIdx === 0}
              aria-label="Previous release"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F2340] shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={activeIdx === total - 1}
              aria-label="Next release"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1F2340] shadow-sm transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-2 font-mono text-xs uppercase tracking-widest text-[#555a75]">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
