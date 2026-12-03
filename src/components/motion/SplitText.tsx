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
  by = 'word',
}: SplitTextProps) {
  const reduced = useReducedMotion();

  // Keep h1 immediately visible on first paint for fast LCP while still animating subtle rise
  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const tokens = by === 'char' ? text.split('') : text.split(' ');
  const isHero = Tag === 'h1';

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, idx) => (
        <span
          key={`${token}-${idx}`}
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={isHero ? { y: 18, opacity: 1 } : { y: '100%', opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: delay + idx * (by === 'char' ? 0.012 : 0.032),
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {token}
            {by === 'word' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
