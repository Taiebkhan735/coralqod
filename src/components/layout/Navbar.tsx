'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  CreditCard,
  FileText,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Menu,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';
import { CoralqodLogo, CoralqodMark } from '@/components/ui/CoralqodLogo';

const LEARN_CARDS = [
  { href: '/pricing', label: 'Licensing & Plans', icon: CreditCard },
  { href: '/about', label: 'Our Studio Story', icon: Compass },
  { href: '/docs', label: 'Architecture & Docs', icon: BookOpen },
  { href: '/blog', label: 'Engineering Journal', icon: FileText },
  { href: '/contact', label: 'Support & Contact', icon: LifeBuoy },
];

export function Navbar() {
  const pathname = usePathname();
  const { items, openCart } = useCart();
  const { playTone } = useSound();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const learnRef = useRef<HTMLDivElement>(null);
  const portalMenuRef = useRef<HTMLDivElement>(null);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const isHome = pathname === '/';

  useEffect(() => {
    setPortalMenuOpen(false);
    setLearnOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (portalMenuRef.current && !portalMenuRef.current.contains(target)) {
        setPortalMenuOpen(false);
      }
      if (learnRef.current && !learnRef.current.contains(target)) {
        setLearnOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPortalMenuOpen(false);
        setLearnOpen(false);
        setMobileOpen(false);
      }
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
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1680px] items-start justify-between">
          {/* Frosted Floating Primary Navigation Pill */}
          <div
            className={`pointer-events-auto relative flex items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isHome && !scrolled ? 'lg:translate-x-[max(0px,calc(50vw-50%-2rem))]' : 'lg:translate-x-0'
            }`}
          >
            <div className="traced-frosted flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[#1F2340] sm:gap-6 sm:px-5">
              <Link
                href="/"
                onMouseEnter={() => playTone(560, 0.06)}
                className="cq-brand group flex items-center"
              >
                <CoralqodLogo
                  textClassName="text-lg"
                  wordClassName="text-[#1F2340]"
                  expandOnHover
                />
              </Link>

              <nav className="hidden items-center gap-5 md:flex" aria-label="Main Navigation">
                <Link
                  href="/apps"
                  onMouseEnter={() => playTone(480, 0.05)}
                  className={`text-sm font-medium transition-colors ${
                    pathname === '/apps' || pathname.startsWith('/apps/')
                      ? 'text-[#b4341a]'
                      : 'text-[#1F2340] hover:text-[#b4341a]'
                  }`}
                >
                  Apps
                </Link>

                <div ref={learnRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={learnOpen}
                    onClick={() => setLearnOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                      learnOpen ? 'text-[#b4341a]' : 'text-[#1F2340] hover:text-[#b4341a]'
                    }`}
                  >
                    <span>Explore</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        learnOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {learnOpen && (
                    <div className="absolute left-0 top-full z-50 mt-3.5 flex w-64 flex-col gap-2">
                      {LEARN_CARDS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            prefetch={false}
                            onClick={() => setLearnOpen(false)}
                            className="traced-frosted flex items-center gap-3 rounded-2xl p-2 pr-4 text-sm font-medium text-[#1F2340] transition-transform hover:translate-x-1"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4E6E0] text-[#b4341a]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {session ? (
                  <div ref={portalMenuRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setPortalMenuOpen((prev) => !prev)}
                      aria-expanded={portalMenuOpen}
                      aria-haspopup="menu"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2340] transition-colors hover:text-[#b4341a]"
                    >
                      <span>Portal</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          portalMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {portalMenuOpen && (
                      <div
                        role="menu"
                        className="traced-frosted absolute left-0 top-full z-50 mt-3.5 w-60 rounded-2xl p-2 text-[#1F2340]"
                      >
                        <div className="border-b border-[#1F2340]/10 px-3 py-2">
                          <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide">
                            {session.user?.name || 'Customer Account'}
                          </p>
                          {session.user?.email && (
                            <p className="mt-0.5 truncate text-xs text-[#555a75]">
                              {session.user.email}
                            </p>
                          )}
                        </div>
                        <div className="py-1">
                          <Link
                            href="/dashboard"
                            role="menuitem"
                            onClick={() => setPortalMenuOpen(false)}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[#1F2340]/5"
                          >
                            <LayoutDashboard className="h-3.5 w-3.5" />
                            <span>Customer Portal</span>
                          </Link>
                          <Link
                            href="/dashboard#licenses"
                            role="menuitem"
                            onClick={() => setPortalMenuOpen(false)}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold hover:bg-[#1F2340]/5"
                          >
                            <KeyRound className="h-3.5 w-3.5 text-[#555a75]" />
                            <span>Licenses & Builds</span>
                          </Link>
                        </div>
                        <div className="border-t border-[#1F2340]/10 pt-1">
                          <button
                            type="button"
                            role="menuitem"
                            onClick={handleSignOut}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#b4341a] hover:bg-[#b4341a]/10"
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
                    className="text-sm font-medium text-[#1F2340] transition-colors hover:text-[#b4341a]"
                  >
                    Access
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => {
                    playTone(620, 0.07);
                    openCart();
                  }}
                  aria-label={`Bag (${count} items)`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2340] transition-colors hover:text-[#b4341a]"
                >
                  <span>Bag</span>
                  <span className="font-mono text-xs font-semibold text-[#b4341a]">({count})</span>
                </button>
              </nav>

              {/* Mobile compact controls */}
              <div className="flex items-center gap-2 md:hidden">
                <button
                  type="button"
                  onClick={() => {
                    playTone(620, 0.07);
                    openCart();
                  }}
                  aria-label={`Bag (${count} items)`}
                  className="flex h-8 items-center gap-1 rounded-full bg-[#1F2340]/5 px-2.5 text-xs font-semibold text-[#1F2340]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#b4341a]" />
                  <span>({count})</span>
                </button>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F2340]/5 text-[#1F2340]"
                  aria-label="Toggle navigation menu"
                  onClick={() => setMobileOpen((prev) => !prev)}
                >
                  {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {mobileOpen && (
              <div className="traced-frosted absolute left-0 top-full mt-3 w-72 rounded-2xl p-3 text-[#1F2340] md:hidden">
                <div className="flex flex-col gap-1">
                  {session?.user && (
                    <div className="mb-1 rounded-xl bg-[#1F2340]/5 px-3 py-2">
                      <p className="truncate font-display text-xs font-extrabold uppercase tracking-wide">
                        {session.user.name || 'Customer Account'}
                      </p>
                      {session.user.email && (
                        <p className="truncate text-xs text-[#555a75]">{session.user.email}</p>
                      )}
                    </div>
                  )}
                  <Link
                    href="/apps"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#1F2340]/5"
                  >
                    All Apps
                  </Link>
                  {LEARN_CARDS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3 py-2 text-sm font-medium hover:bg-[#1F2340]/5"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href={session ? '/dashboard' : '/login'}
                    onClick={() => setMobileOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-xl bg-[#b4341a]/10 px-3 py-2 text-sm font-semibold text-[#b4341a]"
                  >
                    <User className="h-4 w-4" />
                    <span>{session ? 'Customer Portal' : 'Sign In / Create Account'}</span>
                  </Link>
                  {session && (
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-[#b4341a] hover:bg-[#b4341a]/10"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Floating Flagship Release Pill (bottom-right in Hero, glides to top-right on scroll via compositor transform to avoid CLS) */}
      <Link
        href="/apps/labherkhata"
        prefetch={false}
        className={`traced-frosted fixed right-6 top-4 z-40 hidden items-center gap-3.5 rounded-2xl p-2 pl-2.5 pr-2 text-[#1F2340] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.01] lg:flex xl:right-8 ${
          isHome && !scrolled ? 'translate-y-[calc(100vh-104px)]' : 'translate-y-0'
        }`}
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F2340] shadow-inner">
          <CoralqodMark className="h-5 w-auto" />
        </span>
        <span className="pr-2 leading-tight">
          <span className="block text-sm font-medium text-[#1F2340]">
            LabherKhata Desktop POS
          </span>
          <span className="mt-0.5 block font-mono text-xs text-[#555a75]">$39.00 · One-Time</span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1F2340] shadow-sm"
        >
          <ChevronRight className="h-4 w-4" />
        </span>
      </Link>
    </>
  );
}
