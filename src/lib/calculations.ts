import type { Subscription } from "@/types/subscription";

/**
 * Calculate monthly cost for a single subscription
 */
export function calculateMonthlyCost(subscription: Subscription): number {
  if (subscription.billingCycle === "monthly") {
    return subscription.price;
  }
  // Yearly to monthly
  return subscription.price / 12;
}

/**
 * Calculate yearly cost for a single subscription
 */
export function calculateYearlyCost(subscription: Subscription): number {
  if (subscription.billingCycle === "yearly") {
    return subscription.price;
  }
  // Monthly to yearly
  return subscription.price * 12;
}

/**
 * Calculate daily cost from yearly cost
 */
export function calculateDailyCost(yearlyCost: number): number {
  return yearlyCost / 365;
}

/**
 * Calculate total monthly cost for all subscriptions
 */
export function calculateTotalMonthlyCost(subscriptions: Subscription[]): number {
  return subscriptions.reduce((total, sub) => total + calculateMonthlyCost(sub), 0);
}

/**
 * Calculate total yearly cost for all subscriptions
 */
export function calculateTotalYearlyCost(subscriptions: Subscription[]): number {
  return subscriptions.reduce((total, sub) => total + calculateYearlyCost(sub), 0);
}

/**
 * Calculate category totals (yearly costs grouped by category)
 */
export function calculateCategoryTotals(
  subscriptions: Subscription[]
): Record<string, number> {
  const totals: Record<string, number> = {};

  for (const sub of subscriptions) {
    const yearlyCost = calculateYearlyCost(sub);
    if (totals[sub.category]) {
      totals[sub.category] += yearlyCost;
    } else {
      totals[sub.category] = yearlyCost;
    }
  }

  return totals;
}

/**
 * Get biggest leaks (subscriptions sorted by yearly cost, descending)
 */
export function getBiggestLeaks(subscriptions: Subscription[], limit = 5): Subscription[] {
  return [...subscriptions]
    .sort((a, b) => calculateYearlyCost(b) - calculateYearlyCost(a))
    .slice(0, limit);
}

/**
 * Calculate potential savings from selected subscriptions
 */
export function calculatePotentialSavings(
  subscriptions: Subscription[],
  selectedIds: string[]
): { yearly: number; monthly: number; daily: number } {
  const selectedSubs = subscriptions.filter((sub) => selectedIds.includes(sub.id));
  const yearlySavings = selectedSubs.reduce(
    (total, sub) => total + calculateYearlyCost(sub),
    0
  );

  return {
    yearly: yearlySavings,
    monthly: yearlySavings / 12,
    daily: yearlySavings / 365,
  };
}

/**
 * Format currency with proper rounding for display
 */
export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

/**
 * Generate a unique ID for subscriptions
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
