"use client";

import { formatCurrency } from "@/lib/calculations";

interface CostOverviewProps {
  monthlyTotal: number;
  yearlyTotal: number;
  subscriptionCount: number;
}

export function CostOverview({ monthlyTotal, yearlyTotal, subscriptionCount }: CostOverviewProps) {
  return (
    <section className="bg-zinc-900 text-white rounded-2xl p-6 sm:p-8">
      <h2 className="text-sm font-medium text-zinc-400 mb-6">Your subscription cost</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Monthly */}
        <div>
          <p className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {formatCurrency(monthlyTotal)}
          </p>
          <p className="text-sm text-zinc-400 mt-1">per month</p>
        </div>

        {/* Yearly */}
        <div>
          <p className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {formatCurrency(yearlyTotal)}
          </p>
          <p className="text-sm text-zinc-400 mt-1">per year</p>
        </div>

        {/* Count */}
        <div>
          <p className="text-3xl sm:text-4xl font-semibold tracking-tight">
            {subscriptionCount}
          </p>
          <p className="text-sm text-zinc-400 mt-1">
            {subscriptionCount === 1 ? "subscription" : "subscriptions"}
          </p>
        </div>
      </div>
    </section>
  );
}
