"use client";

import { useState, useEffect } from "react";
import type { Subscription } from "@/types/subscription";
import { Header } from "@/components/Header";
import { AddSubscriptionModal } from "@/components/AddSubscriptionModal";
import { SubscriptionList } from "@/components/SubscriptionList";
import { CostOverview } from "@/components/CostOverview";
import { YearlyLeak } from "@/components/YearlyLeak";
import { BiggestLeaks } from "@/components/BiggestLeaks";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";
import { CutSimulation } from "@/components/CutSimulation";
import { SavingsSummary } from "@/components/SavingsSummary";
import { AdSlot } from "@/components/AdSlot";
import { Footer } from "@/components/Footer";
import {
  calculateTotalMonthlyCost,
  calculateTotalYearlyCost,
  calculatePotentialSavings,
} from "@/lib/calculations";
import { loadSubscriptions, saveSubscriptions } from "@/lib/storage";
import { trackPageView } from "@/lib/analytics";

export default function Home() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCutIds, setSelectedCutIds] = useState<string[]>([]);
  const [hasLoaded, setHasLoaded] = useState(false);

  // Load subscriptions from localStorage on mount
  useEffect(() => {
    const loadAndInitialize = async () => {
      const loaded = loadSubscriptions();
      setSubscriptions(loaded);
      setHasLoaded(true);
      trackPageView("/");
    };
    loadAndInitialize();
  }, []);

  // Save subscriptions whenever they change
  useEffect(() => {
    if (hasLoaded) {
      saveSubscriptions(subscriptions);
    }
  }, [subscriptions, hasLoaded]);

  const handleAddSubscription = (subscription: Subscription) => {
    setSubscriptions((prev) => [...prev, subscription]);
  };

  const handleEditSubscription = (subscription: Subscription) => {
    // For V1, we'll just remove and re-add (simplified approach)
    // A full edit modal could be implemented in V2
    const newName = prompt("Edit subscription name:", subscription.name);
    if (newName === null) return;
    
    const newPrice = prompt("Edit price:", subscription.price.toString());
    if (newPrice === null) return;

    const parsedPrice = parseFloat(newPrice);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      alert("Enter a valid price.");
      return;
    }

    setSubscriptions((prev) =>
      prev.map((sub) =>
        sub.id === subscription.id
          ? { ...sub, name: newName.trim(), price: Math.round(parsedPrice * 100) / 100 }
          : sub
      )
    );
  };

  const handleRemoveSubscription = (id: string) => {
    setSubscriptions((prev) => prev.filter((sub) => sub.id !== id));
    setSelectedCutIds((prev) => prev.filter((cutId) => cutId !== id));
  };

  const handleToggleCut = (id: string) => {
    setSelectedCutIds((prev) =>
      prev.includes(id) ? prev.filter((cutId) => cutId !== id) : [...prev, id]
    );
  };

  const handleClearComplete = () => {
    setSubscriptions([]);
    setSelectedCutIds([]);
  };

  const monthlyTotal = calculateTotalMonthlyCost(subscriptions);
  const yearlyTotal = calculateTotalYearlyCost(subscriptions);
  const savings = calculatePotentialSavings(subscriptions, selectedCutIds);

  const showYearlyLeak = subscriptions.length >= 3;

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero */}
        <section className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-zinc-900">
            How much are your subscriptions really costing you?
          </h1>
          <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
            Small subscriptions can quietly add up to thousands every year. Find your leak in seconds.
          </p>
          
          {/* Initial metrics - shown even when empty */}
          <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-zinc-900">
                ${monthlyTotal.toFixed(2)}
              </p>
              <p className="text-xs text-zinc-500 mt-1">Monthly</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-zinc-900">
                ${yearlyTotal.toFixed(2)}
              </p>
              <p className="text-xs text-zinc-500 mt-1">Yearly</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-semibold text-zinc-900">
                {subscriptions.length}
              </p>
              <p className="text-xs text-zinc-500 mt-1">Subscriptions</p>
            </div>
          </div>

          {/* Add button */}
          <div className="mt-8">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-medium text-white bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors shadow-lg shadow-zinc-900/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {subscriptions.length === 0 ? "Add your first subscription" : "Add another subscription"}
            </button>
          </div>
        </section>

        {/* Empty state with examples */}
        {subscriptions.length === 0 && (
          <section className="max-w-md mx-auto text-center py-12">
            <div className="bg-zinc-50 border border-zinc-200 rounded-2xl p-8">
              <div className="w-16 h-16 mx-auto bg-zinc-200 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-zinc-900">Your subscriptions are empty</h2>
              <p className="text-sm text-zinc-600 mt-2">Let&apos;s find your leak.</p>
              
              {/* Example subscriptions (not clickable, just illustrative) */}
              <div className="mt-6 pt-6 border-t border-zinc-200">
                <p className="text-xs text-zinc-500 mb-3">Examples people add:</p>
                <div className="space-y-2 text-sm">
                  <p className="text-zinc-600">Netflix · $15.99/mo</p>
                  <p className="text-zinc-600">Spotify · $11.99/mo</p>
                  <p className="text-zinc-600">ChatGPT · $20/mo</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Main calculator sections - only shown when subscriptions exist */}
        {subscriptions.length > 0 && (
          <>
            {/* Cost Overview */}
            <CostOverview
              monthlyTotal={monthlyTotal}
              yearlyTotal={yearlyTotal}
              subscriptionCount={subscriptions.length}
            />

            {/* Subscription List */}
            <SubscriptionList
              subscriptions={subscriptions}
              onAddMore={() => setIsModalOpen(true)}
              onEdit={handleEditSubscription}
              onRemove={handleRemoveSubscription}
            />

            {/* Yearly Leak - only after 3+ subscriptions */}
            {showYearlyLeak && <YearlyLeak yearlyTotal={yearlyTotal} monthlyTotal={monthlyTotal} />}

            {/* Biggest Leaks */}
            <BiggestLeaks subscriptions={subscriptions} />

            {/* Ad Slot */}
            <AdSlot placement="between-sections" />

            {/* Category Breakdown */}
            <CategoryBreakdown subscriptions={subscriptions} />

            {/* Cut Simulation */}
            <CutSimulation
              subscriptions={subscriptions}
              selectedIds={selectedCutIds}
              onToggle={handleToggleCut}
            />

            {/* Savings Summary */}
            <SavingsSummary
              monthlyTotal={monthlyTotal}
              yearlyTotal={yearlyTotal}
              subscriptionCount={subscriptions.length}
              savingsYearly={savings.yearly}
            />
          </>
        )}

        {/* Footer */}
        <Footer hasData={subscriptions.length > 0} onClearComplete={handleClearComplete} />
      </main>

      {/* Add Subscription Modal */}
      <AddSubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddSubscription}
      />
    </div>
  );
}
