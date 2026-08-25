"use client";

import type { Subscription } from "@/types/subscription";
import { calculateMonthlyCost, calculateYearlyCost, formatCurrency, getBiggestLeaks } from "@/lib/calculations";
import { CATEGORIES } from "@/lib/validation";

interface BiggestLeaksProps {
  subscriptions: Subscription[];
}

export function BiggestLeaks({ subscriptions }: BiggestLeaksProps) {
  const topLeaks = getBiggestLeaks(subscriptions, 5);
  
  if (topLeaks.length === 0) return null;

  // Find max yearly cost for bar scaling
  const maxYearlyCost = Math.max(...topLeaks.map((sub) => calculateYearlyCost(sub)));

  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold text-zinc-900 mb-4">Where is your money going?</h2>
      
      <div className="space-y-3">
        {topLeaks.map((subscription, index) => {
          const yearlyCost = calculateYearlyCost(subscription);
          const monthlyCost = calculateMonthlyCost(subscription);
          const barWidth = maxYearlyCost > 0 ? (yearlyCost / maxYearlyCost) * 100 : 0;
          const categoryLabel = CATEGORIES.find((c) => c.value === subscription.category)?.label || "Other";

          return (
            <div key={subscription.id} className="relative">
              {/* Bar background */}
              <div className="absolute inset-0 bg-zinc-100 rounded-lg" />
              
              {/* Bar fill */}
              <div
                className="absolute inset-y-0 left-0 bg-zinc-200 rounded-lg transition-all duration-500"
                style={{ width: `${barWidth}%` }}
              />
              
              {/* Content */}
              <div className="relative flex items-center gap-4 p-3">
                <span className="text-xs font-mono text-zinc-400 w-6">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-zinc-900 truncate">{subscription.name}</p>
                  <p className="text-xs text-zinc-500">{categoryLabel}</p>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-medium text-zinc-900">
                    {formatCurrency(monthlyCost)} / month
                  </p>
                  <p className="text-xs text-zinc-500">
                    {formatCurrency(yearlyCost)} / year
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
