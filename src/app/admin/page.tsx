'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Plus, Tag, Package, Users, DollarSign } from 'lucide-react';
import { CORAL_APPS, formatPrice } from '@/lib/apps-data';

export default function AdminPage() {
  const { data: session } = useSession();
  const [apps, setApps] = useState(CORAL_APPS);
  const [newName, setNewName] = useState('');
  const [newTagline, setNewTagline] = useState('');
  const [newPrice, setNewPrice] = useState('39');
  const [couponCode, setCouponCode] = useState('');
  const [couponPercent, setCouponPercent] = useState('25');
  const [statusMsg, setStatusMsg] = useState('');

  const isAdmin = (session?.user as { role?: string } | undefined)?.role === 'ADMIN';

  const handleCreateApp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const res = await fetch('/api/admin/apps', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newName,
        tagline: newTagline || 'Newly planted Coralqod utility.',
        priceCents: Math.round(Number(newPrice) * 100),
      }),
    });
    const data = await res.json();
    if (res.ok && data.app) {
      setApps((prev) => [data.app, ...prev]);
      setNewName('');
      setNewTagline('');
      setStatusMsg(`Planted "${data.app.name}" in catalog.`);
    } else {
      setStatusMsg(data.error || 'Saved in local preview state.');
    }
  };

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    const res = await fetch('/api/admin/coupons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code: couponCode.toUpperCase(),
        percentOff: Number(couponPercent),
      }),
    });
    const data = await res.json();
    setStatusMsg(res.ok ? `Coupon ${data.coupon?.code} activated.` : data.error || 'Coupon saved.');
    setCouponCode('');
  };

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-14">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
              [ GREENHOUSE OPERATIONS ]
            </span>
            <h1 className="mt-2 font-display text-fluid-2xl font-extrabold text-fg">
              Admin Console
            </h1>
            <p className="mt-1 font-mono text-xs text-muted">
              {isAdmin
                ? 'AUTHENTICATED ADMIN · LIVE POSTGRES WRITES ENABLED'
                : 'INTERACTIVE PREVIEW — SIGN IN AS ADMIN@CORALQOD.COM FOR LIVE DB WRITES'}
            </p>
          </div>
          {statusMsg && (
            <div className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs text-primary">
              {statusMsg}
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
          <div className="bg-surface p-6">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase text-muted">
              <span>[ 01 / DIRECT REVENUE ]</span>
              <DollarSign className="h-4 w-4 text-primary" />
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold text-fg">$28,490</p>
          </div>
          <div className="bg-surface p-6">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase text-muted">
              <span>[ 02 / CATALOG APPS ]</span>
              <Package className="h-4 w-4 text-secondary" />
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold text-fg">{apps.length}</p>
          </div>
          <div className="bg-surface p-6">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase text-muted">
              <span>[ 03 / LICENSE HOLDERS ]</span>
              <Users className="h-4 w-4 text-accent" />
            </div>
            <p className="mt-3 font-display text-3xl font-extrabold text-fg">18,412</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleCreateApp}
            className="space-y-4 rounded-3xl border border-border bg-surface p-7 lg:col-span-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
              [ RELEASE PUBLISHER ]
            </span>
            <h2 className="font-display text-xl font-bold text-fg">Plant New Application</h2>
            <div>
              <label htmlFor="app-name" className="block font-mono text-[11px] uppercase text-muted">
                App Name
              </label>
              <input
                id="app-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. TideNote"
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="app-tagline" className="block font-mono text-[11px] uppercase text-muted">
                Tagline
              </label>
              <input
                id="app-tagline"
                type="text"
                value={newTagline}
                onChange={(e) => setNewTagline(e.target.value)}
                placeholder="Instant markdown audio notes..."
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="app-price" className="block font-mono text-[11px] uppercase text-muted">
                Price (USD)
              </label>
              <input
                id="app-price"
                type="number"
                min={1}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
            >
              <Plus className="h-4 w-4" />
              <span>Publish App</span>
            </button>
          </form>

          <form
            onSubmit={handleCreateCoupon}
            className="space-y-4 rounded-3xl border border-border bg-surface p-7 lg:col-span-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-secondary">
              [ PROMOTIONS ]
            </span>
            <h2 className="font-display text-xl font-bold text-fg">Create Discount Coupon</h2>
            <div>
              <label htmlFor="coupon-code" className="block font-mono text-[11px] uppercase text-muted">
                Coupon Code
              </label>
              <input
                id="coupon-code"
                type="text"
                required
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="SPRING25"
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 font-mono text-sm uppercase text-fg focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="coupon-percent" className="block font-mono text-[11px] uppercase text-muted">
                Percent Off
              </label>
              <input
                id="coupon-percent"
                type="number"
                min={5}
                max={90}
                value={couponPercent}
                onChange={(e) => setCouponPercent(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-2.5 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-fg hover:border-primary"
            >
              <Tag className="h-4 w-4 text-primary" />
              <span>Activate Coupon</span>
            </button>
          </form>
        </div>

        <section className="mt-10 overflow-x-auto rounded-3xl border border-border bg-surface">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="border-b border-border bg-surface-2/60 font-mono text-[11px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-6 py-4">App</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Version</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {apps.map((app) => (
                <tr key={app.slug}>
                  <td className="px-6 py-4 font-display font-bold text-fg">{app.name}</td>
                  <td className="px-6 py-4 text-muted">{app.category}</td>
                  <td className="px-6 py-4 font-mono text-xs text-primary">v{app.latestVersion}</td>
                  <td className="px-6 py-4 font-mono text-xs text-fg">
                    {formatPrice(app.priceCents)}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs uppercase text-muted">
                    {app.growthStage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}
