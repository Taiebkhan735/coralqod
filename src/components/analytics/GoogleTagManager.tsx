'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtmLoaded?: boolean;
  }
}

export function GoogleTagManager({ gtmId }: { gtmId: string }) {
  useEffect(() => {
    if (window.gtmLoaded) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = () => {
      if (window.gtmLoaded) return;
      window.gtmLoaded = true;
      cleanup();

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

      const gtag = (...args: unknown[]) => {
        window.dataLayer?.push(args);
      };
      (window as { gtag?: typeof gtag }).gtag = (window as { gtag?: typeof gtag }).gtag || gtag;
      gtag('js', new Date());

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(script);
    };

    const events: (keyof WindowEventMap)[] = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    const cleanup = () => {
      if (timer) clearTimeout(timer);
      events.forEach((ev) => window.removeEventListener(ev, load));
    };

    events.forEach((ev) => window.addEventListener(ev, load, { once: true, passive: true }));
    timer = setTimeout(load, 4000);

    return cleanup;
  }, [gtmId]);

  return null;
}
