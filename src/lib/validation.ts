import type { Subscription, SubscriptionCategory } from "@/types/subscription";

export interface SubscriptionFormData {
  name: string;
  price: string;
  billingCycle: "monthly" | "yearly";
  category: SubscriptionCategory;
}

export function validateSubscriptionForm(
  data: SubscriptionFormData
): Record<string, string> {
  const errors: Record<string, string> = {};

  // Name validation
  if (!data.name.trim()) {
    errors.name = "Add a subscription name.";
  } else if (data.name.trim().length > 60) {
    errors.name = "Name must be 60 characters or less.";
  }

  // Price validation
  const priceValue = parseFloat(data.price);
  if (isNaN(priceValue)) {
    errors.price = "Enter a valid price.";
  } else if (priceValue < 0) {
    errors.price = "Price can't be negative.";
  } else if (priceValue > 99999.99) {
    errors.price = "Maximum price is $99,999.99.";
  }

  return errors;
}

export function parsePrice(priceString: string): number | null {
  const value = parseFloat(priceString);
  if (isNaN(value) || value < 0) {
    return null;
  }
  // Round to 2 decimal places
  return Math.round(value * 100) / 100;
}

export const CATEGORIES: { value: SubscriptionCategory; label: string }[] = [
  { value: "entertainment", label: "Entertainment" },
  { value: "music", label: "Music" },
  { value: "software", label: "Software" },
  { value: "productivity", label: "Productivity" },
  { value: "fitness", label: "Fitness" },
  { value: "education", label: "Education" },
  { value: "shopping", label: "Shopping" },
  { value: "news", label: "News" },
  { value: "gaming", label: "Gaming" },
  { value: "cloud-storage", label: "Cloud Storage" },
  { value: "other", label: "Other" },
];

export const BILLING_CYCLES: { value: "monthly" | "yearly"; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];
