import type { Subscription } from "@/types/subscription";

const STORAGE_KEY = "subscription_leak_subscriptions";

/**
 * Load subscriptions from localStorage
 */
export function loadSubscriptions(): Subscription[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }

    // Validate each subscription
    return parsed.filter((sub): sub is Subscription => {
      return (
        typeof sub.id === "string" &&
        typeof sub.name === "string" &&
        typeof sub.price === "number" &&
        (sub.billingCycle === "monthly" || sub.billingCycle === "yearly") &&
        typeof sub.category === "string" &&
        typeof sub.createdAt === "string"
      );
    });
  } catch {
    return [];
  }
}

/**
 * Save subscriptions to localStorage
 */
export function saveSubscriptions(subscriptions: Subscription[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
  } catch {
    // localStorage unavailable or full
    console.warn("Failed to save subscriptions to localStorage");
  }
}

/**
 * Clear all subscriptions from localStorage
 */
export function clearSubscriptions(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    console.warn("Failed to clear subscriptions from localStorage");
  }
}
