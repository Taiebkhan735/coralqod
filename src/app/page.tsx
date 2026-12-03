import Link from 'next/link';
import { ArrowDownRight, ArrowRight, ShieldCheck, Terminal } from 'lucide-react';
import {
  CORAL_APPS,
  FARM_STATS,
  PRICING_TIERS,
  TESTIMONIALS,
} from '@/lib/apps-data';
import { HeroSeedScene } from '@/components/motion/HeroSeedScene';
import { SplitText } from '@/components/motion/SplitText';
import { LogoMarquee } from '@/components/motion/LogoMarquee';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { AppCard } from '@/components/sections/AppCard';
import { FarmScrollStory } from '@/components/sections/FarmScrollStory';
import { NewsletterBox } from '@/components/sections/NewsletterBox';
import { DevicePreview } from '@/components/ui/DevicePreview';

export default function HomePage() {
  const featured = CORAL_APPS.filter((a) => a.featured);
  const flagship = featured[0];

  return (
    <div className="relative">
      {/* 1. Monumental Studio Hero (Unseen + BDSN + Uncommon DNA) */}
      <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden border-b border-border">
        <HeroSeedScene />

        {/* Top Editorial Metadata Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-4 pt-8 font-mono text-[11px] uppercase tracking-widest text-muted sm:px-6 lg:px-8">
          <span>[ EST. 2026 · DIGITAL APPLICATION FARM ]</span>
          <span className="hidden sm:inline">DIRECT WEB STOREFRONT · 0% MIDDLEMEN</span>
        </div>

        {/* Main Hero Typography */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="pointer-events-auto max-w-4xl lg:max-w-[560px] xl:max-w-[680px] 2xl:max-w-3xl">
            <SplitText
              as="h1"
              text="Software cultivated to feel alive & ship fast."
              className="font-display text-fluid-hero font-extrabold tracking-tight text-fg"
            />

            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Coralqod is an independent application farm. We plant focused ideas, nurture them
              with creators, and sell the finished software directly through this website—with
              instant license keys and signed builds.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/apps"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg shadow-[0_0_36px_rgba(16,245,160,0.3)] transition-transform hover:scale-[1.02]"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/pricing"
                className="glass-panel inline-flex items-center gap-2 rounded-full px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-fg transition-colors hover:border-primary/60"
              >
                <span>Greenhouse Pass</span>
              </Link>
            </div>

            {/* Interactive Product Strip for mobile / tablet (< lg) */}
            <div className="mt-8 flex flex-wrap gap-2.5 lg:hidden">
              {featured.map((app) => (
                <Link
                  key={app.slug}
                  href={`/apps/${app.slug}`}
                  className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] text-fg transition-colors hover:border-primary/60"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: app.accentColor }}
                  />
                  <span className="font-semibold">{app.name}</span>
                  <span className="text-muted">v{app.latestVersion}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-border px-4 py-5 font-mono text-[11px] uppercase tracking-wider text-muted sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              SHA-256 Verified Releases
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-secondary" />
              ~2s Key Fulfillment
            </span>
          </div>
          <a
            href="#selected-harvest"
            className="inline-flex items-center gap-1.5 text-fg transition-colors hover:text-primary"
          >
            <span>Scroll to Harvest</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      {/* 2. Kinetic Studio Manifesto Marquee */}
      <LogoMarquee />

      {/* 3. Asymmetrical Editorial Case-Study Showcase */}
      <section
        id="selected-harvest"
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8"
        aria-labelledby="featured-heading"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              [ 01 / Selected Harvest ]
            </span>
            <h2
              id="featured-heading"
              className="mt-3 font-display text-fluid-3xl font-extrabold text-fg"
            >
              Flagship applications.
            </h2>
          </div>
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-fg transition-colors hover:text-primary"
          >
            <span>All {CORAL_APPS.length} Cultivars</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AppCard app={featured[0]} index={0} featuredLayout />
          </div>
          <div className="grid gap-6 lg:col-span-5">
            <AppCard app={featured[1]} index={1} />
            <AppCard app={featured[2]} index={2} />
          </div>
        </div>

        {flagship && (
          <div className="mt-14">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
              <span>[ LIVE SPECIMEN PREVIEW · {flagship.name.toUpperCase()} ]</span>
              <Link href={`/apps/${flagship.slug}`} className="text-primary hover:underline">
                Open Case Study &rarr;
              </Link>
            </div>
            <DevicePreview app={flagship} />
          </div>
        )}
      </section>

      {/* 4. Scroll-Driven Farm Story (Plant -> Grow -> Harvest -> Ship) */}
      <div className="border-y border-border bg-surface/35">
        <FarmScrollStory />
      </div>

      {/* 5. Architectural Metrics Grid */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-label="Farm Metrics">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {FARM_STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col justify-between bg-surface p-6 xl:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  [ METRIC 0{i + 1} ]
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden="true" />
              </div>
              <p className="mt-5">
                <span className="inline-block whitespace-nowrap font-display text-3xl font-extrabold leading-tight tracking-tight gradient-text sm:text-4xl lg:text-[2rem] xl:text-[2.5rem]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </span>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Editorial Voices */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="testimonials-heading">
        <div className="mb-8 flex items-end justify-between border-b border-border pb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              [ 02 / Field Reports ]
            </span>
            <h2 id="testimonials-heading" className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Built for people who care about feel.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => (
            <blockquote
              key={t.author}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-7"
            >
              <div>
                <span className="font-mono text-[10px] text-primary">0{idx + 1}</span>
                <p className="mt-4 text-sm leading-relaxed text-fg/90">“{t.quote}”</p>
              </div>
              <footer className="mt-8 border-t border-border pt-4">
                <p className="font-display text-sm font-bold text-fg">{t.author}</p>
                <p className="font-mono text-[11px] text-muted">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 7. Licensing Teaser */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="pricing-teaser">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              [ 03 / Licensing ]
            </span>
            <h2 id="pricing-teaser" className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Own single tools or unlock the entire reef.
            </h2>
          </div>
          <Link href="/pricing" className="font-mono text-xs uppercase tracking-widest text-primary hover:underline">
            Compare Plans &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-8 ${
                tier.highlighted
                  ? 'border-primary/60 bg-surface shadow-[0_0_45px_rgba(16,245,160,0.09)]'
                  : 'border-border bg-surface/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-fg">{tier.name}</h3>
                  {tier.badge && (
                    <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted">{tier.description}</p>
                <p className="mt-6 font-display text-4xl font-extrabold text-fg">
                  ${tier.yearlyPrice}
                  <span className="ml-2 font-mono text-[11px] font-normal text-muted">
                    {tier.billingLabel}
                  </span>
                </p>
              </div>
              <Link
                href={tier.href}
                className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest transition-colors ${
                  tier.highlighted
                    ? 'bg-primary text-primary-fg'
                    : 'border border-border bg-surface-2 text-fg hover:border-primary/50'
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Newsletter */}
      <NewsletterBox />
    </div>
  );
}
