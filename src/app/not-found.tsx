'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function NotFoundPage() {
  const reduced = useReducedMotion();

  return (
    <div className="relative flex min-h-[78vh] items-center justify-center overflow-hidden px-4 py-20">
      <div className="editorial-grid pointer-events-none absolute inset-0 opacity-45" />
      <div className="organic-mesh pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 max-w-xl text-center">
        <motion.div
          animate={reduced ? undefined : { y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-primary/50 bg-primary/10 font-mono text-xl font-bold text-primary shadow-[0_0_50px_rgba(16,245,160,0.22)]"
        >
          404
        </motion.div>

        <p className="mt-7 font-mono text-xs uppercase tracking-widest text-secondary">
          [ UNPLANTED COORDINATE ]
        </p>
        <h1 className="mt-3 font-display text-fluid-2xl font-extrabold text-fg">
          This seed hasn&apos;t sprouted yet.
        </h1>
        <p className="mt-3 text-sm text-muted">
          The route you requested drifted outside the Coralqod reef. Return to the main showcase
          or browse harvested applications.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-primary-fg"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/apps"
            className="rounded-full border border-border bg-surface px-6 py-3 font-mono text-xs uppercase tracking-widest text-fg hover:border-primary"
          >
            Explore Index
          </Link>
        </div>
      </div>
    </div>
  );
}
