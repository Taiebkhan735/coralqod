'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroSeedScene } from '@/components/motion/HeroSeedScene';

const TIMELINE_TAGS = [
  'LOCAL-FIRST ENGINE',
  'OFFLINE LICENSE KEYS',
  'SUB-15MS INDEXING',
];

const SPECS = [
  'Local-first desktop tools',
  '6 focused releases',
  'Instant offline license keys',
  '14-day money-back guarantee',
];

export function TracedHero() {
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTagIndex((prev) => (prev + 1) % TIMELINE_TAGS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-[86vh] flex-col justify-between overflow-hidden bg-[#1B1F38] text-white sm:min-h-screen">
      {/* Split 50/50 Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 grid lg:grid-cols-2" aria-hidden="true">
        <div
          className="relative"
          style={{
            background:
              'radial-gradient(ellipse 75% 85% at 100% 45%, rgba(240,103,74,0.14), rgba(27,31,56,0.98) 65%)',
          }}
        />
        <div
          className="hidden border-l border-white/10 lg:block"
          style={{
            background:
              'radial-gradient(ellipse 75% 80% at 52% 52%, rgba(58,63,92,0.52), rgba(23,27,48,0.98) 72%)',
          }}
        />
      </div>

      {/* Live Interactive 3D WebGL Sphere & Orbital Rings in Right Panel */}
      <HeroSeedScene />

      {/* Top Spacer for Floating Pill Navbar */}
      <div className="h-24 sm:h-28" aria-hidden="true" />

      {/* Cross-Panel Horizontal Timeline Track */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between py-4">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/25"
          />
          <div className="traced-pill-white relative z-10">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F0674A]" aria-hidden="true" />
            <span>{TIMELINE_TAGS[tagIndex]}</span>
          </div>

          <div className="relative z-10 hidden items-center gap-10 md:flex" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-white/80" />
            <span className="h-1 w-24 rounded-full bg-white/95" />
            <span className="h-1 w-14 rounded-full bg-white/75" />
            <span className="h-1 w-20 rounded-full bg-white/90" />
          </div>
        </div>
      </div>

      {/* Split Hero Editorial Headline & CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-1 items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h1 className="font-editorial text-[2.65rem] font-normal leading-[1.03] tracking-tight text-white sm:text-[3.35rem] lg:text-[3.75rem]">
            Software built to feel fast and stay yours.
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85">
            CoralQod builds local-first desktop and developer tools—sold directly with verified
            installers and zero subscription bloat.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/apps"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-sm font-medium text-[#1F2340] shadow-[0_12px_36px_rgba(12,15,32,0.35)] transition-transform hover:scale-[1.02]"
            >
              <span>Browse Apps</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              prefetch={false}
              className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-4 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              View Plans
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Metadata Spec Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px] border-t border-white/10 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 text-xs leading-snug text-white/85 sm:grid-cols-4 lg:max-w-2xl">
          {SPECS.map((spec) => (
            <p key={spec}>{spec}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
