// Analytics abstraction for Subscription Leak
// Track product events without sending personal or financial data

export type AnalyticsEvent =
  | "page_view"
  | "subscription_added"
  | "subscription_edited"
  | "subscription_removed"
  | "cut_simulation_used"
  | "share_clicked"
  | "share_completed"
  | "clear_data";

export interface AnalyticsEventData {
  event: AnalyticsEvent;
  timestamp: string;
  // Optional metadata that doesn't include personal/financial info
  metadata?: Record<string, string | number | boolean>;
}

/**
 * Track an analytics event
 * This is a placeholder implementation - replace with actual analytics provider
 */
export function trackEvent(
  event: AnalyticsEvent,
  metadata?: Record<string, string | number | boolean>
): void {
  // In production, this would send to your analytics provider
  // For now, log to console in development
  const eventData: AnalyticsEventData = {
    event,
    timestamp: new Date().toISOString(),
    metadata,
  };

  if (process.env.NODE_ENV === "development") {
    console.log("[Analytics]", eventData);
  }

  // Example integration with analytics provider:
  // if (typeof window !== 'undefined' && window.gtag) {
  //   window.gtag('event', event, metadata);
  // }
}

/**
 * Track page view
 */
export function trackPageView(path: string): void {
  trackEvent("page_view", { path });
}
