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

    const onMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * -2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    return () => {
      if (typeof idleId === 'number' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId as ReturnType<typeof setTimeout>);
      }
      observer?.disconnect();
      window.removeEventListener('mousemove', onMove);
    };
  }, [reduced]);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-[2%] top-[10%] h-[32rem] w-[32rem] rounded-full opacity-70"
          style={{
            background: 'radial-gradient(circle, rgba(var(--primary-rgb) / 0.12) 0%, transparent 66%)',
          }}
        />
        <div
          className="absolute right-[16%] bottom-[4%] h-[26rem] w-[26rem] rounded-full opacity-60"
          style={{
            background: 'radial-gradient(circle, rgba(var(--secondary-rgb) / 0.10) 0%, transparent 68%)',
          }}
        />

        {!reduced && mountCanvas && (
          <div className="absolute inset-0 hidden opacity-90 md:block">
            <HeroSeedCanvas mouseRef={mouseRef} active={inView} />
          </div>
        )}
      </div>
    </div>
  );
}
