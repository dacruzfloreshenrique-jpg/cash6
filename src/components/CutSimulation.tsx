"use client";

import type { Subscription } from "@/types/subscription";
import { calculateYearlyCost, formatCurrency, calculatePotentialSavings } from "@/lib/calculations";
import { CATEGORIES } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

interface CutSimulationProps {
  subscriptions: Subscription[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export function CutSimulation({ subscriptions, selectedIds, onToggle }: CutSimulationProps) {
  const savings = calculatePotentialSavings(subscriptions, selectedIds);
  const yearlyTotal = subscriptions.reduce((acc, sub) => acc + calculateYearlyCost(sub), 0);
  
  // Determine feedback message based on percentage
  const getFeedbackMessage = () => {
    if (selectedIds.length === 0) {
      return "You havenYou haven't selectedapos;t selected anything yet.";
    }
    
    const percentage = yearlyTotal > 0 ? (savings.yearly / yearlyTotal) * 100 : 0;
    
    if (percentage <= 20) {
      return "A small cut can still make a difference.";
    } else if (percentage <= 40) {
      return "That's a meaningful amount of savings.";
    } else if (percentage <= 60) {
      return "You could significantly reduce your subscription spending.";
    } else {
      return "That's a major portion of your subscription spending.";
    }
  };

  const handleToggle = (id: string) => {
    onToggle(id);
    trackEvent("cut_simulation_used", { selectedCount: selectedIds.includes(id) ? selectedIds.length - 1 : selectedIds.length + 1 });
  };

  return (
    <section className="mt-12">
      <h2 className="text-lg font-semibold text-zinc-900 mb-2">What if you cut back?</h2>
      <p className="text-sm text-zinc-600 mb-6">
        Select subscriptions you'd consider cancelling.
      </p>

      {/* Savings display */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-6">
        <h3 className="text-sm font-medium text-emerald-800 mb-2">Potential yearly savings</h3>
        <p className="text-3xl font-semibold text-emerald-900 tracking-tight">
          {formatCurrency(savings.yearly)}
        </p>
        <div className="mt-3 flex gap-4 text-sm text-emerald-700">
          <span>{formatCurrency(savings.monthly)} / month</span>
          <span>{formatCurrency(savings.daily)} / day</span>
        </div>
        <p className="mt-4 text-sm text-emerald-700">{getFeedbackMessage()}</p>
      </div>

      {/* Subscription list for selection */}
      <div className="space-y-2">
        {subscriptions.map((subscription) => {
          const isSelected = selectedIds.includes(subscription.id);
          const yearlyCost = calculateYearlyCost(subscription);
          const monthlyCost = calculateYearlyCost(subscription) / 12;
          const categoryLabel = CATEGORIES.find((c) => c.value === subscription.category)?.label || "Other";

          return (
            <button
              key={subscription.id}
              onClick={() => handleToggle(subscription.id)}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left ${
                isSelected
                  ? "bg-emerald-50 border-emerald-300 ring-2 ring-emerald-500 ring-offset-2"
                  : "bg-white border-zinc-200 hover:border-zinc-300"
              }`}
              aria-pressed={isSelected}
            >
              <div className="flex items-center gap-3">
                {/* Checkbox indicator */}
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    isSelected
                      ? "bg-emerald-600 border-emerald-600"
                      : "bg-white border-zinc-300"
                  }`}
                >
                  {isSelected && (
                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>

                <div>
                  <p className={`font-medium ${isSelected ? "text-emerald-900" : "text-zinc-900"}`}>
                    {subscription.name}
                  </p>
                  <p className={`text-sm ${isSelected ? "text-emerald-700" : "text-zinc-500"}`}>
                    {categoryLabel} · {formatCurrency(monthlyCost)} / month
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`text-sm font-medium ${isSelected ? "text-emerald-900" : "text-zinc-900"}`}>
                  {formatCurrency(yearlyCost)} / year
                </p>
                <p className={`text-xs ${isSelected ? "text-emerald-700" : "text-zinc-500"}`}>
                  {isSelected ? "Cut" : "Keep"}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
