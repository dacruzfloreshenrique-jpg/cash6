"use client";

import { clearSubscriptions } from "@/lib/storage";
import { trackEvent } from "@/lib/analytics";

interface FooterProps {
  hasData: boolean;
  onClearComplete: () => void;
}

export function Footer({ hasData, onClearComplete }: FooterProps) {
  const handleClearData = () => {
    if (
      confirm(
        "Are you sure? This will permanently remove your saved subscriptions from this browser."
      )
    ) {
      clearSubscriptions();
      trackEvent("clear_data");
      onClearComplete();
    }
  };

  return (
    <footer className="mt-16 pt-8 border-t border-zinc-200">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Privacy message */}
        <div className="text-sm text-zinc-500 text-center sm:text-left">
          <p className="font-medium text-zinc-700">Your data stays yours.</p>
          <p className="text-xs mt-0.5">
            Your subscription data is stored locally in your browser and isn't sent to a server.
          </p>
        </div>

        {/* Clear data button */}
        {hasData && (
          <button
            onClick={handleClearData}
            className="text-sm text-zinc-400 hover:text-red-600 transition-colors"
          >
            Clear all data
          </button>
        )}
      </div>
    </footer>
  );
}
