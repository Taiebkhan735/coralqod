'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { CORAL_APPS, formatPrice, type CoralApp } from '@/lib/apps-data';
import { useCart } from '@/components/providers/CartProvider';
import { useSound } from '@/components/providers/SoundProvider';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HeroSeedCanvas = dynamic(() => import('./HeroSeedCanvas'), {
  ssr: false,
  loading: () => null,
});

const HERO_NODE_LAYOUT = [
  {
    idx: '01',
    slug: 'seedline',
    shortMeta: 'LOCAL AI',
    position: 'top-[16%] right-8 xl:right-[6%]',
    floatOffset: [-6, 6],
    floatDuration: 4.8,
    parallaxScale: 0.55,
  },
  {
    idx: '02',
    slug: 'canopy',
    shortMeta: 'TELEMETRY',
    position: 'top-[43%] right-4 xl:right-[3%]',
    floatOffset: [7, -5],
    floatDuration: 5.4,
    parallaxScale: 0.85,
  },
  {
    idx: '03',
    slug: 'sproutflow',
    shortMeta: 'WORKFLOWS',
    position: 'bottom-[15%] right-10 xl:right-[10%]',
    floatOffset: [-5, 7],
    floatDuration: 5.1,
    parallaxScale: 1.1,
  },
] as const;

type HeroProductNode = (typeof HERO_NODE_LAYOUT)[number] & { app: CoralApp };

export function HeroSeedScene() {
  const reduced = useReducedMotion();
  const { addItem } = useCart();
  const { playTone } = useSound();
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitalLayerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mountCanvas, setMountCanvas] = useState(false);
  const [inView, setInView] = useState(true);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const productNodes: HeroProductNode[] = HERO_NODE_LAYOUT.map((node) => {
    const app = CORAL_APPS.find((item) => item.slug === node.slug);
    return app ? { ...node, app } : null;
  }).filter((n): n is HeroProductNode => n !== null);

  useEffect(() => {
    if (reduced) return;

    // Defer WebGL chunk loading until after first paint / browser idle
    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => setMountCanvas(true), { timeout: 500 })
        : setTimeout(() => setMountCanvas(true), 120);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * -2;
      mouseRef.current = { x: nx, y: ny };
      if (!rafId && orbitalLayerRef.current) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          if (orbitalLayerRef.current) {
            orbitalLayerRef.current.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * -8).toFixed(1)}px, 0)`;
          }
        });
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (typeof idleId === 'number' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId as ReturnType<typeof setTimeout>);
      }
      observer?.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced]);

  const handleQuickAdd = (app: CoralApp) => {
    playTone(660, 0.08);
    addItem({
      slug: app.slug,
      name: app.name,
      tagline: app.tagline,
      priceCents: app.priceCents,
      accentColor: app.accentColor,
      tier: 'standard',
    });
  };

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Decorative WebGL, Grid & Aurora Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="editorial-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_80%_at_55%_45%,black_35%,transparent_100%)]" />

        {/* Lightweight CSS radial atmospheric wash (zero GPU blur filter cost) */}
        <div
          className="absolute -left-24 -top-24 h-[30rem] w-[30rem] rounded-full opacity-80"
          style={{
            background: 'radial-gradient(circle, rgba(var(--primary-rgb) / 0.14) 0%, transparent 68%)',
          }}
        />
        <div
          className="absolute right-[-6%] top-[16%] h-[30rem] w-[30rem] rounded-full opacity-80"
          style={{
            background: 'radial-gradient(circle, rgba(var(--secondary-rgb) / 0.14) 0%, transparent 68%)',
          }}
        />

        {/* Custom GLSL WebGL Seed Core (idle-mounted, auto-paused offscreen) */}
        {!reduced && mountCanvas && (
          <div className="absolute inset-0 opacity-95">
            <HeroSeedCanvas mouseRef={mouseRef} active={inView} />
          </div>
        )}
      </div>

      {/* Interactive Animated Product Nodes (Desktop Orbital Layer) */}
      <div
        ref={orbitalLayerRef}
        className="hidden will-change-transform lg:block"
        aria-label="Featured Coralqod Products"
      >
        {productNodes.map((node, index) => {
          const isHovered = activeSlug === node.app.slug;
          return (
            <motion.div
              key={node.app.slug}
              initial={reduced ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: isHovered ? 1.03 : 1,
                y: 0,
              }}
              transition={{
                opacity: { duration: 0.35, delay: 0.06 + index * 0.06 },
                scale: { type: 'spring', stiffness: 360, damping: 26 },
                y: { duration: 0.35, delay: 0.06 + index * 0.06 },
              }}
              onMouseEnter={() => {
                setActiveSlug(node.app.slug);
                playTone(520 + index * 55, 0.05);
              }}
              onMouseLeave={() => setActiveSlug((prev) => (prev === node.app.slug ? null : prev))}
              data-cursor="view"
              data-cursor-label="OPEN"
              className={`pointer-events-auto glass-panel group absolute ${node.position} z-20 w-[285px] xl:w-[310px] rounded-2xl border shadow-[0_8px_28px_rgba(31,35,64,0.08)] transition-colors duration-200 will-change-transform ${
                isHovered
                  ? 'border-primary/80 shadow-[0_14px_40px_rgba(31,35,64,0.22)]'
                  : 'border-border hover:border-primary/50'
              }`}
              style={
                isHovered
                  ? { boxShadow: `0 12px 36px ${node.app.accentColor}26` }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3">
                <Link
                  href={`/apps/${node.app.slug}`}
                  className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none"
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                    {!reduced && (
                      <span
                        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                        style={{ backgroundColor: node.app.accentColor }}
                      />
                    )}
                    <span
                      className="relative h-2 w-2 rounded-full"
                      style={{ backgroundColor: node.app.accentColor }}
                    />
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="font-mono text-xs font-semibold"
                        style={{ color: node.app.accentColor }}
                      >
                        [{node.idx}]
                      </span>
                      <p className="truncate font-display text-sm font-bold text-fg transition-colors group-hover:text-primary">
                        {node.app.name}
                      </p>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100" />
                    </div>
                    <p className="truncate font-mono text-xs tracking-wider text-muted">
                      {node.shortMeta} · v{node.app.latestVersion}
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => handleQuickAdd(node.app)}
                  aria-label={`Add ${node.app.name} to basket (${formatPrice(node.app.priceCents)})`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-1 font-mono text-xs font-bold text-fg transition-colors hover:border-primary hover:bg-primary hover:text-primary-fg"
                >
                  <span>{formatPrice(node.app.priceCents)}</span>
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              <AnimatePresence initial={false}>
                {isHovered && (
                  <motion.div
                    initial={reduced ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={reduced ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-border/80"
                  >
                    <Link
                      href={`/apps/${node.app.slug}`}
                      className="block px-4 py-2.5 text-xs leading-snug text-muted transition-colors hover:text-fg"
                    >
                      {node.app.tagline}
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
