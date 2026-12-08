'use client';

import { useEffect, useRef, useState } from 'react';

const TIMELINE_TAGS = [
  { label: 'LOCAL-FIRST ENGINE', dot: '#F0674A' },
  { label: 'OFFLINE LICENSE KEYS', dot: '#D0E2FF' },
  { label: 'SUB-15MS INDEXING', dot: '#EBAB66' },
  { label: 'VERIFIED INSTALLERS', dot: '#C7D2AC' },
];

const TIMELINE_BARS = [
  { w: 128, mr: 24 },
  { w: 40, mr: 148 },
  { w: 60, mr: 76 },
  { w: 126, mr: 26 },
  { w: 104, mr: 196 },
  { w: 128, mr: 28 },
  { w: 64, mr: 82 },
  { w: 96, mr: 44 },
  { w: 48, mr: 132 },
  { w: 118, mr: 32 },
  { w: 72, mr: 96 },
  { w: 140, mr: 56 },
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function TimelinePillTicker() {
  const [tagIndex, setTagIndex] = useState(0);
  const [displayText, setDisplayText] = useState(TIMELINE_TAGS[0].label);
  const [contentWidth, setContentWidth] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reducedMotionRef = useRef(false);
  const hasMountedRef = useRef(false);

  // Measure target pill width on tag change
  useEffect(() => {
    const targetRow = rowRefs.current[tagIndex];
    if (targetRow) {
      setContentWidth(targetRow.offsetWidth);
    }
  }, [tagIndex]);

  // Scramble text reveal from left to right whenever active tagIndex changes
  useEffect(() => {
    const target = TIMELINE_TAGS[tagIndex].label;
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      setDisplayText(target);
      return;
    }
    if (reducedMotionRef.current) {
      setDisplayText(target);
      return;
    }

    let rafId = 0;
    const duration = 560;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      if (progress >= 1) {
        setDisplayText(target);
        return;
      }

      const settledCount = Math.floor(progress * target.length);
      let next = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        if (i < settledCount || ch === ' ' || ch === '-') {
          next += ch;
        } else {
          const randIdx = Math.floor((now / 28 + i * 7) % SCRAMBLE_CHARS.length);
          next += SCRAMBLE_CHARS[randIdx];
        }
      }
      setDisplayText(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [tagIndex]);

  // Collision-driven tag switching + pill mask cutout matching traced.life
  useEffect(() => {
    const stripEl = stripRef.current;
    const pillEl = pillRef.current;
    const rootEl = rootRef.current;
    if (!stripEl || !pillEl || !rootEl) return;

    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let isVisible = true;
    let primed = false;
    let lastMaskLeft = -1;
    let lastMaskRight = -1;
    let lastSwitchAt = 0;
    const prevLeftMap = new WeakMap<HTMLSpanElement, number>();

    const applyMask = (pillRect: DOMRect) => {
      const stripRect = stripEl.getBoundingClientRect();
      if (!stripRect.width || !pillRect.width) return;

      const leftPct = Math.max(0, ((pillRect.left - stripRect.left + 1) / stripRect.width) * 100);
      const rightPct = Math.min(
        100,
        ((pillRect.right - stripRect.left - 1) / stripRect.width) * 100,
      );

      if (
        Math.abs(leftPct - lastMaskLeft) < 0.05 &&
        Math.abs(rightPct - lastMaskRight) < 0.05
      ) {
        return;
      }

      lastMaskLeft = leftPct;
      lastMaskRight = rightPct;
      const gradient = `linear-gradient(to right, #000 ${leftPct}%, transparent ${leftPct}%, transparent ${rightPct}%, #000 ${rightPct}%)`;
      stripEl.style.maskImage = gradient;
      stripEl.style.webkitMaskImage = gradient;
    };

    applyMask(pillEl.getBoundingClientRect());

    const step = (now: number) => {
      const pillRect = pillEl.getBoundingClientRect();
      applyMask(pillRect);

      const threshold = pillRect.right - 20;
      const bars = barRefs.current;
      let shouldAdvance = false;

      for (let i = 0; i < bars.length; i++) {
        const bar = bars[i];
        if (!bar) continue;
        const left = bar.getBoundingClientRect().left;
        const prevLeft = prevLeftMap.get(bar);

        if (primed && prevLeft !== undefined && prevLeft >= threshold && left < threshold) {
          if (now - lastSwitchAt > 450) {
            shouldAdvance = true;
          }
        }
        prevLeftMap.set(bar, left);
      }

      if (shouldAdvance) {
        lastSwitchAt = now;
        setTagIndex((prev) => (prev + 1) % TIMELINE_TAGS.length);
      }

      primed = true;
      if (isVisible && !reducedMotionRef.current) {
        rafId = requestAnimationFrame(step);
      }
    };

    const startLoop = () => {
      if (!reducedMotionRef.current && !rafId) {
        primed = false;
        rafId = requestAnimationFrame(step);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0 },
    );
    observer.observe(rootEl);

    const onResize = () => applyMask(pillEl.getBoundingClientRect());
    window.addEventListener('resize', onResize, { passive: true });
    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const current = TIMELINE_TAGS[tagIndex];

  return (
    <div ref={rootRef} className="relative z-10 w-full py-4">
      {/* Full-width sliding bar track, masked cleanly behind the pill bounds */}
      <div
        ref={stripRef}
        aria-hidden="true"
        className="ptl-line-strip pointer-events-none absolute inset-x-0 top-1/2 flex h-8 -translate-y-1/2 items-center overflow-hidden"
      >
        <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/30" />
        <div className="ptl-ticker flex w-max items-center will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex w-max items-center">
              {TIMELINE_BARS.map((bar, idx) => {
                const flatIndex = dup * TIMELINE_BARS.length + idx;
                return (
                  <span
                    key={`${dup}-${idx}`}
                    ref={(el) => {
                      barRefs.current[flatIndex] = el;
                    }}
                    className="block h-[7px] shrink-0 rounded-full bg-white/90"
                    style={{ width: `${bar.w}px`, marginRight: `${bar.mr}px` }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Hero-aligned floating pill box */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] items-center px-4 sm:px-6 lg:px-8">
        <div ref={pillRef} className="traced-pill-white">
          <div
            className="grid items-center overflow-hidden transition-[width] duration-300 ease-out"
            style={contentWidth ? { width: `${contentWidth}px` } : undefined}
          >
            <span className="col-start-1 row-start-1 flex w-max items-center gap-2.5 whitespace-nowrap">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full transition-colors duration-300"
                style={{ backgroundColor: current.dot }}
                aria-hidden="true"
              />
              <span>{displayText}</span>
            </span>

            {TIMELINE_TAGS.map((item, idx) => (
              <span
                key={item.label}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 flex w-max items-center gap-2.5 whitespace-nowrap"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
