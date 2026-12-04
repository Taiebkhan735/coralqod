'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function StudioHud() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!showTop) return null;

  return (
    <div className="fixed bottom-4 right-4 z-30 hidden md:block">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Go back to top"
        className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wider text-fg transition-colors hover:border-primary/50 hover:text-primary"
      >
        <span>Top</span>
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
