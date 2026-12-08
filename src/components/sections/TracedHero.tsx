import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HeroSeedScene } from '@/components/motion/HeroSeedScene';
import { TimelinePillTicker } from '@/components/sections/TimelinePillTicker';

const SPECS = [
  'Local-first desktop tools',
  '6 focused releases',
  'Instant offline license keys',
  '14-day money-back guarantee',
];

const TIMELINE_BARS = [
  { w: 128, mr: 24 },
  { w: 40, mr: 148 },
  { w: 60, mr: 76 },
  { w: 126, mr: 26 },
  { w: 104, mr: 196 },
  { w: 128, mr: 28 },
  { w: 64, mr: 82 },
  { w: 96, mr: 44 },
  { w: 48, mr: 132 },
  { w: 118, mr: 32 },
  { w: 72, mr: 96 },
  { w: 140, mr: 56 },
];

export function TracedHero() {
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

      {/* Cross-Panel Full-Width Continuous Sliding Timeline Track */}
      <div className="relative z-10 w-full py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex h-8 -translate-y-1/2 items-center overflow-hidden"
        >
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/30" />
          <div className="ptl-ticker flex w-max items-center will-change-transform">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex w-max items-center">
                {TIMELINE_BARS.map((bar, idx) => (
                  <span
                    key={`${dup}-${idx}`}
                    className="block h-[7px] shrink-0 rounded-full bg-white/90"
                    style={{ width: `${bar.w}px`, marginRight: `${bar.mr}px` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-center px-4 sm:px-6 lg:px-8">
          <TimelinePillTicker />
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
