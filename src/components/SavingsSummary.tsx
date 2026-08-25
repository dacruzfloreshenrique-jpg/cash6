"use client";

import { formatCurrency, calculateDailyCost } from "@/lib/calculations";
import { trackEvent } from "@/lib/analytics";

interface SavingsSummaryProps {
  monthlyTotal: number;
  yearlyTotal: number;
  subscriptionCount: number;
  savingsYearly?: number;
}

export function SavingsSummary({
  monthlyTotal,
  yearlyTotal,
  subscriptionCount,
  savingsYearly,
}: SavingsSummaryProps) {
  const dailyTotal = calculateDailyCost(yearlyTotal);

  const handleShare = async () => {
    const shareText = `I found my subscription leak. I'm spending ${formatCurrency(
      yearlyTotal
    )}/year on subscriptions. See what yours costs.`;

    trackEvent("share_clicked");

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Subscription Leak",
          text: shareText,
          url: window.location.href,
        });
        trackEvent("share_completed");
      } catch {
        // User cancelled or share failed
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(shareText);
        trackEvent("share_completed");
        alert("Copied!");
      } catch {
        // Clipboard failed
      }
    }
  };

  return (
    <section className="mt-12 bg-zinc-50 border border-zinc-200 rounded-2xl p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-zinc-900 mb-6">Your Subscription Snapshot</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {/* Monthly */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Monthly</p>
          <p className="text-xl font-semibold text-zinc-900">{formatCurrency(monthlyTotal)}</p>
        </div>

        {/* Yearly */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Yearly</p>
          <p className="text-xl font-semibold text-zinc-900">{formatCurrency(yearlyTotal)}</p>
        </div>

        {/* Daily */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Daily</p>
          <p className="text-xl font-semibold text-zinc-900">{formatCurrency(dailyTotal)}</p>
        </div>

        {/* Subscriptions */}
        <div>
          <p className="text-xs text-zinc-500 uppercase tracking-wide mb-1">Subscriptions</p>
          <p className="text-xl font-semibold text-zinc-900">{subscriptionCount}</p>
        </div>
      </div>

      {/* Potential savings */}
      {savingsYearly !== undefined && savingsYearly > 0 && (
        <div className="mt-6 pt-6 border-t border-zinc-200">
          <p className="text-sm text-zinc-600 mb-1">Potential savings</p>
          <p className="text-2xl font-semibold text-emerald-600">
            {formatCurrency(savingsYearly)} / year
          </p>
        </div>
      )}

      {/* Share button */}
      <div className="mt-6 pt-6 border-t border-zinc-200">
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          Share my results
        </button>
      </div>
    </section>
  );
}
