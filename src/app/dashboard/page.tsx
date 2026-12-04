'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Copy,
  Download,
  FileText,
  KeyRound,
  Lock,
  Sparkles,
} from 'lucide-react';
import { getAppBySlug } from '@/lib/apps-data';

interface PortalLicense {
  id: string;
  key: string;
  maxSeats: number;
  app: {
    slug: string;
    name: string;
    latestVersion: string;
    platforms: string[];
  };
}

interface PortalOrder {
  id: string;
  invoiceNumber: string;
  appNames: string;
  createdAt: string;
  totalCents: number;
  status: string;
}

interface SessionStorageOrderPreview {
  invoiceNumber: string;
  customerEmail: string;
  totalCents: number;
  licenses: {
    appName: string;
    slug: string;
    licenseKey: string;
  }[];
}

function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [licenses, setLicenses] = useState<PortalLicense[]>([]);
  const [orders, setOrders] = useState<PortalOrder[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [copied, setCopied] = useState('');

  useEffect(() => {
    if (status !== 'authenticated' || !session?.user?.email) {
      setLicenses([]);
      setOrders([]);
      return;
    }

    let active = true;
    const userEmail = session.user.email.toLowerCase().trim();
    setLoadingData(true);

    fetch('/api/portal', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return { licenses: [] as PortalLicense[], orders: [] as PortalOrder[] };
        return (await res.json()) as {
          licenses: PortalLicense[];
          orders: PortalOrder[];
        };
      })
      .then((payload) => {
        if (!active) return;

        let nextLicenses = payload.licenses ?? [];
        let nextOrders = payload.orders ?? [];

        // If running without DB, allow sandbox checkout preview ONLY for the exact logged-in email
        if (nextOrders.length === 0 && typeof window !== 'undefined') {
          try {
            const raw = window.sessionStorage.getItem('coralqod-last-order');
            if (raw) {
              const preview = JSON.parse(raw) as SessionStorageOrderPreview;
              if (preview.customerEmail?.toLowerCase().trim() === userEmail) {
                nextOrders = [
                  {
                    id: preview.invoiceNumber,
                    invoiceNumber: preview.invoiceNumber,
                    appNames:
                      preview.licenses.map((l) => l.appName.replace(' (CoralQod License)', '')).join(', ') ||
                      'CoralQod License',
                    createdAt: new Date().toISOString().slice(0, 10),
                    totalCents: preview.totalCents,
                    status: 'PAID',
                  },
                ];
                nextLicenses = preview.licenses.map((lic) => {
                  const catalogApp = getAppBySlug(lic.slug);
                  return {
                    id: lic.licenseKey,
                    key: lic.licenseKey,
                    maxSeats: 2,
                    app: {
                      slug: lic.slug,
                      name: catalogApp?.name || lic.appName.replace(' (CoralQod License)', ''),
                      latestVersion: catalogApp?.latestVersion || '1.0.0',
                      platforms: catalogApp?.platforms || ['Web'],
                    },
                  };
                });
              }
            }
          } catch {
            // Ignore malformed storage
          }
        }

        setLicenses(nextLicenses);
        setOrders(nextOrders);
      })
      .catch(() => {
        if (!active) return;
        setLicenses([]);
        setOrders([]);
      })
      .finally(() => {
        if (active) setLoadingData(false);
      });

    return () => {
      active = false;
    };
  }, [status, session?.user?.email]);

  const handleCopy = async (key: string) => {
    await navigator.clipboard.writeText(key);
    setCopied(key);
    setTimeout(() => setCopied(''), 1600);
  };

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-surface p-10 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Verifying customer session...
          </p>
        </div>
      </div>
    );
  }

  if (status === 'unauthenticated' || !session?.user) {
    return (
      <div className="relative min-h-[70vh]">
        <section className="relative overflow-hidden border-b border-border py-14">
          <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
              <Lock className="h-5 w-5" />
            </div>
            <span className="mt-4 inline-block font-mono text-xs uppercase tracking-widest text-primary">
              [ PROTECTED CUSTOMER PORTAL ]
            </span>
            <h1 className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Sign in to access your portal
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Your license keys, build downloads, order history, and invoices are private and only visible after signing in.
            </p>
            <div className="mt-7 flex items-center justify-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg transition-opacity hover:opacity-90"
              >
                Sign In / Create Account
              </Link>
              <Link
                href="/apps"
                className="rounded-full border border-border bg-surface px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-fg hover:border-primary/50"
              >
                Browse Apps
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-14">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              [ CUSTOMER PORTAL ]
            </span>
            <h1 className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              {session.user.name || 'Your Software Portal'}
            </h1>
            <p className="mt-1 text-sm text-muted">
              {session.user.email || 'Manage your software licenses, downloads, and invoices.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>
                {licenses.length} Active {licenses.length === 1 ? 'License' : 'Licenses'}
              </span>
            </span>
          </div>
        </div>
      </section>

      <div id="licenses" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <span className="font-mono text-xs uppercase tracking-widest text-secondary">
            [ 01 / ACTIVE LICENSES & RELEASES ]
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
            Purchased Applications
          </h2>

          {loadingData ? (
            <div className="mt-6 rounded-3xl border border-border bg-surface p-8 text-center font-mono text-xs uppercase tracking-wider text-muted">
              Loading your licenses...
            </div>
          ) : licenses.length === 0 ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-border bg-surface p-7">
              <div>
                <p className="font-display text-lg font-bold text-fg">No active licenses yet</p>
                <p className="mt-1 text-sm text-muted">
                  Apps purchased under <span className="text-fg">{session.user.email}</span> will appear here with license keys and builds.
                </p>
              </div>
              <Link
                href="/apps"
                className="rounded-full bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-primary-fg"
              >
                Explore Apps
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {licenses.map((item, idx) => (
                <div key={item.id} className="rounded-3xl border border-border bg-surface p-7">
                  <div className="flex items-start justify-between border-b border-border pb-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-primary">
                        <Sparkles className="h-3.5 w-3.5" />
                        [0{idx + 1}] v{item.app.latestVersion} READY
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-extrabold text-fg">
                        {item.app.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs uppercase text-muted">
                      {item.maxSeats} seats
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
                      className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-fg hover:text-primary"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>{copied === item.key ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase text-muted">
                      {item.app.platforms.join(' · ')}
                    </span>
                    <a
                      href={`/api/downloads/${item.app.slug}?key=${encodeURIComponent(item.key)}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-primary-fg"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download Build</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-14">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            [ 02 / BILLING LEDGER ]
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-fg">
            Order History & Invoices
          </h2>

          {loadingData ? (
            <div className="mt-5 rounded-3xl border border-border bg-surface p-8 text-center font-mono text-xs uppercase tracking-wider text-muted">
              Loading your invoices...
            </div>
          ) : orders.length === 0 ? (
            <div className="mt-5 rounded-3xl border border-dashed border-border bg-surface p-7 text-sm text-muted">
              No orders or invoices found for <span className="font-medium text-fg">{session.user.email}</span>.
            </div>
          ) : (
            <>
              {/* Mobile order cards */}
              <div className="mt-5 space-y-3 md:hidden">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-border bg-surface p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-muted">{order.invoiceNumber}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs uppercase text-primary">
                        <FileText className="h-3.5 w-3.5" />
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-base font-bold text-fg">
                      {order.appNames}
                    </p>
                    <div className="mt-2 flex items-center justify-between border-t border-border pt-2 font-mono text-xs">
                      <span className="text-muted">{order.createdAt}</span>
                      <span className="font-bold text-fg">{formatUsd(order.totalCents)}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop order table */}
              <div className="mt-5 hidden overflow-x-auto rounded-3xl border border-border bg-surface md:block">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead className="border-b border-border bg-surface-2/60 font-mono text-xs uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-6 py-4">Invoice</th>
                      <th className="px-6 py-4">App</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td className="px-6 py-4 font-mono text-xs text-fg">{order.invoiceNumber}</td>
                        <td className="px-6 py-4 font-display font-bold text-fg">{order.appNames}</td>
                        <td className="px-6 py-4 font-mono text-xs text-muted">{order.createdAt}</td>
                        <td className="px-6 py-4 font-mono text-xs text-fg">
                          {formatUsd(order.totalCents)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span className="inline-flex items-center gap-1 font-mono text-xs uppercase text-primary">
                            <FileText className="h-3.5 w-3.5" />
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
