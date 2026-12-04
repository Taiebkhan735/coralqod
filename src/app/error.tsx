'use client';

import { useEffect } from 'react';

function isChunkLoadError(err: Error & { digest?: string }): boolean {
  const msg = `${err?.name || ''} ${err?.message || ''}`;
  return (
    msg.includes('ChunkLoadError') ||
    msg.includes('Loading chunk') ||
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed')
  );
}

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (isChunkLoadError(error)) {
      try {
        const key = 'coralqod_chunk_reloaded';
        if (!sessionStorage.getItem(key)) {
          sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      } catch {
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">
        [ CLIENT RECOVERY ]
      </p>
      <h2 className="mt-3 font-display text-2xl font-extrabold text-fg">
        A fresh release was just deployed.
      </h2>
      <p className="mt-2 text-sm text-muted">
        Reload to fetch the latest application bundle and continue smoothly.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-fg"
        >
          Reload Page
        </button>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-fg hover:border-primary/60"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
