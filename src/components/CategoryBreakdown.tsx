"use client";

import type { Subscription } from "@/types/subscription";
import { calculateYearlyCost, formatCurrency, calculateCategoryTotals } from "@/lib/calculations";
import { CATEGORIES } from "@/lib/validation";

interface CategoryBreakdownProps {
  subscriptions: Subscription[];
}

export function CategoryBreakdown({ subscriptions }: CategoryBreakdownProps) {
  const categoryTotals = calculateCategoryTotals(subscriptions);
  const entries = Object.entries(categoryTotals).filter(([, value]) => value > 0);
  
  if (entries.length === 0) return null;

  // Sort by total descending
  entries.sort((a, b) => b[1] - a[1]);

  // Find max for bar scaling
  const maxTotal = Math.max(...entries.map(([, value]) => value));

  const getCategoryLabel = (value: string) => {
    return CATEGORIES.find((c) => c.value === value)?.label || 
      value.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  };

  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold text-zinc-900 mb-4">Your spending by category</h2>
      
      <div className="space-y-3">
        {entries.map(([category, total]) => {
          const barWidth = maxTotal > 0 ? (total / maxTotal) * 100 : 0;
          const label = getCategoryLabel(category);

          return (
            <div key={category} className="relative">
              {/* Bar background */}
              <div className="absolute inset-0 bg-zinc-100 rounded-lg" />
              
              {/* Bar fill */}
              <div
                className="absolute inset-y-0 left-0 bg-zinc-800 rounded-lg transition-all duration-500"
                style={{ width: `${barWidth}%` }}
              />
              
              {/* Content */}
              <div className="relative flex items-center justify-between p-3">
                <span className="text-sm font-medium text-white">{label}</span>
                <span className="text-sm font-medium text-white">
                  {formatCurrency(total)} / year
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
