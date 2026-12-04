import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  CORAL_APPS,
  FARM_STATS,
  PRICING_TIERS,
  TESTIMONIALS,
} from '@/lib/apps-data';
import { HeroSeedScene } from '@/components/motion/HeroSeedScene';
import { SplitText } from '@/components/motion/SplitText';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { AppCard } from '@/components/sections/AppCard';
import { FarmScrollStory } from '@/components/sections/FarmScrollStory';
import { NewsletterBox } from '@/components/sections/NewsletterBox';
import { DevicePreview } from '@/components/ui/DevicePreview';

function AuthorAvatar({ initials }: { initials: string }) {
  if (initials === 'DM') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-full border border-border bg-surface-2" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#232946" />
        <path d="M9 39c1-7 5.5-10 11-10s10 3 11 10" fill="#F0674A" />
        <path d="M12.5 16c0-4.5 3.3-7.5 7.5-7.5s7.5 3 7.5 7.5" fill="#121629" />
        <circle cx="20" cy="18" r="6" fill="#E6B89C" />
        <path d="M14.5 15.5c1.5-2.5 4.2-3.2 6.8-2.8 1.8.3 3.2 1.2 4.2 2.8-1.3-.9-3-1.4-5.5-1.4-2.4 0-4 .5-5.5 1.4z" fill="#121629" />
        <circle cx="17.8" cy="18.2" r="0.8" fill="#121629" />
        <circle cx="22.2" cy="18.2" r="0.8" fill="#121629" />
      </svg>
    );
  }
  if (initials === 'SC') {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-full border border-border bg-surface-2" aria-hidden="true">
        <circle cx="20" cy="20" r="20" fill="#1F2833" />
        <path d="M9 39c1-7 5.5-10 11-10s10 3 11 10" fill="#38BDF8" />
        <path d="M12 19c0-5.5 3.6-9.5 8-9.5s8 4 8 9.5v4H12v-4z" fill="#18121E" />
        <circle cx="20" cy="18" r="5.8" fill="#D9A07E" />
        <path d="M14 16.5c2-2.8 4.8-3.8 8.2-3.2 1.8.3 3 1.4 3.8 3.2-1.2-1-3-1.5-6-1.5-2.6 0-4.4.5-6 1.5z" fill="#18121E" />
        <circle cx="18" cy="18.2" r="0.75" fill="#18121E" />
        <circle cx="22" cy="18.2" r="0.75" fill="#18121E" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-full border border-border bg-surface-2" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#2A2438" />
      <path d="M9 39c1-7 5.5-10 11-10s10 3 11 10" fill="#A78BFA" />
      <path d="M13 15.5c0-4 3.2-7 7-7s7 3 7 7" fill="#3B2F2F" />
      <circle cx="20" cy="18" r="6" fill="#F1C9B0" />
      <path d="M14.2 15c1.8-2.2 4-2.8 6.8-2.5 2 .2 3.5 1 4.5 2.5-1.5-.8-3.2-1.2-5.5-1.2-2.4 0-4.2.4-5.8 1.2z" fill="#3B2F2F" />
      <circle cx="17.8" cy="18.2" r="0.8" fill="#1F2340" />
      <circle cx="22.2" cy="18.2" r="0.8" fill="#1F2340" />
    </svg>
  );
}

