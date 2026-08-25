"use client";

import type { Subscription } from "@/types/subscription";
import { SubscriptionCard } from "./SubscriptionCard";

interface SubscriptionListProps {
  subscriptions: Subscription[];
  onAddMore: () => void;
  onEdit: (subscription: Subscription) => void;
  onRemove: (id: string) => void;
}

export function SubscriptionList({
  subscriptions,
  onAddMore,
  onEdit,
  onRemove,
}: SubscriptionListProps) {
  if (subscriptions.length === 0) {
    return null;
  }

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-zinc-900">Your subscriptions</h2>
        <button
          onClick={onAddMore}
          className="text-sm font-medium text-zinc-900 hover:text-zinc-700 transition-colors"
        >
          + Add another subscription
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {subscriptions.map((subscription) => (
          <SubscriptionCard
            key={subscription.id}
            subscription={subscription}
            onEdit={onEdit}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
}
