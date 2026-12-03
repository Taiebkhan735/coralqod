'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type CursorMode = 'default' | 'hover' | 'view' | 'drag';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [label, setLabel] = useState('');

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 26, stiffness: 380, mass: 0.35 });
  const smoothY = useSpring(y, { damping: 26, stiffness: 380, mass: 0.35 });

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
      setVisible(true);
      x.set(e.clientX);
      y.set(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const cursorType = target?.getAttribute('data-cursor') as CursorMode | null;
      const cursorLabel = target?.getAttribute('data-cursor-label') || '';

      if (cursorType) {
        setMode(cursorType);
        setLabel(cursorLabel);
      } else if ((e.target as HTMLElement | null)?.closest('a, button, [role="button"]')) {
        setMode('hover');
        setLabel('');
      } else {
        setMode('default');
        setLabel('');
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [x, y]);

  if (!enabled) return null;

  const size = mode === 'view' || mode === 'drag' ? 84 : mode === 'hover' ? 38 : 16;
  const isExpanded = mode === 'view' || mode === 'drag';

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border-2 border-primary font-mono text-[10px] font-bold uppercase tracking-widest text-primary shadow-[0_0_0_1.5px_var(--bg)] backdrop-blur-sm transition-opacity duration-150 ${
        isExpanded ? 'bg-surface/90' : 'bg-primary/20'
      } ${visible ? 'opacity-100' : 'opacity-0'}`}
      style={{
        x: reducedMotion ? x : smoothX,
        y: reducedMotion ? y : smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{ width: size, height: size }}
      transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 28 }}
    >
      {isExpanded ? (
        <span className="text-[10px] font-bold tracking-widest text-primary">
          {label || (mode === 'drag' ? 'DRAG' : 'CASE')}
        </span>
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-primary ring-1 ring-bg" />
      )}
    </motion.div>
  );
}
