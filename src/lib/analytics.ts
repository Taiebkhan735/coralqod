export type AnalyticsEventName =
  | 'view_app'
  | 'add_to_cart'
  | 'begin_checkout'
  | 'purchase'
  | 'newsletter_signup'
  | 'demo_click';

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number> }) => void;
    gtag?: (command: string, event: string, params?: Record<string, string | number>) => void;
  }
}

export function trackEvent(name: AnalyticsEventName, props?: Record<string, string | number>) {
  if (typeof window === 'undefined') return;
  try {
    window.plausible?.(name, { props });
    window.gtag?.('event', name, props);
    if (process.env.NODE_ENV === 'development') {
      console.debug('[CoralQod Analytics]', name, props ?? {});
    }
  } catch {
    // Non-blocking telemetry
  }
}
