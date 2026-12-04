'use client';

import { useState } from 'react';
import { CheckCircle2, FileText, GitBranch, Search, Terminal } from 'lucide-react';
import type { CoralApp } from '@/lib/apps-data';

const APP_VIEWS: Record<
  string,
  {
    tabs: string[];
    sidebarTitle: string;
    sidebarItems: { title: string; meta: string; active?: boolean }[];
    command: string;
    codeLines: string[];
    statusText: string;
  }
> = {
  seedline: {
    tabs: ['Research Graph', 'Brief Export', 'SQLite Vault'],
    sidebarTitle: 'Vault Notes (14,820)',
    sidebarItems: [
      { title: 'Q4 Pricing Study.md', meta: '11 ms · 14 citations', active: true },
      { title: 'Local HNSW Vectors.pdf', meta: '9 ms · 8 citations' },
      { title: 'Offline Sync Spec.md', meta: '12 ms · 5 citations' },
    ],
    command: 'seedline query "offline license activation" --limit 3',
    codeLines: [
      '# Product Brief: Offline Activation',
      '• Source: Q4 Pricing Study.md (relevance 0.96)',
      '• Summary: HMAC-signed keys verify locally in <2ms',
      '• Exported: brief-offline-auth.md (Markdown + BibTeX)',
    ],
    statusText: 'Indexed locally on SSD · 0 cloud requests',
  },
  sproutflow: {
    tabs: ['Workflow Canvas', 'Payload Replay', 'TypeScript Node'],
    sidebarTitle: 'Active Pipelines',
    sidebarItems: [
      { title: 'stripe.checkout → license', meta: '4,280 ev/min · 99.98%', active: true },
      { title: 'github.release → discord', meta: '124 ev/min · 0 errors' },
      { title: 'cron.daily → invoice-pdf', meta: '18 ev/min · 8.4 ms' },
    ],
    command: 'replay event evt_3Qx9Kp — Stripe v17 webhook',
    codeLines: [
      'export async function transform(event: StripeEvent) {',
      '  const license = signKey(event.customer, event.sku);',
      '  await deliverEmail(event.email, license);',
      '  return { status: "fulfilled", latencyMs: 8.4 };',
      '}',
    ],
    statusText: 'Shadow branch verified · Deterministic retries on',
  },
  canopy: {
    tabs: ['Conversion Funnel', 'Web Vitals', 'Release Impact'],
    sidebarTitle: 'Live Channels',
    sidebarItems: [
      { title: 'Direct / coralqod.com', meta: '4.82% conv · +0.9%', active: true },
      { title: 'GitHub Releases', meta: '3.94% conv · 0.84s LCP' },
      { title: 'Product Changelog', meta: '6.10% conv · 1.4 KB SDK' },
    ],
    command: 'canopy vitals --route /apps/seedline --window 7d',
    codeLines: [
      'Route: /apps/seedline  (v2.4.1 tag marker)',
      'LCP: 0.84s  |  INP: 18ms  |  CLS: 0.002',
      'Checkout Conversion: 4.82% (+0.9% since v2.4.1)',
      'Beacon: 1.4 KB gzipped · 0 cookies · GDPR compliant',
    ],
    statusText: 'Cookieless telemetry active · Zero PII collected',
  },
  kelpgrid: {
    tabs: ['Clamp() Scale', 'Contrast Audit', 'Tailwind Export'],
    sidebarTitle: 'Design Tokens',
    sidebarItems: [
      { title: '--text-hero (40px → 70px)', meta: 'fluid clamp()', active: true },
      { title: '--primary (#F0674A)', meta: 'WCAG AA verified' },
      { title: '--fg (#1F2340)', meta: '14.2:1 contrast' },
    ],
    command: 'kelpgrid export --format tailwind-ts --wcag AA',
    codeLines: [
      ':root { --fg: #1F2340; --primary: #F0674A; }',
      '--text-hero: clamp(2.5rem, 1.85rem + 3.1vw, 4.35rem);',
      'Contrast check: #1F2340 on #F8F9FC = 14.2:1 (AAA)',
      'Generated: tailwind.config.ts + globals.css',
    ],
    statusText: '8px spacing grid · Tailwind v3/v4 ready',
  },
  reefpulse: {
    tabs: ['Revenue Stream', 'Release Guard', 'License Ledger'],
    sidebarTitle: 'Recent Checkouts',
    sidebarItems: [
      { title: 'Seedline · Single App', meta: '$29 · Key issued', active: true },
      { title: 'Canopy · Single App', meta: '$39 · Key issued' },
      { title: 'All-Apps Pass · Annual', meta: '$180 · Active' },
    ],
    command: 'reefpulse verify seedline-2.4.1-arm64.dmg',
    codeLines: [
      'Artifact: seedline-2.4.1-arm64.dmg (44.2 MB)',
      'SHA-256: 9f84c2e1...7a0b  [SIGNATURE VERIFIED]',
      'License Key: CQOD-9A4F-21C8-7E30  (3 seats)',
      'Menu-bar daemon: 0.2% CPU · OS Keychain encrypted',
    ],
    statusText: 'Stripe & GitHub release monitor connected',
  },
  labherkhata: {
    tabs: ['POS Checkout', 'Baki & Loyalty', 'Batch & Variants'],
    sidebarTitle: 'Retail Catalog (1,000 SKUs)',
    sidebarItems: [
      { title: 'Polo Shirt [White / L]', meta: '৳900 · Variant Stock: 14', active: true },
      { title: 'Promo Code: EID20', meta: '20% off · Capped at ৳150' },
      { title: 'CRM · Gold Tier (1.5x)', meta: '220 pts · Baki Due: ৳0' },
    ],
    command: 'labherkhata checkout --promo EID20 --redeem-pts 20 --printer escpos-80mm',
    codeLines: [
      'Invoice #INV-202612-0048 · Customer: Karim (Gold · 1.5x)',
      'Items: Polo Shirt [White / L] × 2  |  Subtotal: ৳1,800.00',
      'Promo (EID20): -৳150.00  |  Loyalty (20 pts): -৳40.00',
      'Grand Total: ৳1,610.00  |  ESC/POS + AES-256 WAL synced',
    ],
    statusText: '100% Offline SQLite WAL · LAN API :8550 ready',
  },
};

