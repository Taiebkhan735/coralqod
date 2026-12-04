'use client';

import React, { useRef } from 'react';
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

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
    const relY = (e.clientY - rect.top - rect.height / 2) * 0.2;
    ref.current.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const baseStyles =
    variant === 'primary'
      ? 'bg-primary text-primary-fg font-semibold shadow-[0_0_24px_rgba(240,103,74,0.25)] hover:shadow-[0_0_32px_rgba(240,103,74,0.4)]'
      : variant === 'secondary'
      ? 'glass-panel text-fg border border-border hover:border-primary/50'
      : 'text-fg hover:bg-surface-2';

  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm transition-[transform,box-shadow,colors] duration-200 focus-visible:outline-none ${baseStyles} ${className}`}
      {...rest}
    >
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
