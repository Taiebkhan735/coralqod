import Link from 'next/link';
import { CoralqodLogo } from '@/components/ui/CoralqodLogo';

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50 pb-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block" aria-label="CoralQod Home">
              <CoralqodLogo
                layout="stacked"
                showSubtitle
                markClassName="h-11 w-auto"
                textClassName="text-3xl sm:text-4xl"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted">
              An organic-tech application farm cultivating fast, local-first software products sold
              directly through the web with instant license keys.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-muted">
              Demo code: <code className="rounded bg-surface-2 px-2 py-0.5 text-primary">HARVEST20</code>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                [ 01 Store ]
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-fg/80">
                <li><Link href="/apps" className="hover:text-primary">App Catalog</Link></li>
                <li><Link href="/apps/seedline" className="hover:text-primary">Seedline</Link></li>
                <li><Link href="/apps/sproutflow" className="hover:text-primary">SproutFlow</Link></li>
                <li><Link href="/apps/canopy" className="hover:text-primary">Canopy</Link></li>
                <li><Link href="/pricing" className="hover:text-primary">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                [ 02 Studio ]
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-fg/80">
                <li><Link href="/about" className="hover:text-primary">Our Story</Link></li>
                <li><Link href="/blog" className="hover:text-primary">Field Updates</Link></li>
                <li><Link href="/docs" className="hover:text-primary">Docs & Support</Link></li>
                <li><Link href="/dashboard" className="hover:text-primary">Customer Portal</Link></li>
                <li><Link href="/admin" className="hover:text-primary">Admin Console</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                [ 03 Legal ]
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-fg/80">
                <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
                <li><Link href="/legal/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link href="/legal/terms" className="hover:text-primary">Terms of Service</Link></li>
                <li><Link href="/legal/refund" className="hover:text-primary">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 font-mono text-xs uppercase tracking-wider text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} CORALQOD SOFTWARE SOLUTIONS. ALL RIGHTS RESERVED.</p>
          <p>STRIPE SECURED · INSTANT KEYS · 14-DAY GUARANTEE</p>
        </div>
      </div>
    </footer>
  );
}