export function DevicePreview({ app, apps }: { app: CoralApp; apps?: CoralApp[] }) {
  const [selectedSlug, setSelectedSlug] = useState(app.slug);
  const currentApp = apps?.find((item) => item.slug === selectedSlug) ?? app;
  const view = APP_VIEWS[currentApp.slug] ?? APP_VIEWS.seedline;
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-xl">
      {apps && apps.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-border/80 bg-surface-2/40 px-4 py-2.5">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-muted">
            Preview App:
          </span>
          {apps.map((item) => {
            const isSel = item.slug === currentApp.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => {
                  setSelectedSlug(item.slug);
                  setActiveTab(0);
                }}
                className={`rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                  isSel
                    ? 'bg-primary font-semibold text-primary-fg'
                    : 'border border-border bg-surface text-muted hover:text-fg'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      )}

      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="ml-2 font-display text-xs font-bold text-fg">
            {currentApp.name} Desktop
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-border bg-surface-2 p-1">
          {view.tabs.map((tab, i) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                activeTab === i
                  ? 'bg-primary text-primary-fg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-muted">v{currentApp.latestVersion}</span>
      </div>

      {/* App workspace mockup */}
      <div className="grid gap-4 p-4 md:grid-cols-12 md:p-5">
        {/* Left sidebar */}
        <div className="space-y-3 md:col-span-5">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-bg/70 px-3 py-2 text-xs text-muted">
            <Search className="h-3.5 w-3.5 text-primary" />
            <span>{view.sidebarTitle}</span>
          </div>

          <div className="space-y-2">
            {view.sidebarItems.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-xl border px-3.5 py-2.5 transition-colors ${
                  idx === activeTab % view.sidebarItems.length
                    ? 'border-primary/50 bg-primary/10'
                    : 'border-border bg-surface-2/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-fg">
                    <FileText className="h-3.5 w-3.5 text-primary" />
                    {item.title}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-muted">{item.meta}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right interactive output pane */}
        <div className="flex flex-col justify-between rounded-2xl border border-border bg-bg/80 p-4 md:col-span-7">
          <div>
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                <Terminal className="h-3.5 w-3.5" />
                {view.tabs[activeTab]}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <GitBranch className="h-3.5 w-3.5" />
                {currentApp.category}
              </span>
            </div>

            <div className="mt-3 rounded-xl border border-border bg-surface/80 px-3 py-2 font-mono text-xs text-fg">
              $ {view.command}
            </div>

            <pre className="mt-3 overflow-x-auto rounded-xl bg-surface-2/60 p-3.5 font-mono text-xs leading-relaxed text-fg">
              {view.codeLines.join('\n')}
            </pre>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 text-fg">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              {view.statusText}
            </span>
            <span>{currentApp.platforms.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
