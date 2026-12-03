'use client';

import { useEffect, useRef, useState } from 'react';
import { Sprout, Sun, PackageCheck, Rocket } from 'lucide-react';
import { FARM_STAGES } from '@/lib/apps-data';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const ICONS = [Sprout, Sun, PackageCheck, Rocket];

export function FarmScrollStory() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    let ticking = false;
    const updateFromScroll = () => {
      ticking = false;
      const el = trackRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(scrollable, Math.max(0, -rect.top));
      const p = Math.max(0.08, passed / scrollable);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
      const nextIndex = Math.min(3, Math.floor(p * 3.99));
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reduced]);

  const current = FARM_STAGES[activeIndex];

  return (
    <section
      ref={trackRef}
      aria-labelledby="farm-story-heading"
      className="relative py-20 lg:min-h-[200vh] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:sticky lg:top-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-primary">
              [ Cultivation Pipeline ]
            </span>
            <h2
              id="farm-story-heading"
              className="mt-3 font-display text-fluid-2xl font-extrabold text-fg"
            >
              How the Coralqod farm works
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Every application on this website passes through four disciplined cultivation stages
            before a single license key goes on sale.
          </p>
        </div>

        {/* Scrubbed progress rail */}
        <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-surface-2">
          <div
            ref={progressBarRef}
            className="h-full origin-left rounded-full bg-gradient-to-r from-primary via-secondary to-accent transition-transform duration-150 will-change-transform"
            style={{ transform: 'scaleX(0.25)' }}
          />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {FARM_STAGES.map((stage, idx) => {
              const Icon = ICONS[idx];
              const isActive = activeIndex === idx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => {
                    activeIndexRef.current = idx;
                    setActiveIndex(idx);
                    if (progressBarRef.current) {
                      progressBarRef.current.style.transform = `scaleX(${(idx + 1) / 4})`;
                    }
                  }}
                  className={`group rounded-3xl border p-5 text-left transition-colors ${
                    isActive
                      ? 'border-primary/60 bg-surface shadow-[0_0_28px_rgba(240,103,74,0.12)]'
                      : 'border-border bg-surface/55 hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: `${stage.color}20`, color: stage.color }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-muted">{stage.step}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-fg">{stage.phase}</h3>
                  <p className="mt-1 text-xs font-medium text-primary">{stage.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{stage.description}</p>
                </button>
              );
            })}
          </div>

          <div className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">
                  Stage {current.step} · Active Preview
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: current.color }}
                />
              </div>
              <h3 className="mt-5 font-display text-3xl font-extrabold text-fg">
                {current.phase}
              </h3>
              <p className="mt-2 text-sm font-medium text-secondary">{current.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{current.description}</p>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-bg/70 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Stage Benchmark
              </p>
              <p className="mt-1 font-display text-lg font-bold text-primary">{current.metric}</p>
              <div className="mt-4 flex gap-2">
                {FARM_STAGES.map((s, idx) => (
                  <span
                    key={s.step}
                    className="h-1.5 flex-1 rounded-full transition-colors"
                    style={{
                      backgroundColor: idx <= activeIndex ? current.color : 'rgba(142,168,166,0.2)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
