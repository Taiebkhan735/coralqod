'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const HeroSeedCanvas = dynamic(() => import('./HeroSeedCanvas'), {
  ssr: false,
  loading: () => null,
});

export function HeroSeedScene() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mountCanvas, setMountCanvas] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduced) return;

    // Defer lightweight WebGL canvas until idle (and skip heavy GPU work on narrow phones)
    const isTabletOrDesktop = window.matchMedia('(min-width: 640px)').matches;
    let idleId: number | ReturnType<typeof setTimeout> | undefined;
    if (isTabletOrDesktop) {
      idleId =
        'requestIdleCallback' in window
          ? window.requestIdleCallback(() => setMountCanvas(true), { timeout: 900 })
          : setTimeout(() => setMountCanvas(true), 250);
    }

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => setInView(entry.isIntersecting),
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * -2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      if (idleId !== undefined) {
        if (typeof idleId === 'number' && 'cancelIdleCallback' in window) {
          window.cancelIdleCallback(idleId);
        } else {
          clearTimeout(idleId as ReturnType<typeof setTimeout>);
        }
      }
      observer?.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="editorial-grid absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_85%_80%_at_55%_45%,black_35%,transparent_100%)]" />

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

        {/* Lightweight zero-JS visual orb fallback on narrow mobile */}
        <div
          className="absolute -right-16 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full opacity-85 sm:hidden"
          style={{
            background:
              'radial-gradient(circle at 35% 35%, rgba(240,103,74,0.85), rgba(58,63,92,0.75) 65%, transparent 72%)',
          }}
        />

        {!reduced && mountCanvas && (
          <div className="absolute inset-0 hidden opacity-95 sm:block">
            <HeroSeedCanvas mouseRef={mouseRef} active={inView} />
          </div>
        )}
      </div>
    </div>
  );
}