function CompanyLogo({ company }: { company: string }) {
  if (company === 'Northstar Labs') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="none" aria-hidden="true">
        <path
          d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (company === 'Studio Kin') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="none" aria-hidden="true">
        <circle cx="9" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="15" cy="12" r="5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-primary" fill="none" aria-hidden="true">
      <path
        d="M3 12H6L9 6L13 18L16 10L18 12H21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HomePage() {
  const featured = CORAL_APPS.filter((a) => a.featured);
  const flagship = featured.find((a) => a.slug === 'labherkhata') ?? featured[0];

  return (
    <div className="relative">
      {/* 1. Focused Hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden border-b border-border sm:min-h-[84vh]">
        <HeroSeedScene />

        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="pointer-events-auto max-w-2xl">
            <SplitText
              as="h1"
              text="Software built to feel fast and stay yours."
              className="font-display text-fluid-hero font-extrabold tracking-tight text-fg"
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              CoralQod builds focused, local-first desktop and developer tools—sold directly with
              instant license keys, verified installers, and zero subscription bloat.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4">
              <Link
                href="/apps"
                className="inline-flex items-center gap-2.5 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-fg shadow-[0_0_36px_rgba(240,103,74,0.3)] transition-transform hover:scale-[1.02]"
              >
                <span>Browse Apps</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <p className="inline-flex items-center gap-2 text-xs text-muted">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Direct download · Instant license key · 14-day money-back guarantee</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Applications & Interactive Product Preview */}
      <section
        id="featured-apps"
        className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        aria-labelledby="featured-heading"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              [ 01 / Featured Software ]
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
            <span>View All {CORAL_APPS.length} Apps</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <AppCard app={featured[0]} index={0} featuredLayout />
          </div>
          <div className="grid min-w-0 gap-5 sm:gap-6 lg:col-span-5">
            <AppCard app={featured[1]} index={1} />
            <AppCard app={featured[2]} index={2} />
          </div>
        </div>

        {featured.length > 3 && (
          <div className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-1">
            {featured.slice(3).map((extraApp, idx) => (
              <AppCard key={extraApp.slug} app={extraApp} index={idx + 3} featuredLayout />
            ))}
          </div>
        )}

        {flagship && (
          <div className="mt-14">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-widest text-muted">
              <span>[ INTERACTIVE WORKSPACE WALKTHROUGH · SIMULATED DEMO ]</span>
              <Link href={`/apps/${flagship.slug}`} className="text-primary hover:underline">
                Open {flagship.name} Details &rarr;
              </Link>
            </div>
            <DevicePreview app={flagship} apps={featured} />
          </div>
        )}
      </section>

      {/* 3. How CoralQod Builds Software */}
      <div className="border-y border-border bg-surface/35">
        <FarmScrollStory />
      </div>

      {/* 4. Engineering Benchmarks */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-label="Product Benchmarks">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {FARM_STATS.map((stat, i) => (
            <div key={stat.label} className="flex flex-col justify-between bg-surface p-6 xl:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  [ BENCHMARK 0{i + 1} ]
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden="true" />
              </div>
              <p className="mt-5">
                <span className="inline-block whitespace-nowrap font-display text-3xl font-extrabold leading-tight tracking-tight gradient-text sm:text-4xl lg:text-[2rem] xl:text-[2.5rem]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </span>
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Customer Feedback with Company Marks */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="testimonials-heading">
        <div className="mb-8 flex items-end justify-between border-b border-border pb-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              [ 02 / Customer Stories ]
            </span>
            <h2 id="testimonials-heading" className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Built for teams who value speed.
            </h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="flex flex-col justify-between rounded-3xl border border-border bg-surface p-5 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-muted">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-surface-2">
                      <CompanyLogo company={t.company} />
                    </span>
                    <span>{t.company}</span>
                  </div>
                  <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                    {t.appUsed}
                  </span>
                </div>
                <p className="mt-5 text-base leading-relaxed text-fg/90">“{t.quote}”</p>
              </div>
              <footer className="mt-8 flex items-center gap-3 border-t border-border pt-4">
                <AuthorAvatar initials={t.initials} />
                <div>
                  <p className="font-display text-base font-bold text-fg">{t.author}</p>
                  <p className="font-mono text-xs text-muted">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 6. Transparent Licensing */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" aria-labelledby="pricing-teaser">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              [ 03 / Pricing ]
            </span>
            <h2 id="pricing-teaser" className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Buy one app or unlock the whole suite.
            </h2>
          </div>
          <Link href="/pricing" className="font-mono text-xs uppercase tracking-widest text-primary hover:underline">
            Compare All Plans &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 ${
                tier.highlighted
                  ? 'border-primary/60 bg-surface shadow-[0_0_45px_rgba(240,103,74,0.12)]'
                  : 'border-border bg-surface/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold text-fg">{tier.name}</h3>
                  {tier.badge && (
                    <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      {tier.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted">{tier.description}</p>
                <p className="mt-6 font-display text-4xl font-extrabold text-fg">
                  {tier.pricePrefix}${tier.yearlyPrice}
                  <span className="ml-2 font-mono text-xs font-normal text-muted">
                    {tier.billingLabel}
                  </span>
                </p>
              </div>
              <Link
                href={tier.href}
                className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition-colors ${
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

      {/* 7. Newsletter */}
      <NewsletterBox />
    </div>
  );
}
