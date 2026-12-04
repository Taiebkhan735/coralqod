import { notFound } from 'next/navigation';
import { buildPageMetadata } from '@/lib/seo';

const LEGAL_DOCS: Record<
  string,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: '2026-11-01',
    sections: [
      {
        heading: 'Minimal Data Collection',
        body: 'CoralQod collects only the email address and payment metadata needed to issue license keys, deliver receipts, and prevent fraudulent key abuse.',
      },
      {
        heading: 'Zero Third-Party Ad Trackers',
        body: 'Our website uses cookieless telemetry and never sells customer lists or behavioral profiles.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    updated: '2026-11-01',
    sections: [
      {
        heading: 'Software Licensing',
        body: 'Purchasing an application grants a non-exclusive license for the number of workstation seats specified at checkout. Redistribution of raw license keys is prohibited.',
      },
      {
        heading: 'Updates & Availability',
        body: 'One-time purchases include all minor and patch updates within the major version purchased, plus lifetime offline activation.',
      },
    ],
  },
  refund: {
    title: '14-Day Money-Back Refund Policy',
    updated: '2026-11-01',
    sections: [
      {
        heading: 'No-Questions Guarantee',
        body: 'If a CoralQod application does not fit your workflow within 14 days of purchase, contact support with your invoice number for a full refund.',
      },
      {
        heading: 'License Deactivation',
        body: 'Upon issuing a refund, the associated license key is deactivated automatically.',
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const doc = LEGAL_DOCS[params.slug];
  if (!doc) return {};
  return buildPageMetadata({
    title: `${doc.title} — CoralQod`,
    description: `${doc.title} for CoralQod Software Solutions.`,
    path: `/legal/${params.slug}`,
  });
}

export default function LegalPage({ params }: { params: { slug: string } }) {
  const doc = LEGAL_DOCS[params.slug];
  if (!doc) notFound();

  return (
    <div className="relative">
      <section className="relative overflow-hidden border-b border-border py-16">
        <div className="editorial-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            [ LEGAL LEDGER · UPDATED {doc.updated} ]
          </p>
          <h1 className="mt-3 font-display text-fluid-2xl font-extrabold text-fg">{doc.title}</h1>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6 lg:px-8">
        {doc.sections.map((sec, idx) => (
          <section key={sec.heading} className="rounded-3xl border border-border bg-surface p-8">
            <span className="font-mono text-xs text-primary">[0{idx + 1}]</span>
            <h2 className="mt-2 font-display text-xl font-bold text-fg">{sec.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
