'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CalendarCheck2 } from 'lucide-react';
import { CORAL_APPS } from '@/lib/apps-data';
import { DevicePreview } from '@/components/ui/DevicePreview';

const STEPS = [
  {
    num: '01',
    tag: 'Choose',
    title: 'Picking the right tool takes seconds.',
    note: 'Buy an individual release once ($24–$39) or unlock every CoralQod app with the All-Apps Pass.',
  },
  {
    num: '02',
    tag: 'Checkout',
    title: 'Direct fulfillment with zero middlemen.',
    note: 'Instant Stripe checkout delivers signed installers and a PDF invoice straight to your inbox.',
  },
  {
    num: '03',
    tag: 'Activate',
    title: 'Verify offline with a crisp local key.',
    note: 'Ed25519 cryptographic keys validate directly on your workstation—zero always-online DRM.',
  },
  {
    num: '04',
    tag: 'Operate',
    title: 'Work at SSD speed without cloud lag.',
    note: 'Your notes, retail inventory, and CI webhooks stay stored locally with deterministic sub-15ms reads.',
  },
  {
    num: '05',
    tag: 'Own',
    title: 'Every release remains yours to run.',
    note: 'Download verified checksum builds anytime from your Customer Portal with 14-day money-back peace of mind.',
  },
];

export function TracedWorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const featured = CORAL_APPS.filter((a) => a.featured);
  const flagship = featured.find((a) => a.slug === 'labherkhata') ?? featured[0];
  const current = STEPS[activeStep];

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-[#F7F5F2]"
    >
      <div className="rounded-b-[40px] bg-[#F4E6E0] py-20 text-[#1F2340] sm:py-28 lg:rounded-b-[68px]">
        <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="traced-pill-dark">How It Works</span>
            </div>
            <div className="lg:col-span-6">
              <h2
                id="how-it-works-heading"
                className="font-editorial text-3xl font-normal leading-[1.08] tracking-tight text-[#1F2340] sm:text-5xl"
              >
                Small footprint. Full control.
              </h2>
            </div>
            <div className="lg:col-span-3 lg:text-right">
              <Link
                href="/pricing"
                prefetch={false}
                className="border-b border-dotted border-[#1F2340]/50 pb-1 text-sm font-medium text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
              >
                Compare licensing plans
              </Link>
            </div>
          </div>

          {/* 2-Column Sticky Visual + 5-Step Progression */}
          <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="relative lg:sticky lg:top-24 lg:col-span-6">
              <div
                data-theme="dark"
                className="relative overflow-hidden rounded-[28px] bg-[#1C1F36] p-2 shadow-[0_24px_56px_rgba(31,35,64,0.14)]"
              >
                {flagship && <DevicePreview app={flagship} apps={featured} />}
              </div>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#1F2340]/15 bg-white/85 px-3.5 py-1.5 backdrop-blur-sm">
                <CalendarCheck2 className="h-3.5 w-3.5 text-[#b4341a]" />
                <span className="font-mono text-xs text-[#1F2340]">
                  Step {current.num} · {current.tag}
                </span>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-6">
              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`group flex w-full gap-6 rounded-3xl border p-6 text-left transition-colors ${
                      isActive
                        ? 'border-[#1F2340]/20 bg-white shadow-[0_10px_32px_rgba(31,35,64,0.06)]'
                        : 'border-transparent bg-white/45 hover:bg-white/75'
                    }`}
                  >
                    <div className="flex shrink-0 flex-col items-center">
                      <span
                        className={`h-full w-px transition-colors ${
                          isActive ? 'bg-[#b4341a]' : 'bg-[#1F2340]/15'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="traced-pill-dark !min-w-0">{step.num}</span>
                        <span
                          className={`traced-pill-dark !min-w-0 ${
                            isActive ? '!border-[#b4341a] !bg-[#b4341a] !text-white' : ''
                          }`}
                        >
                          {step.tag}
                        </span>
                      </div>

                      <h3 className="mt-4 font-editorial text-2xl font-normal leading-[1.16] text-[#1F2340] sm:text-[1.8rem]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#555a75]">{step.note}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
