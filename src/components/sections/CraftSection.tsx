import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FARM_STATS, TESTIMONIALS } from '@/lib/apps-data';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';

export function CraftSection() {
  return (
    <section
      aria-labelledby="our-craft-heading"
      className="bg-[#F7F5F2] pb-20 pt-8 text-[#1F2340] sm:pb-28 [content-visibility:auto] [contain-intrinsic-size:auto_1200px]"
    >
      <div className="mx-auto max-w-[1680px] px-4 sm:px-6 lg:px-8">
        {/* Vertical Scroll Hairline Stem + Centered Credibility */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-10 h-24 w-px bg-[#1F2340]/20" aria-hidden="true">
            <span className="block h-10 w-[3px] -translate-x-[1px] rounded-full bg-[#b4341a]" />
          </div>

          <span id="our-craft-heading" className="traced-pill-dark">
            Our Craft
          </span>

          <h2 className="mt-7 font-editorial text-3xl font-normal leading-[1.1] tracking-tight text-[#1F2340] sm:text-5xl">
            Built on focused systems craft and local-first software engineering
          </h2>

          {/* Minimal Handwritten Studio Signature SVG */}
          <div className="mt-8 flex flex-col items-center">
            <svg
              viewBox="0 0 180 44"
              className="h-10 w-auto text-[#555a75]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 32C18 14 28 8 34 20c4 8 10 8 16-2 6-9 12-4 14 6 2 8 10 6 16-2 5-7 13-12 18-3 4 7 12 4 19-3 8-7 19-4 28 1 9 4 15 2 23-3"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="mt-2 text-sm font-semibold text-[#1F2340]">CoralQod Engineering</p>
            <p className="text-xs text-[#555a75]">Independent Direct Software Studio</p>
          </div>

          {/* Centered Capsule Frame with Live Engineering Benchmarks */}
          <div className="mx-auto mt-10 max-w-2xl rounded-[48px] bg-[#EBD5CD] p-6 sm:rounded-full sm:px-10 sm:py-10">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {FARM_STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-editorial text-3xl font-normal text-[#1F2340] sm:text-4xl">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-[#555a75]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-xl text-sm leading-relaxed text-[#555a75] sm:text-base">
            Every CoralQod application passes strict cold-start latency budgets, cryptographic
            checksum verification, and WCAG AA accessibility checks before a single license key
            is issued.
          </p>
        </div>

        {/* Testimonials Strip in Clean Editorial Cards */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.author}
              className="flex flex-col justify-between rounded-[22px] bg-white p-6 shadow-[0_8px_24px_rgba(31,35,64,0.04)] sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#555a75]">
                    {t.company}
                  </span>
                  <span className="rounded-full bg-[#F4E6E0] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#b4341a]">
                    {t.appUsed}
                  </span>
                </div>
                <p className="mt-4 font-editorial text-xl leading-snug text-[#1F2340]">
                  “{t.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-[#1F2340]/10 pt-4 text-xs">
                <p className="font-semibold text-[#1F2340]">{t.author}</p>
                <p className="mt-0.5 text-[#555a75]">{t.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        {/* Bottom Architecture Callout Card (Traced "THE SCIENCE" pattern) */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[24px] bg-white p-6 shadow-[0_8px_28px_rgba(31,35,64,0.05)] sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-5">
            <div className="flex -space-x-3" aria-hidden="true">
              {['LK', 'SL', 'SF', 'CN'].map((code, i) => (
                <span
                  key={code}
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 border-white font-mono text-xs font-bold ${
                    i % 2 === 0
                      ? 'bg-[#1F2340] text-white'
                      : 'bg-[#F4E6E0] text-[#b4341a]'
                  }`}
                >
                  {code}
                </span>
              ))}
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#555a75]">
                The Architecture
              </p>
              <p className="mt-1 max-w-md text-sm leading-relaxed text-[#1F2340]">
                Signed native installers, SQLite WAL local persistence, and Ed25519 offline license
                verification with zero cloud dependency.
              </p>
            </div>
          </div>

          <Link
            href="/docs"
            prefetch={false}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1F2340]/25 px-6 py-3 text-sm font-medium text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
          >
            <span>Read documentation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
