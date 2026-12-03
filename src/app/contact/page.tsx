'use client';

import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { SplitText } from '@/components/motion/SplitText';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Support');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, topic, message }),
    });
    if (res.ok) setSent(true);
  };

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-20">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
            [ DIRECT LINE ]
          </span>
          <SplitText
            as="h1"
            text="Talk directly to the builders."
            className="mt-3 font-display text-fluid-3xl font-extrabold text-fg"
          />
          <p className="mt-4 max-w-xl text-sm text-muted">
            Studio volume licensing, local gateway invoicing, or license key assistance—an engineer
            responds within one business day.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        {sent ? (
          <div className="flex items-center gap-4 rounded-3xl border border-primary/40 bg-primary/10 p-8 text-primary">
            <CheckCircle2 className="h-7 w-7 shrink-0" />
            <div>
              <p className="font-display text-xl font-bold">Transmission received</p>
              <p className="mt-1 font-mono text-xs">
                WE WILL REPLY TO {email.toUpperCase()} SHORTLY.
              </p>
            </div>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="space-y-6 rounded-3xl border border-border bg-surface p-8 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className="block font-mono text-[11px] uppercase text-muted">
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="block font-mono text-[11px] uppercase text-muted">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="c-topic" className="block font-mono text-[11px] uppercase text-muted">
                Topic
              </label>
              <select
                id="c-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
              >
                <option>General Support</option>
                <option>License Recovery</option>
                <option>Studio / Enterprise Licensing</option>
                <option>Bug Report</option>
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="block font-mono text-[11px] uppercase text-muted">
                Message
              </label>
              <textarea
                id="c-msg"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-bg px-4 py-3 text-sm text-fg focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
            >
              <Send className="h-4 w-4" />
              <span>Send Dispatch</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
