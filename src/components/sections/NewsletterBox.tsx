'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export function NewsletterBox() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('done');
        setMessage(data.message || 'You are subscribed to CoralQod Release Updates.');
        setEmail('');
        trackEvent('newsletter_signup', { source: 'footer_cta' });
      } else {
        setStatus('error');
        setMessage(data.error || 'Please enter a valid email address.');
      }
    } catch {
      setStatus('error');
      setMessage('Unable to subscribe right now.');
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:rounded-4xl sm:p-12 lg:p-16">
        <div className="organic-mesh pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 grid items-center gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Release Updates
            </span>
            <h2 className="mt-3 font-display text-fluid-2xl font-bold text-fg">
              Get notified when new releases ship.
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted">
              One crisp email per release—early beta invites, launch-day discount codes, and zero
              growth-hack spam.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            {status === 'done' ? (
              <div className="flex items-center gap-3 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm text-primary">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>{message}</span>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.dev"
                  className="flex-1 rounded-full border border-border bg-bg/80 px-5 py-3.5 text-sm text-fg placeholder:text-muted focus:border-primary focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-fg transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  <span>{status === 'loading' ? 'Subscribing...' : 'Subscribe'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            {status === 'error' && <p className="mt-2 text-xs text-accent">{message}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
