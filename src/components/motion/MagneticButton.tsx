'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

export function MagneticButton({
  children,
  variant = 'primary',
  className = '',
  onClick,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setPos({ x: relX, y: relY });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!reduced && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    }
    onClick?.(e);
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-primary text-primary-fg font-semibold shadow-[0_0_30px_rgba(16,245,160,0.28)] hover:shadow-[0_0_42px_rgba(16,245,160,0.45)]'
      : variant === 'secondary'
      ? 'glass-panel text-fg border border-border hover:border-primary/50'
      : 'text-fg hover:bg-surface-2';

  return (
    <motion.button
      ref={ref}
      type={rest.type ?? 'button'}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 20, mass: 0.4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm transition-colors focus-visible:outline-none ${baseStyles} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-white/30"
          style={{ left: r.x, top: r.y, animationDuration: '550ms', animationIterationCount: 1 }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
