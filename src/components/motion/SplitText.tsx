'use client';

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  delay?: number;
  by?: 'word' | 'char';
}

export function SplitText({
  text,
  className = '',
  as: Tag = 'h1',
  delay = 0,
}: SplitTextProps) {
  const reduced = useReducedMotion();

  // Render hero h1 immediately with zero per-word IntersectionObservers for fast LCP
  if (reduced || Tag === 'h1') {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tag className={className}>{text}</Tag>
    </motion.div>
  );
}
