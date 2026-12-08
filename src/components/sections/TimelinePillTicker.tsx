'use client';

import { useEffect, useRef, useState } from 'react';

const TIMELINE_TAGS = [
  { label: 'LOCAL-FIRST ENGINE', dot: '#F0674A' },
  { label: 'OFFLINE LICENSE KEYS', dot: '#D0E2FF' },
  { label: 'SUB-15MS INDEXING', dot: '#EBAB66' },
  { label: 'VERIFIED INSTALLERS', dot: '#F4C4B8' },
];

export function TimelinePillTicker() {
  const [tagIndex, setTagIndex] = useState(0);
  const [contentWidth, setContentWidth] = useState<number | null>(null);
  const rowRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const id = setInterval(() => {
      setTagIndex((prev) => (prev + 1) % TIMELINE_TAGS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = rowRefs.current[tagIndex];
    if (el) {
      setContentWidth(el.offsetWidth);
    }
  }, [tagIndex]);

  const current = TIMELINE_TAGS[tagIndex];

  return (
    <div className="traced-pill-white relative z-10">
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
          <span>{current.label}</span>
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
  );
}
