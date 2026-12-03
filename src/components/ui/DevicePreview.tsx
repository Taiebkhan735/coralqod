'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import type { CoralApp } from '@/lib/apps-data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function DevicePreview({ app }: { app: CoralApp }) {
  const reduced = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-2xl">
      {/* Device window bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
        </div>
        <div className="rounded-full border border-border bg-surface-2 px-3 py-0.5 text-[11px] font-mono text-muted">
          coralqod://preview/{app.slug} · v{app.latestVersion}
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{ backgroundColor: `${app.accentColor}20`, color: app.accentColor }}
        >
          {app.growthStage}
        </span>
      </div>

      {/* Animated simulated UI interior */}
      <div className="relative grid gap-4 p-5 md:grid-cols-12">
        <div className="space-y-3 md:col-span-4">
          <div className="rounded-2xl border border-border bg-surface-2/80 p-4">
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Active Workspace
            </div>
            <p className="mt-1 font-display text-lg font-bold text-fg">{app.name}</p>
            <p className="mt-1 text-xs text-muted">{app.category}</p>
          </div>

          <div className="space-y-2 rounded-2xl border border-border bg-surface-2/60 p-4">
            {app.previewMetrics.map((m, idx) => (
              <motion.div
                key={m.label}
                initial={reduced ? false : { opacity: 0.7, x: -4 }}
                animate={reduced ? undefined : { opacity: [0.75, 1, 0.75], x: [0, 3, 0] }}
                transition={{ duration: 3.6, delay: idx * 0.5, repeat: Infinity }}
                className="flex items-center justify-between rounded-xl bg-bg/50 px-3 py-2"
              >
                <div>
                  <p className="text-[11px] text-muted">{m.label}</p>
                  <p className="font-display text-sm font-bold text-fg">{m.value}</p>
                </div>
                <span className="text-[11px] font-medium" style={{ color: app.accentColor }}>
                  {m.trend}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-border bg-bg/70 p-5 md:col-span-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-mono text-muted">
              <Terminal className="h-3.5 w-3.5 text-secondary" />
              Live Pipeline Pulse
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-primary">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              60fps Local Engine
            </span>
          </div>

          {/* Animated organic-tech wave bars */}
          <div className="my-6 flex h-28 items-end gap-2">
            {[42, 68, 54, 88, 76, 95, 62, 84, 71, 92, 66, 80].map((height, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t-lg"
                style={{
                  background: `linear-gradient(180deg, ${app.accentColor}, ${app.secondaryColor}40)`,
                  height: `${height}%`,
                }}
                animate={
                  reduced
                    ? undefined
                    : {
                        scaleY: [0.82, 1.06, 0.88],
                      }
                }
                transition={{
                  duration: 2.2,
                  delay: i * 0.12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 text-fg">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Checksum verified · Ready for instant harvest
            </span>
            <span>{app.platforms.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
