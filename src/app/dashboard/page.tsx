'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';
import { Copy, Download, FileText, KeyRound, LogOut, Sparkles } from 'lucide-react';
import { CORAL_APPS } from '@/lib/apps-data';

const SAMPLE_LICENSES = [
  {
    app: CORAL_APPS[0],
    key: 'CQOD-8A4F-21C9-7D3E-90B1',
    invoice: 'INV-2026-4812',
    purchasedAt: '2026-11-18',
    amount: '$29.00',
  },
  {
    app: CORAL_APPS[2],
    key: 'CQOD-3E19-94B2-11FA-62C8',
    invoice: 'INV-2026-4690',
    purchasedAt: '2026-11-04',
    amount: '$39.00',
  },
];

export default function DashboardPage() {
  const { data: session } = useSession();
  const [copied, setCopied] = useState('');

  const handleCopy = async (key: string) => {
    await navigator.clipboard.writeText(key);
    setCopied(key);
    setTimeout(() => setCopied(''), 1600);
  };

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-14">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
              [ CUSTOMER PORTAL ]
            </span>
            <h1 className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              {session?.user?.name || 'Grower Vault'}
            </h1>
            <p className="mt-1 font-mono text-xs text-muted">
              {session?.user?.email || 'DEMO VAULT MODE — SIGN IN TO SYNC LIVE POSTGRES ORDERS'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {(session?.user as { role?: string } | undefined)?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="rounded-full border border-primary/50 bg-primary/10 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-primary"
              >
                Admin Console
              </Link>
            )}
            {session ? (
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: '/' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg hover:border-accent"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded-full bg-primary px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-primary-fg"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <span className="font-mono text-[11px] uppercase tracking-widest text-secondary">
            [ 01 / ACTIVE LICENSES & RELEASES ]
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
            Harvested Applications
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {SAMPLE_LICENSES.map((item, idx) => (
              <div key={item.key} className="rounded-3xl border border-border bg-surface p-7">
                <div className="flex items-start justify-between border-b border-border pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                      <Sparkles className="h-3.5 w-3.5" />
                      [0{idx + 1}] v{item.app.latestVersion} READY
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-fg">
                      {item.app.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[10px] uppercase text-muted">
                    3 seats
                  </span>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-bg px-4 py-3">
                  <div className="flex items-center gap-2 font-mono text-xs text-primary">
                    <KeyRound className="h-4 w-4 shrink-0" />
                    <span>{item.key}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.key)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-fg hover:text-primary"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copied === item.key ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase text-muted">
                    {item.app.platforms.join(' · ')}
                  </span>
                  <a
                    href={`/api/downloads/${item.app.slug}?key=${encodeURIComponent(item.key)}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary-fg"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Build</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
            [ 02 / BILLING LEDGER ]
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
            Order History & Invoices
          </h2>
          <div className="mt-5 overflow-x-auto rounded-3xl border border-border bg-surface">
            <table className="w-full min-w-[540px] text-left text-sm">
              <thead className="border-b border-border bg-surface-2/60 font-mono text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-6 py-4">Invoice</th>
                  <th className="px-6 py-4">App</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {SAMPLE_LICENSES.map((item) => (
                  <tr key={item.invoice}>
                    <td className="px-6 py-4 font-mono text-xs text-fg">{item.invoice}</td>
                    <td className="px-6 py-4 font-display font-bold text-fg">{item.app.name}</td>
                    <td className="px-6 py-4 font-mono text-xs text-muted">{item.purchasedAt}</td>
                    <td className="px-6 py-4 font-mono text-xs text-fg">{item.amount}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-primary">
                        <FileText className="h-3.5 w-3.5" />
                        Paid
                      </span>
                    </td>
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
