'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Copy, Download, KeyRound } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { trackEvent } from '@/lib/analytics';

interface OrderLicensePreview {
  appName: string;
  slug: string;
  licenseKey: string;
  downloadUrl: string;
}

interface OrderPreview {
  invoiceNumber: string;
  customerEmail: string;
  totalCents: number;
  licenses: OrderLicensePreview[];
}

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();
  const [order, setOrder] = useState<OrderPreview | null>(null);
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    clearCart();
    try {
      const raw = window.sessionStorage.getItem('coralqod-last-order');
      if (raw) {
        const parsed = JSON.parse(raw) as OrderPreview;
        setOrder(parsed);
        trackEvent('purchase', {
          invoice: parsed.invoiceNumber,
          value: parsed.totalCents / 100,
        });
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyKey = async (key: string) => {
    await navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  return (
    <div className="relative min-h-[78vh] py-20">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl border border-primary/40 p-8 sm:p-10">
          <div className="flex items-center gap-3.5 text-primary">
            <CheckCircle2 className="h-8 w-8" />
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest">
                [ FULFILLMENT COMPLETE ]
              </p>
              <h1 className="font-display text-2xl font-extrabold text-fg sm:text-3xl">
                License keys & builds unlocked
              </h1>
            </div>
          </div>

          {order ? (
            <>
              <p className="mt-5 font-mono text-xs text-muted">
                INVOICE <strong className="text-fg">{order.invoiceNumber}</strong> · DELIVERED TO{' '}
                <strong className="text-primary">{order.customerEmail}</strong>
              </p>

              <div className="mt-8 space-y-4">
                {order.licenses.map((lic) => (
                  <div
                    key={lic.licenseKey}
                    className="rounded-2xl border border-border bg-bg/90 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-bold text-fg">{lic.appName}</p>
                        <p className="mt-1 inline-flex items-center gap-2 font-mono text-xs text-primary">
                          <KeyRound className="h-3.5 w-3.5" />
                          <span>{lic.licenseKey}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => copyKey(lic.licenseKey)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg hover:border-primary"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copiedKey === lic.licenseKey ? 'Copied' : 'Copy'}</span>
                        </button>
                        <a
                          href={lic.downloadUrl}
                          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-primary-fg"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted">
              Payment confirmed. Visit your Customer Portal to inspect license keys, invoices, and
              signed release downloads.
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
            <Link
              href="/dashboard"
              className="rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
            >
              Open Customer Portal
            </Link>
            <Link
              href="/apps"
              className="rounded-full border border-border px-6 py-3 font-mono text-xs uppercase tracking-widest text-fg hover:border-primary"
            >
              Return to Catalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
