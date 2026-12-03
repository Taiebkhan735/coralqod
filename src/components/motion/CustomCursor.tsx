'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type CursorMode = 'default' | 'hover' | 'view' | 'drag';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const labelRef = useRef('');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 28, stiffness: 450, mass: 0.25 });
  const smoothY = useSpring(y, { damping: 28, stiffness: 450, mass: 0.25 });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      setEnabled(false);
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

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
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = mode === 'view' || mode === 'drag' ? 76 : mode === 'hover' ? 36 : 16;
  const isExpanded = mode === 'view' || mode === 'drag';

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border-2 border-primary font-mono text-xs font-bold uppercase tracking-widest text-primary shadow-[0_0_0_1.5px_var(--bg)] transition-opacity duration-150 will-change-transform ${
        isExpanded ? 'bg-surface/95' : 'bg-primary/20'
      } ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        x: reducedMotion ? x : smoothX,
        y: reducedMotion ? y : smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{ width: size, height: size }}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 28 }}
    >
      {isExpanded ? (
        <span className="text-xs font-bold tracking-widest text-primary">
          {label || (mode === 'drag' ? 'DRAG' : 'CASE')}
        </span>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-primary ring-1 ring-bg" />
      )}
    </motion.div>
  );
}
