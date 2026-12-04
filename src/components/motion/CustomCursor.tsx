'use client';

import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type CursorMode = 'default' | 'hover' | 'view' | 'drag';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100, tx: -100, ty: -100 });
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const labelRef = useRef('');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      setEnabled(false);
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    let rafId = 0;
    let activated = false;
    const tick = () => {
      const p = posRef.current;
      if (reducedMotion) {
        p.x = p.tx;
        p.y = p.ty;
      } else {
        p.x += (p.tx - p.x) * 0.28;
        p.y += (p.ty - p.y) * 0.28;
      }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (Math.abs(p.tx - p.x) > 0.2 || Math.abs(p.ty - p.y) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: MouseEvent) => {
      if (!activated) {
        activated = true;
        setEnabled(true);
        document.documentElement.classList.add('custom-cursor-active');
      }
      posRef.current.tx = e.clientX;
      posRef.current.ty = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const el = e.target as HTMLElement | null;
      const target = el?.closest('[data-cursor]');
      const nextMode: CursorMode =
        (target?.getAttribute('data-cursor') as CursorMode | null) ||
        (el?.closest('a, button, [role="button"]') ? 'hover' : 'default');
      const nextLabel = target?.getAttribute('data-cursor-label') || '';

      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
    };

    const onLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [reducedMotion]);

  if (!enabled) return null;

  const size = mode === 'view' || mode === 'drag' ? 76 : mode === 'hover' ? 36 : 16;
  const isExpanded = mode === 'view' || mode === 'drag';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border-2 border-primary font-mono text-xs font-bold uppercase tracking-widest text-primary shadow-[0_0_0_1.5px_var(--bg)] transition-[width,height,opacity] duration-150 will-change-transform ${
        isExpanded ? 'bg-surface/95' : 'bg-primary/20'
      } ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{ width: size, height: size }}
    >
      {isExpanded ? (
        <span className="text-xs font-bold tracking-widest text-primary">
          {label || (mode === 'drag' ? 'DRAG' : 'CASE')}
        </span>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-primary ring-1 ring-bg" />
      )}
    </div>
  );
}
