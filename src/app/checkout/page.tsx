'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CreditCard, Lock, ShieldCheck, Smartphone, Tag, ArrowLeft } from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { formatPrice } from '@/lib/apps-data';
import { trackEvent } from '@/lib/analytics';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalCents, totalCents, couponCode, discountPercent, applyCoupon } = useCart();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [gateway, setGateway] = useState<'stripe' | 'sslcommerz' | 'bkash'>('stripe');
  const [couponInput, setCouponInput] = useState(couponCode);
  const [couponMsg, setCouponMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    setError('');
    trackEvent('begin_checkout', { total: totalCents / 100, gateway });

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmail: email,
          customerName: name,
          couponCode,
          gateway,
          items: items.map((i) => ({
            slug: i.slug,
            tier: i.tier,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Checkout failed.');
        setLoading(false);
        return;
      }

      if (data.orderPreview) {
        window.sessionStorage.setItem('coralqod-last-order', JSON.stringify(data.orderPreview));
      }

      if (data.url?.startsWith('http')) {
        window.location.href = data.url;
      } else {
        router.push(data.url || '/checkout/success');
      }
    } catch {
      setError('Network error starting checkout.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="relative flex min-h-[70vh] items-center justify-center px-4 py-20">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 max-w-md rounded-3xl border border-border bg-surface p-10 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            [ BASKET EMPTY ]
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-fg">
            Nothing selected yet.
          </h1>
          <p className="mt-3 text-sm text-muted">
            Choose an application from the CoralQod catalog to generate your license key at checkout.
          </p>
          <Link
            href="/apps"
            className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="border-b border-border py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/apps"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Catalog</span>
          </Link>
          <h1 className="mt-4 font-display text-fluid-2xl font-extrabold text-fg">
            Direct Checkout
          </h1>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-muted">
            [ INSTANT CRYPTOGRAPHIC KEY + SIGNED BUILD DELIVERY ]
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCheckout}
            className="min-w-0 space-y-6 rounded-3xl border border-border bg-surface p-5 sm:space-y-8 sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                [ 01 / LICENSE RECIPIENT ]
              </span>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-name" className="block font-mono text-xs uppercase text-muted">
                    Full Name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amina Karim"
                    className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-email" className="block font-mono text-xs uppercase text-muted">
                    Delivery Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@studio.dev"
                    className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-secondary">
                [ 02 / PAYMENT GATEWAY ]
              </span>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  { id: 'stripe', label: 'Stripe Card', icon: CreditCard },
                  { id: 'sslcommerz', label: 'SSLCommerz', icon: ShieldCheck },
                  { id: 'bkash', label: 'bKash Mobile', icon: Smartphone },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = gateway === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGateway(opt.id as 'stripe' | 'sslcommerz' | 'bkash')}
                      className={`flex items-center gap-2.5 rounded-2xl border p-4 text-left font-mono text-xs uppercase tracking-wider transition-colors ${
                        active
                          ? 'border-primary bg-primary/10 font-bold text-primary'
                          : 'border-border bg-bg/60 text-muted hover:text-fg'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {error && (
              <p className="rounded-xl border border-accent/40 bg-accent/10 p-3 font-mono text-xs text-accent">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-4 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg shadow-[0_0_28px_rgba(240,103,74,0.28)] disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              <span>
                {loading
                  ? 'GENERATING LICENSE...'
                  : `COMPLETE ORDER · ${formatPrice(totalCents)}`}
              </span>
            </button>
          </form>

          <aside className="min-w-0 rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-muted">
              [ ORDER SUMMARY ]
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-fg">Order Summary</h2>

            <div className="mt-5 space-y-3 border-b border-border pb-5">
              {items.map((item) => (
                <div key={`${item.slug}-${item.tier}`} className="flex justify-between text-sm">
                  <div>
                    <p className="font-display font-bold text-fg">
                      {item.name} × {item.quantity}
                    </p>
                    <p className="font-mono text-xs uppercase text-muted">
                      {item.tier} license
                    </p>
                  </div>
                  <span className="font-mono font-semibold text-fg">
                    {formatPrice(item.priceCents * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex gap-2">
              <div className="relative flex-1">
                <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Promo code"
                  className="w-full rounded-full border border-border bg-bg py-2 pl-9 pr-3 font-mono text-xs uppercase text-fg focus:border-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  const res = await applyCoupon(couponInput);
                  setCouponMsg(res.message);
                }}
                className="rounded-full border border-border bg-surface-2 px-4 py-2 font-mono text-xs uppercase tracking-wider text-fg hover:border-primary"
              >
                Apply
              </button>
            </div>
            {couponMsg && <p className="mt-2 font-mono text-xs text-primary">{couponMsg}</p>}

            <div className="mt-6 space-y-2 text-sm">
              <div className="flex justify-between font-mono text-xs text-muted">
                <span>SUBTOTAL</span>
                <span>{formatPrice(subtotalCents)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between font-mono text-xs text-primary">
                  <span>DISCOUNT ({couponCode})</span>
                  <span>-{formatPrice(subtotalCents - totalCents)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-border pt-4 font-display text-xl font-extrabold text-fg">
                <span>Total</span>
                <span>{formatPrice(totalCents)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
