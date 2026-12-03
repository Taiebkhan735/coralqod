import Link from 'next/link';
import { ArrowRight, Sprout, ShieldCheck, Cpu, HeartHandshake } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SplitText } from '@/components/motion/SplitText';

export const metadata = buildPageMetadata({
  title: 'Studio & Philosophy — Coralqod Application Farm',
  description:
    'Learn how Coralqod cultivates fast, local-first software applications and sells them directly through our web storefront.',
  path: '/about',
});

const PRINCIPLES = [
  {
    code: '01',
    icon: Sprout,
    title: 'Small Seeds, Deep Roots',
    body: 'Instead of sprawling suites, we grow sharp, single-purpose applications that feel effortless from minute one.',
  },
  {
    code: '02',
    icon: Cpu,
    title: '60fps & Local-First Bias',
    body: 'Your workstation already has fast silicon. Our tools keep data close to disk and never burn battery on idle tabs.',
  },
  {
    code: '03',
    icon: ShieldCheck,
    title: 'Direct Web Storefront',
    body: 'No app-store middlemen. When you buy on coralqod.com, 100% of your purchase funds future cultivation.',
  },
  {
    code: '04',
    icon: HeartHandshake,
    title: 'Transparent Licensing',
    body: 'Cryptographic keys you can verify offline, clean invoices, and a 14-day harvest guarantee on every order.',
  },
];

export default function AboutPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-20 lg:py-24">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="organic-mesh pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
            [ 03 / STUDIO MANIFESTO ]
          </span>
          <SplitText
            as="h1"
            text="A digital greenhouse for independent software craft."
            className="mt-4 max-w-4xl font-display text-fluid-3xl font-extrabold text-fg"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
            Coralqod began with a simple observation: great tools keep getting acquired, bloated,
            and locked behind mandatory monthly bundles. We built an independent application farm
            that cultivates focused software and delivers it directly to builders.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2">
          {PRINCIPLES.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="bg-surface p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">[{p.code}]</span>
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-fg">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondary">
              [ NEXT STEP ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
              Inspect the latest Coralqod harvest.
            </h2>
          </div>
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
