'use client';

import React, { useEffect } from 'react';
import { SessionProvider } from 'next-auth/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;
    const isDesktop = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    if (!isDesktop) return;

    let rafId = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null = null;
    let cancelled = false;

    const initLenis = async () => {
      const { default: Lenis } = await import('lenis');
      if (cancelled) return;
      const lenis = new Lenis({
        duration: 0.95,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisInstance = lenis;

      const loop = (time: number) => {
        if (cancelled) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    };

    const idleId =
      'requestIdleCallback' in window
        ? window.requestIdleCallback(() => void initLenis(), { timeout: 600 })
        : setTimeout(() => void initLenis(), 200);

    return () => {
      cancelled = true;
      if (typeof idleId === 'number' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId as ReturnType<typeof setTimeout>);
      }
      if (rafId) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, [reducedMotion]);

  return (
    <SessionProvider refetchOnWindowFocus={false} refetchInterval={0}>
      {children}
    </SessionProvider>
  );
}
