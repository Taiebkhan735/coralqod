'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';
import { useSound } from '@/components/providers/SoundProvider';

export function StudioHud() {
  const { enabled, toggleSound } = useSound();
  const [showTop, setShowTop] = useState(false);
  const showTopRef = useRef(false);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))) : 0;
      if (pctRef.current) {
        pctRef.current.textContent = `SCROLL ${String(pct).padStart(2, '0')}%`;
      }
      const nextShowTop = pct > 12;
      if (nextShowTop !== showTopRef.current) {
        showTopRef.current = nextShowTop;
        setShowTop(nextShowTop);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed bottom-4 left-4 right-4 z-30 hidden items-center justify-between md:flex">
      <div className="pointer-events-auto glass-panel flex items-center gap-3 rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wider text-muted">
        <span className="text-primary">CORALQOD</span>
        <span className="text-border">|</span>
        <span ref={pctRef}>SCROLL 00%</span>
      </div>

      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={toggleSound}
          aria-label={enabled ? 'Mute studio audio' : 'Enable subtle UI audio'}
          className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wider text-fg transition-colors hover:border-primary/50"
        >
          {enabled ? (
            <Volume2 className="h-3.5 w-3.5 text-primary" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-muted" />
          )}
          <span>SOUND: {enabled ? 'ON' : 'OFF'}</span>
        </button>

        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Go back to top"
            className="glass-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wider text-fg transition-colors hover:border-primary/50 hover:text-primary"
          >
            <span>TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
