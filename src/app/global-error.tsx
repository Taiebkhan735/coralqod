'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    const msg = `${error?.name || ''} ${error?.message || ''}`;
    if (
      msg.includes('ChunkLoadError') ||
      msg.includes('Loading chunk') ||
      msg.includes('Failed to fetch dynamically imported module')
    ) {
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
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#0b1020] px-4 text-center text-white">
        <div className="max-w-md space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F0674A]">
            CORALQOD · REFRESH REQUIRED
          </p>
          <h1 className="text-2xl font-bold">Please reload the page</h1>
          <p className="text-sm text-slate-300">
            A new version of CoralQod was published while your tab was open.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-full bg-[#F0674A] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
          >
            Reload Now
          </button>
        </div>
      </body>
    </html>
  );
}
