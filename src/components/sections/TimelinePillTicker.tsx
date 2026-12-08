'use client';

import { useEffect, useState } from 'react';

const TIMELINE_TAGS = [
  'LOCAL-FIRST ENGINE',
  'OFFLINE LICENSE KEYS',
  'SUB-15MS INDEXING',
];

export function TimelinePillTicker() {
  const [tagIndex, setTagIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTagIndex((prev) => (prev + 1) % TIMELINE_TAGS.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="traced-pill-white relative z-10">
      <span className="h-2.5 w-2.5 rounded-full bg-[#F0674A]" aria-hidden="true" />
      <span>{TIMELINE_TAGS[tagIndex]}</span>
    </div>
  );
}
