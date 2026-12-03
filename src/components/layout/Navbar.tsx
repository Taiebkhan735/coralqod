'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Menu, Moon, ShoppingBag, Sun, Volume2, VolumeX, X, User } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';

const NAV_LINKS = [
  { idx: '01', href: '/apps', label: 'Apps' },
  { idx: '02', href: '/pricing', label: 'Pricing' },
  { idx: '03', href: '/about', label: 'Studio' },
  { idx: '04', href: '/docs', label: 'Docs' },
  { idx: '05', href: '/blog', label: 'Journal' },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { items, openCart } = useCart();
  const { enabled: soundOn, toggleSound, playTone } = useSound();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onMouseEnter={() => playTone(560, 0.06)}
          className="group flex items-center gap-3"
          aria-label="Coralqod Home"
        >
          <span className="flex h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_12px_var(--primary)] transition-transform group-hover:scale-125" />
          <span className="font-display text-base font-extrabold uppercase tracking-tight text-fg">
            Coralqod<span className="text-primary">®</span>
          </span>
          <span className="hidden font-mono text-[10px] tracking-widest text-muted lg:inline">
            / APP FARM
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => playTone(480, 0.05)}
                className={`group flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  active ? 'bg-surface-2 text-primary' : 'text-muted hover:text-fg'
                }`}
              >
                <span className="font-mono text-[10px] opacity-60">{link.idx}</span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute UI audio' : 'Enable UI audio'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-primary/50 md:hidden"
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5 text-primary" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-primary/50"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              playTone(620, 0.07);
              openCart();
            }}
            aria-label="Open cart"
            className="relative flex h-8 items-center gap-2 rounded-full border border-border bg-surface px-3.5 font-mono text-[11px] font-medium uppercase tracking-wider text-fg transition-colors hover:border-primary/50"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">Bag</span>
            <span className="text-primary">({count})</span>
          </button>

          <Link
            href={session ? '/dashboard' : '/login'}
            className="hidden items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg transition-colors hover:border-primary/50 hover:text-primary sm:inline-flex"
          >
            <User className="h-3.5 w-3.5" />
            <span>{session ? 'Portal' : 'Access'}</span>
          </Link>

          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface md:hidden"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-bg px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-fg hover:bg-surface-2"
              >
                <span className="font-mono text-xs text-primary">{link.idx}</span>
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              href={session ? '/dashboard' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="mt-1 rounded-xl bg-primary/15 px-3 py-2 text-sm font-semibold text-primary"
            >
              {session ? 'Customer Portal' : 'Sign In / Create Account'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
