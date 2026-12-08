import Link from 'next/link';
import { ArrowRight, Github, Globe, Mail } from 'lucide-react';
import { CoralqodLogo, CoralqodMark } from '@/components/ui/CoralqodLogo';

export function Footer() {
  return (
    <footer className="traced-mesh-footer relative overflow-hidden pb-10 pt-20 text-white sm:pt-28 [content-visibility:auto] [contain-intrinsic-size:auto_760px]">
      {/* Pre-Footer Cross-Screen Timeline Track */}
      <div className="relative mx-auto max-w-[1680px]">
        <div className="relative flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/25" />
          <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/55 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F0674A]" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.1em] text-white">
              Direct Digital Fulfillment
            </span>
          </div>
          <div className="relative z-10 hidden items-center gap-8 sm:flex">
            <span className="h-1 w-20 rounded-full bg-white/85" />
            <span className="h-1 w-8 rounded-full bg-white/60" />
            <span className="h-1 w-24 rounded-full bg-white/85" />
          </div>
        </div>

        {/* Centered Editorial Pre-Footer CTA */}
        <div className="mx-auto max-w-2xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-20 sm:pt-20">
          <h2 className="font-editorial text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl">
            Begin with software built to last.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">
            Focused, local-first desktop and web tools—sold directly with instant offline license
            keys and verified installers.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/apps"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-[#1F2340] shadow-lg transition-transform hover:scale-[1.02]"
            >
              <span>Browse All Apps</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/pricing"
              prefetch={false}
              className="inline-flex items-center rounded-full border border-white/65 bg-white/10 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              Compare Plans
            </Link>
          </div>
        </div>

        {/* Floating White Rounded Footer Card */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-white px-6 py-10 text-[#1F2340] shadow-[0_24px_60px_rgba(20,23,44,0.22)] sm:px-12 sm:py-12">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <Link href="/" className="inline-block">
                  <CoralqodLogo
                    layout="stacked"
                    markClassName="h-9 w-auto"
                    textClassName="text-2xl"
                    wordClassName="text-[#1F2340]"
                  />
                </Link>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#555a75]">
                  Software built to feel fast. Built to stay yours.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-6">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#555a75]">
                    Products
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#1F2340]">
                    <li><Link href="/apps" prefetch={false} className="hover:text-[#b4341a]">All Apps</Link></li>
                    <li><Link href="/apps/labherkhata" prefetch={false} className="hover:text-[#b4341a]">LabherKhata</Link></li>
                    <li><Link href="/apps/seedline" prefetch={false} className="hover:text-[#b4341a]">Seedline</Link></li>
                    <li><Link href="/apps/sproutflow" prefetch={false} className="hover:text-[#b4341a]">SproutFlow</Link></li>
                    <li><Link href="/apps/canopy" prefetch={false} className="hover:text-[#b4341a]">Canopy</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#555a75]">
                    Studio
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#1F2340]">
                    <li><Link href="/pricing" prefetch={false} className="hover:text-[#b4341a]">Pricing</Link></li>
                    <li><Link href="/about" prefetch={false} className="hover:text-[#b4341a]">About</Link></li>
                    <li><Link href="/docs" prefetch={false} className="hover:text-[#b4341a]">Docs & Support</Link></li>
                    <li><Link href="/blog" prefetch={false} className="hover:text-[#b4341a]">Journal</Link></li>
                    <li><Link href="/dashboard" prefetch={false} className="hover:text-[#b4341a]">Customer Portal</Link></li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-xs uppercase tracking-widest text-[#555a75]">
                    Support
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#1F2340]">
                    <li><Link href="/contact" prefetch={false} className="hover:text-[#b4341a]">Contact</Link></li>
                    <li><Link href="/legal/privacy" prefetch={false} className="hover:text-[#b4341a]">Privacy Policy</Link></li>
                    <li><Link href="/legal/terms" prefetch={false} className="hover:text-[#b4341a]">Terms of Service</Link></li>
                    <li><Link href="/legal/refund" prefetch={false} className="hover:text-[#b4341a]">Refund Policy</Link></li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3 md:col-span-2 md:justify-end">
                <a
                  href="https://github.com/Taiebkhan735/coralqod"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="CoralQod on GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F2340]/15 text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  prefetch={false}
                  aria-label="Email CoralQod Support"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F2340]/15 text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
                >
                  <Mail className="h-4 w-4" />
                </Link>
                <Link
                  href="/apps"
                  prefetch={false}
                  aria-label="Explore CoralQod Software"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1F2340]/15 text-[#1F2340] transition-colors hover:border-[#b4341a] hover:text-[#b4341a]"
                >
                  <Globe className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1F2340]/10 pt-6 text-xs text-[#555a75] sm:flex-row">
              <p>© {new Date().getFullYear()} CoralQod Software Solutions. All rights reserved.</p>
              <CoralqodMark className="h-5 w-auto opacity-85" />
              <div className="flex items-center gap-4">
                <Link href="/legal/terms" prefetch={false} className="hover:text-[#1F2340]">
                  Terms of Service
                </Link>
                <Link href="/legal/privacy" prefetch={false} className="hover:text-[#1F2340]">
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-white/90">
            CoralQod delivers signed native builds for macOS, Windows, Linux, and Web directly from{' '}
            coralqod.com with instant license keys and a 14-day money-back guarantee.
          </p>
        </div>
      </div>
    </footer>
  );
}
