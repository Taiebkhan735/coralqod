'use client';

import { CheckCircle2, Sparkles, Terminal } from 'lucide-react';
import type { CoralApp } from '@/lib/apps-data';

export function DevicePreview({ app }: { app: CoralApp }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-2xl">
      {/* Device window bar */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-secondary/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
        </div>
        <div className="rounded-full border border-border bg-surface-2 px-3 py-0.5 font-mono text-xs text-muted">
          coralqod://preview/{app.slug} · v{app.latestVersion}
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider"
          style={{ backgroundColor: `${app.accentColor}20`, color: app.accentColor }}
        >
          {app.growthStage}
        </span>
      </div>

      {/* Simulated UI interior */}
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
            {app.previewMetrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between rounded-xl bg-bg/50 px-3 py-2"
              >
                <div>
                  <p className="text-xs text-muted">{m.label}</p>
                  <p className="font-display text-sm font-bold text-fg">{m.value}</p>
                </div>
                <span className="text-xs font-medium" style={{ color: app.accentColor }}>
                  {m.trend}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-border bg-bg/70 p-5 md:col-span-8">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
              <Terminal className="h-3.5 w-3.5 text-secondary" />
              Live Pipeline Pulse
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              60fps Local Engine
            </span>
          </div>

          {/* Static GPU-free bar visualization */}
          <div className="my-6 flex h-28 items-end gap-2">
            {[42, 68, 54, 88, 76, 95, 62, 84, 71, 92, 66, 80].map((height, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-lg transition-transform duration-300 hover:scale-y-105"
                style={{
                  background: `linear-gradient(180deg, ${app.accentColor}, ${app.secondaryColor}40)`,
                  height: `${height}%`,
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
