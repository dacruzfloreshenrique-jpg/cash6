"use client";

import { formatCurrency, calculateDailyCost } from "@/lib/calculations";

interface YearlyLeakProps {
  yearlyTotal: number;
  monthlyTotal: number;
}

export function YearlyLeak({ yearlyTotal, monthlyTotal }: YearlyLeakProps) {
  const dailyCost = calculateDailyCost(yearlyTotal);

  return (
    <section className="mt-12 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-zinc-900 mb-2">Your yearly leak</h2>
      
      <div className="mt-4">
        <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900">
          {formatCurrency(yearlyTotal)}
        </p>
        
        <div className="mt-4 space-y-2 text-sm text-zinc-600">
          <p>
            That&apos;s <span className="font-medium text-zinc-900">{formatCurrency(monthlyTotal)}</span> every month.
          </p>
          <p>
            <span className="font-medium text-zinc-900">{formatCurrency(dailyCost)}</span> every day.
          </p>
        </div>

        <p className="mt-6 text-sm text-zinc-600 max-w-md">
          Small charges feel harmless. Together, they can become a serious expense.
        </p>
      </div>
    </section>
  );
}
