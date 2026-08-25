"use client";

import type { Subscription } from "@/types/subscription";
import { calculateMonthlyCost, calculateYearlyCost, formatCurrency } from "@/lib/calculations";
import { CATEGORIES } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

interface SubscriptionCardProps {
  subscription: Subscription;
  onEdit: (subscription: Subscription) => void;
  onRemove: (id: string) => void;
}

export function SubscriptionCard({ subscription, onEdit, onRemove }: SubscriptionCardProps) {
  const monthlyCost = calculateMonthlyCost(subscription);
  const yearlyCost = calculateYearlyCost(subscription);
  const isFree = subscription.price === 0;

  const categoryLabel = CATEGORIES.find((c) => c.value === subscription.category)?.label || "Other";

  const handleRemove = () => {
    if (confirm("Are you sure you want to remove this subscription?")) {
      onRemove(subscription.id);
      trackEvent("subscription_removed");
    }
  };

  return (
    <div className="bg-white border border-zinc-200 rounded-xl p-4 hover:border-zinc-300 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-zinc-900 truncate">{subscription.name}</h3>
          <p className="text-sm text-zinc-500 mt-0.5">{categoryLabel}</p>
          
          <div className="mt-3 space-y-1">
            <p className="text-sm text-zinc-700">
              {isFree ? (
                <span className="text-emerald-600 font-medium">Free</span>
              ) : (
                <>
                  <span className="font-medium">{formatCurrency(monthlyCost)}</span>
                  {" / month"}
                </>
              )}
            </p>
            {!isFree && (
              <p className="text-xs text-zinc-500">
                {formatCurrency(yearlyCost)} / year
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => {
              onEdit(subscription);
              trackEvent("subscription_edited");
            }}
            className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
            aria-label={`Edit ${subscription.name}`}
          >
            Edit
          </button>
          <button
            onClick={handleRemove}
            className="text-sm text-red-600 hover:text-red-700 transition-colors"
            aria-label={`Remove ${subscription.name}`}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
