'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Play,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { CORAL_APPS, formatPrice, type CoralApp } from '@/lib/apps-data';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';
import { trackEvent } from '@/lib/analytics';
import { DevicePreview } from '@/components/ui/DevicePreview';
import { AppCard } from '@/components/sections/AppCard';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SplitText } from '@/components/motion/SplitText';

const CAROUSEL_SLIDES = [
  {
    code: '01',
    title: 'Interactive Workspace',
    subtitle: '60fps native/web hybrid engine with instant local recall',
  },
  {
    code: '02',
    title: 'Keyboard Command Palette',
    subtitle: 'Navigate every action and export in under three keystrokes',
  },
  {
    code: '03',
    title: 'Telemetry & Export Vault',
    subtitle: 'Plain SQLite, JSON, and Markdown files—zero lock-in',
  },
];

export function AppDetailClient({ app }: { app: CoralApp }) {
  const { addItem } = useCart();
  const { playTone } = useSound();
  const [slideIndex, setSlideIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [demoNotice, setDemoNotice] = useState(false);

  useEffect(() => {
    trackEvent('view_app', { app: app.slug, price: app.priceCents / 100 });
  }, [app.slug, app.priceCents]);

  const related = CORAL_APPS.filter((item) => item.slug !== app.slug).slice(0, 3);

  const handleBuy = () => {
    playTone(660, 0.08);
    addItem({
      slug: app.slug,
      name: app.name,
      tagline: app.tagline,
      priceCents: app.priceCents,
      accentColor: app.accentColor,
      tier: 'standard',
    });
  };

  return (
    <div className="pb-28">
      {/* Studio Case-Study Hero */}
      <section className="relative overflow-hidden border-b border-border py-10 lg:py-16">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="organic-mesh pointer-events-none absolute inset-0 opacity-55" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 font-mono text-xs uppercase tracking-widest text-muted">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <li>
                  <Link
                    href="/apps"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-surface px-3 py-1 text-fg transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span>Index</span>
                  </Link>
                </li>
                <li aria-hidden="true" className="text-muted/60">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li>
                  <Link
                    href={`/apps?category=${encodeURIComponent(app.category)}`}
                    className="whitespace-nowrap transition-colors hover:text-fg"
                  >
                    {app.category}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-muted/60">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li aria-current="page" className="whitespace-nowrap font-semibold text-primary">
                  {app.name}
                </li>
              </ol>
            </nav>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 text-[11px] sm:text-xs">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: app.accentColor }}
              />
              <span>
                v{app.latestVersion} · VERIFIED RELEASE
              </span>
            </span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-fg">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: app.accentColor }}
                />
                <span>{app.badge || app.category}</span>
              </div>

              <SplitText
                as="h1"
                text={app.name}
                className="mt-5 font-display text-fluid-3xl font-extrabold text-fg"
              />
              <p className="mt-4 text-lg font-medium text-secondary">{app.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{app.longDescription}</p>

              <div className="mt-7 flex flex-wrap items-center gap-5 border-y border-border py-4 font-mono text-xs">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <strong className="text-fg">{app.rating.toFixed(1)}</strong>
                  <span className="text-muted">({app.reviewCount} reviews)</span>
                </div>
                <span className="text-border">|</span>
                <span className="uppercase tracking-wider text-muted">
                  {app.platforms.join(' · ')}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton onClick={handleBuy}>
                  <ShoppingBag className="h-4 w-4" />
                  <span className="text-sm font-bold">
                    Buy · {formatPrice(app.priceCents)}
                    {app.pricingModel === 'SUBSCRIPTION' ? '/year' : ' one-time'}
                  </span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => {
                    playTone(540, 0.07);
                    setDemoNotice(true);
                    trackEvent('demo_click', { app: app.slug });
                  }}
                  className="glass-panel inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-fg transition-colors hover:border-primary/50"
                >
                  <Play className="h-3.5 w-3.5 text-primary" />
                  <span>Interactive Demo</span>
                </button>
              </div>

              {demoNotice && (
                <div className="mt-5 rounded-2xl border border-primary/40 bg-primary/10 p-4 font-mono text-xs text-primary">
                  [ SANDBOX ACTIVE ] Inspect the live interactive telemetry frame alongside.
                </div>
              )}
            </div>

            <div id="interactive-preview" className="min-w-0 lg:col-span-6">
              <DevicePreview app={app} />

              <div className="glass-panel mt-4 flex items-center justify-between rounded-2xl px-5 py-3.5">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                    [{CAROUSEL_SLIDES[slideIndex].code}] {CAROUSEL_SLIDES[slideIndex].title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted">
                    {CAROUSEL_SLIDES[slideIndex].subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous preview slide"
                    onClick={() =>
                      setSlideIndex((i) => (i - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-fg hover:border-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next preview slide"
                    onClick={() => setSlideIndex((i) => (i + 1) % CAROUSEL_SLIDES.length)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-fg hover:border-primary"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Architectural Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-6">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            [ 01 / ARCHITECTURE & CAPABILITIES ]
          </span>
          <h2 className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
            Engineered without dead weight.
          </h2>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2">
          {app.features.map((feat, idx) => (
            <div key={feat.title} className="bg-surface p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-primary">0{idx + 1}</span>
                <CheckCircle2 className="h-4 w-4 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-fg">{feat.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feat.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Changelog & System Specs */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="min-w-0 rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              [ 02 / RELEASE LEDGER ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">Changelog</h2>
            <div className="mt-6 space-y-6">
              {app.changelog.map((rel) => (
                <div key={rel.version} className="border-l border-primary/50 pl-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold text-primary">
                      v{rel.version}
                    </span>
                    <span className="font-mono text-xs text-muted">{rel.date}</span>
                    <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted">
                      {rel.fileSizeMb} MB
                    </span>
                  </div>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-muted">
                    {rel.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              [ 03 / ENVIRONMENT ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">System Specs</h2>
            <dl className="mt-6 divide-y divide-border text-sm">
              {[
                ['Operating System', app.requirements.os],
                ['Memory', app.requirements.memory],
                ['Disk Footprint', app.requirements.storage],
                ['Network', app.requirements.network],
              ].map(([label, val]) => (
                <div key={label} className="py-3.5">
                  <dt className="font-mono text-xs uppercase tracking-widest text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1 font-medium text-fg">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Field Reviews & FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              [ 04 / VERIFIED GROWERS ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">Field Reviews</h2>
            <div className="mt-6 space-y-4">
              {app.reviews.length > 0 ? (
                app.reviews.map((rev) => (
                  <div key={rev.id} className="rounded-3xl border border-border bg-surface p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display font-bold text-fg">{rev.author}</p>
                        <p className="font-mono text-xs text-muted">{rev.role}</p>
                      </div>
                      <span className="font-mono text-xs text-primary">
                        {'★'.repeat(rev.rating)}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted">“{rev.comment}”</p>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-border bg-surface p-6 text-sm text-muted">
                  Rated {app.rating.toFixed(1)}/5 across {app.reviewCount} verified customers.
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              [ 05 / ANSWERS ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">Licensing FAQ</h2>
            <div className="mt-6 space-y-3">
              {app.faqs.map((faq, idx) => (
                <div key={faq.question} className="rounded-2xl border border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-semibold text-fg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-muted transition-transform ${
                        openFaq === idx ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <p className="border-t border-border px-6 py-4 text-sm text-muted">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Applications */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="border-b border-border pb-5">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            [ MORE APPLICATIONS ]
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">Related Applications</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((item, idx) => (
            <AppCard key={item.slug} app={item} index={idx} />
          ))}
        </div>
      </section>

      {/* Sticky Purchase Bar */}
      <div className="fixed bottom-3 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2 sm:bottom-4">
        <div className="glass-panel flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-4 py-2.5 shadow-2xl sm:gap-3 sm:rounded-full sm:px-5 sm:py-3">
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: app.accentColor }}
            />
            <div>
              <p className="font-display text-sm font-bold text-fg">
                {app.name}{' '}
                <span className="font-mono text-xs font-normal text-muted">
                  v{app.latestVersion}
                </span>
              </p>
              <p className="font-mono text-xs text-primary">
                {formatPrice(app.priceCents)} · INSTANT KEY
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="#interactive-preview"
              className="hidden rounded-full border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider text-fg hover:border-primary sm:inline-flex"
            >
              Demo
            </a>
            <Link
              href="/dashboard"
              className="hidden items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-xs uppercase tracking-wider text-fg hover:border-primary sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Portal</span>
            </Link>
            <button
              type="button"
              onClick={handleBuy}
              className="rounded-full bg-primary px-5 py-2 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
