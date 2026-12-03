'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';
import { GREENHOUSE_PASS_PLANS, PRICING_TIERS } from '@/lib/apps-data';
import { SplitText } from '@/components/motion/SplitText';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';

const COMPARISON_ROWS = [
  { feature: 'Workstation Activations', single: '3 Devices', pass: '5 Devices', studio: '15+ Transferable' },
  { feature: 'Offline License Verification', single: 'Lifetime', pass: 'Active Pass', studio: 'Air-Gapped Ready' },
  { feature: 'SproutFlow Cloud Runner', single: 'Local CLI', pass: 'Managed Edge', studio: 'Dedicated Cluster' },
  { feature: 'Canopy Event Quota', single: '100k / mo', pass: '500k / mo', studio: 'Unlimited' },
  { feature: 'Support SLA', single: 'Email (24h)', pass: 'Priority', studio: 'Slack + Dedicated SLA' },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const { addItem } = useCart();
  const { playTone } = useSound();

  return (
    <div className="relative">
      {/* Studio Editorial Header */}
      <section className="relative overflow-hidden border-b border-border py-20 lg:py-24">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="organic-mesh pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="text-primary">[ LICENSING & PASSES ]</span>
            <span>14-DAY HARVEST GUARANTEE · INSTANT DELIVERY</span>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SplitText
                as="h1"
                text="Honest pricing for builders."
                className="font-display text-fluid-3xl font-extrabold text-fg"
              />
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm text-muted">
                Buy individual apps outright ($24–$39 one-time, or $49/yr for SproutFlow), or unlock
                all 5 CoralQod applications with the All-Apps Pass.
              </p>

              {/* Segmented Billing Switch */}
              <div className="mt-6 inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    playTone(460, 0.05);
                    setAnnual(false);
                  }}
                  className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    !annual ? 'bg-primary font-bold text-primary-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playTone(540, 0.05);
                    setAnnual(true);
                  }}
                  className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    annual ? 'bg-primary font-bold text-primary-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  Yearly (-20%)
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tiers Grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const price = annual ? tier.yearlyPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-3xl border p-8 ${
                  tier.highlighted
                    ? 'border-primary/60 bg-surface shadow-[0_0_50px_rgba(240,103,74,0.12)]'
                    : 'border-border bg-surface/75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <span className="font-mono text-xs text-primary">[0{idx + 1}]</span>
                    {tier.badge ? (
                      <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                        {tier.badge}
                      </span>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        LICENSE TIER
                      </span>
                    )}
                  </div>

                  <h2 className="mt-6 font-display text-2xl font-extrabold text-fg">{tier.name}</h2>
                  <p className="mt-2 text-sm text-muted">{tier.description}</p>

                  <div className="mt-7 flex items-baseline gap-2 border-y border-border py-5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${tier.id}-${price}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="font-display text-5xl font-extrabold text-fg"
                      >
                        {tier.pricePrefix}${price}
                      </motion.span>
                    </AnimatePresence>
                    <span className="font-mono text-xs text-muted">{tier.billingLabel}</span>
                  </div>

                  <ul className="mt-7 space-y-3 text-sm text-muted">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {tier.id === 'greenhouse' ? (
                  <button
                    type="button"
                    onClick={() => {
                      playTone(660, 0.08);
                      const passPlan =
                        GREENHOUSE_PASS_PLANS[annual ? 'greenhouse-yearly' : 'greenhouse-monthly'];
                      addItem({
                        slug: passPlan.slug,
                        name: passPlan.name,
                        tagline: passPlan.tagline,
                        priceCents: passPlan.priceCents,
                        accentColor: '#F0674A',
                        tier: 'team',
                      });
                    }}
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
                  >
                    <span>{tier.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <Link
                    href={tier.href}
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface-2 px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-fg hover:border-primary"
                  >
                    <span>{tier.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        {/* Architectural Comparison Matrix */}
        <section className="mt-20">
          <div className="mb-6 border-b border-border pb-4">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary">
              [ SPECIFICATION MATRIX ]
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
              Side-by-side comparison
            </h2>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-border bg-surface">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b border-border bg-surface-2/60 font-mono text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-6 py-4">Capability</th>
                  <th className="px-6 py-4">Single App License</th>
                  <th className="px-6 py-4 text-primary">All-Apps Pass</th>
                  <th className="px-6 py-4">Team & Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="px-6 py-4 font-medium text-fg">{row.feature}</td>
                    <td className="px-6 py-4 font-mono text-xs text-muted">{row.single}</td>
                    <td className="px-6 py-4 font-mono text-xs text-primary">{row.pass}</td>
                    <td className="px-6 py-4 font-mono text-xs text-fg">{row.studio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
