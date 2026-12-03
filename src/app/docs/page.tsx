import Link from 'next/link';
import { KeyRound, Terminal, Webhook, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SplitText } from '@/components/motion/SplitText';

export const metadata = buildPageMetadata({
  title: 'Documentation & Support — Coralqod',
  description:
    'License activation, CLI workflows, checksum verification, and support guides for Coralqod apps.',
  path: '/docs',
});

const GUIDES = [
  {
    code: '01',
    icon: KeyRound,
    title: 'Activating Your License Key',
    steps: [
      'Complete checkout on coralqod.com to receive your CQOD-XXXX-XXXX-XXXX-XXXX key.',
      'Open your downloaded app (or Customer Portal) and paste the key once.',
      'Offline activation caches a signed local token so you stay productive anywhere.',
    ],
  },
  {
    code: '02',
    icon: Terminal,
    title: 'Verifying Build Checksums',
    steps: [
      'Every release listed in your Customer Portal includes a SHA-256 checksum.',
      'Run `shasum -a 256 <installer>` on macOS/Linux to confirm build integrity.',
    ],
  },
  {
    code: '03',
    icon: Webhook,
    title: 'SproutFlow & Canopy Integration',
    steps: [
      'Paste your Canopy 1.4 KB snippet or connect your Stripe webhook secret in SproutFlow.',
      'Replay test payloads anytime from the packet time-travel panel.',
    ],
  },
];

export default function DocsPage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-20">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
            [ 04 / DOCUMENTATION ]
          </span>
          <SplitText
            as="h1"
            text="Guides, checksums & support."
            className="mt-3 font-display text-fluid-3xl font-extrabold text-fg"
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {GUIDES.map((g) => {
            const Icon = g.icon;
            return (
              <section key={g.title} className="rounded-3xl border border-border bg-surface p-8">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-primary">[{g.code}]</span>
                    <h2 className="font-display text-xl font-bold text-fg">{g.title}</h2>
                  </div>
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <ol className="mt-5 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-muted">
                  {g.steps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-surface p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-fg">Need direct engineering help?</h2>
            <p className="mt-1 text-sm text-muted">
              Real Coralqod builders answer every support request.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
          >
            <span>Open Ticket</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
