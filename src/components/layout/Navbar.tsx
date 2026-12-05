'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import {
  ChevronDown,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';
import { CoralqodLogo } from '@/components/ui/CoralqodLogo';

const NAV_LINKS = [
  { href: '/apps', label: 'Apps' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'Studio' },
  { href: '/docs', label: 'Docs' },
  { href: '/blog', label: 'Journal' },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { items, openCart } = useCart();
  const { playTone } = useSound();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);
  const portalMenuRef = useRef<HTMLDivElement>(null);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    setPortalMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (portalMenuRef.current && !portalMenuRef.current.contains(e.target as Node)) {
        setPortalMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPortalMenuOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleSignOut = () => {
    setPortalMenuOpen(false);
    setMobileOpen(false);
    void signOut({ callbackUrl: `${window.location.origin}/` });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onMouseEnter={() => playTone(560, 0.06)}
          className="cq-brand group flex items-center gap-3"
        >
          <CoralqodLogo
            markClassName="h-7 w-auto transition-transform group-hover:scale-105"
            textClassName="text-lg"
            expandOnHover
          />
          <span className="hidden whitespace-nowrap font-mono text-xs tracking-wider text-muted lg:inline">
            / SOFTWARE SOLUTIONS
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex xl:gap-1" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                onMouseEnter={() => playTone(480, 0.05)}
                className={`group flex items-center rounded-full px-3 py-1.5 text-sm font-medium transition-colors xl:px-3.5 ${
                  active ? 'bg-surface-2 text-primary' : 'text-muted hover:text-fg'
                }`}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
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
            aria-label={`Bag (${count} items)`}
            className="relative flex h-8 items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs font-semibold text-fg transition-colors hover:border-primary/50 sm:h-9 sm:gap-2 sm:px-4"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-primary" />
            <span className="hidden sm:inline">Bag</span>
            <span className="text-primary">({count})</span>
          </button>

          {session ? (
            <div ref={portalMenuRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setPortalMenuOpen((prev) => !prev)}
                aria-expanded={portalMenuOpen}
                aria-haspopup="menu"
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold text-fg transition-colors ${
                  portalMenuOpen || pathname === '/dashboard'
                    ? 'border-primary/60 bg-surface-2 text-primary'
                    : 'border-border bg-surface-2 hover:border-primary/50 hover:text-primary'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Portal</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 opacity-70 transition-transform ${
                    portalMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {portalMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-border bg-surface p-1.5 shadow-xl"
                >
                  <div className="border-b border-border px-3 py-2.5">
                    <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-fg">
                      {session.user?.name || 'Customer Account'}
                    </p>
                    {session.user?.email && (
                      <p className="mt-0.5 truncate text-xs text-muted">{session.user.email}</p>
                    )}
                  </div>

                  <div className="py-1">
                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={() => setPortalMenuOpen(false)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        pathname === '/dashboard'
                          ? 'bg-surface-2 text-primary'
                          : 'text-fg hover:bg-surface-2'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <LayoutDashboard className="h-3.5 w-3.5" />
                        <span>Customer Portal</span>
                      </span>
                      {pathname === '/dashboard' && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </Link>

                    <Link
                      href="/dashboard#licenses"
                      role="menuitem"
                      onClick={() => setPortalMenuOpen(false)}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-fg transition-colors hover:bg-surface-2"
                    >
                      <KeyRound className="h-3.5 w-3.5 text-muted" />
                      <span>Licenses & Builds</span>
                    </Link>
                  </div>

                  <div className="border-t border-border pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              prefetch={false}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-border bg-surface-2 px-4 text-xs font-semibold text-fg transition-colors hover:border-primary/50 hover:text-primary sm:inline-flex"
            >
              <User className="h-3.5 w-3.5" />
              <span>Access</span>
            </Link>
          )}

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
            {session?.user && (
              <div className="mb-1 rounded-2xl border border-border bg-surface px-3.5 py-2.5">
                <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide text-fg">
                  {session.user.name || 'Customer Account'}
                </p>
                {session.user.email && (
                  <p className="truncate text-xs text-muted">{session.user.email}</p>
                )}
              </div>
            )}
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-fg hover:bg-surface-2"
              >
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
            {session && (
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 text-left text-sm font-semibold text-fg hover:border-primary/40 hover:text-primary"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
