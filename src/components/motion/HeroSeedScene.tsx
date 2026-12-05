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
  const [canvasReady, setCanvasReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia('(min-width: 640px)').matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const events: (keyof WindowEventMap)[] = ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchstart'];
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, activate));
    };
    const activate = () => {
      cleanup();
      setMountCanvas(true);
    };

    events.forEach((ev) => window.addEventListener(ev, activate, { once: true, passive: true }));
    timer = setTimeout(activate, 5500);

    return cleanup;
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;

    const idleId: number | ReturnType<typeof setTimeout> | undefined = undefined;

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

        {/* Lightweight zero-JS visual orb + orbital rings while WebGL loads or on narrow mobile */}
        <div
          className={`pointer-events-none absolute -right-12 top-1/2 h-64 w-64 -translate-y-1/2 transition-opacity duration-500 sm:right-[9%] sm:h-[340px] sm:w-[340px] lg:right-[11%] lg:h-[400px] lg:w-[400px] ${
            canvasReady && !reduced ? 'sm:opacity-0' : 'opacity-95'
          }`}
        >
          <div
            className="absolute inset-[16%] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 35% 35%, rgba(240,103,74,0.9), rgba(58,63,92,0.82) 64%, rgba(31,35,64,0.85) 100%)',
            }}
          />
          <svg
            viewBox="0 0 200 200"
            className="absolute inset-0 h-full w-full fill-none"
            aria-hidden="true"
          >
            <ellipse
              cx="100"
              cy="100"
              rx="88"
              ry="34"
              transform="rotate(-22 100 100)"
              stroke="rgba(240,103,74,0.42)"
              strokeWidth="1"
            />
            <ellipse
              cx="100"
              cy="100"
              rx="94"
              ry="38"
              transform="rotate(24 100 100)"
              stroke="rgba(58,63,92,0.34)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {!reduced && mountCanvas && (
          <div
            className={`absolute inset-0 hidden transition-opacity duration-500 sm:block ${
              canvasReady ? 'opacity-95' : 'opacity-0'
            }`}
          >
            <HeroSeedCanvas
              mouseRef={mouseRef}
              active={inView}
              onReady={() => setCanvasReady(true)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
