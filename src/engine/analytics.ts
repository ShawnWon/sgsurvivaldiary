declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type FunnelEventName =
  | 'loader_dismissed'
  | 'welcome_dismissed'
  | 'story_inspected'
  | 'game_started'
  | 'game_resumed';

/**
 * Fires a lightweight GA4 funnel event via `window.gtag`.
 * Safe no-op in SSR/test environments or when analytics is blocked.
 */
export function trackFunnelEvent(
  eventName: FunnelEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  } catch {
    // Ignore analytics errors
  }
}
