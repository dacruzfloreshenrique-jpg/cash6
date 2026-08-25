export type BillingCycle = "monthly" | "yearly";

export type SubscriptionCategory =
  | "entertainment"
  | "music"
  | "software"
  | "productivity"
  | "fitness"
  | "education"
  | "shopping"
  | "news"
  | "gaming"
  | "cloud-storage"
  | "other";

export interface Subscription {
  id: string;
  name: string;
  price: number;
  billingCycle: BillingCycle;
  category: SubscriptionCategory;
  createdAt: string;
}
