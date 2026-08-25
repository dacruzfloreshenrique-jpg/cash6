"use client";

import { useState } from "react";
import type { Subscription, SubscriptionCategory } from "@/types/subscription";
import { generateId } from "@/lib/calculations";
import { validateSubscriptionForm, parsePrice, CATEGORIES, BILLING_CYCLES } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";

interface AddSubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (subscription: Subscription) => void;
}

export function AddSubscriptionModal({ isOpen, onClose, onAdd }: AddSubscriptionModalProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [category, setCategory] = useState<SubscriptionCategory>("other");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = { name, price, billingCycle, category };
    const validationErrors = validateSubscriptionForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const parsedPrice = parsePrice(price);
    if (parsedPrice === null) {
      setErrors({ price: "Enter a valid price." });
      return;
    }

    const newSubscription: Subscription = {
      id: generateId(),
      name: name.trim(),
      price: parsedPrice,
      billingCycle,
      category,
      createdAt: new Date().toISOString(),
    };

    onAdd(newSubscription);
    trackEvent("subscription_added");

    // Reset form
    setName("");
    setPrice("");
    setBillingCycle("monthly");
    setCategory("other");
    setErrors({});
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200">
          <h2 id="modal-title" className="text-lg font-semibold text-zinc-900">
            Add subscription
          </h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Subscription name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-zinc-700 mb-1.5"
            >
              Subscription name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              placeholder="e.g. Netflix"
              maxLength={60}
              className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent ${
                errors.name ? "border-red-500" : "border-zinc-300"
              }`}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          {/* Price */}
          <div>
            <label
              htmlFor="price"
              className="block text-sm font-medium text-zinc-700 mb-1.5"
            >
              Price
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                $
              </span>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (errors.price) setErrors({ ...errors, price: "" });
                }}
                placeholder="15.99"
                min="0"
                max="99999.99"
                step="0.01"
                className={`w-full pl-7 pr-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent ${
                  errors.price ? "border-red-500" : "border-zinc-300"
                }`}
                aria-invalid={!!errors.price}
                aria-describedby={errors.price ? "price-error" : undefined}
              />
            </div>
            {errors.price && (
              <p id="price-error" className="mt-1 text-sm text-red-600">
                {errors.price}
              </p>
            )}
          </div>

          {/* Billing cycle */}
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-1.5">
              Billing cycle
            </label>
            <div className="flex gap-2">
              {BILLING_CYCLES.map((cycle) => (
                <button
                  key={cycle.value}
                  type="button"
                  onClick={() => setBillingCycle(cycle.value)}
                  className={`flex-1 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
                    billingCycle === cycle.value
                      ? "bg-zinc-900 text-white border-zinc-900"
                      : "bg-white text-zinc-700 border-zinc-300 hover:border-zinc-400"
                  }`}
                  aria-pressed={billingCycle === cycle.value}
                >
                  {cycle.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="block text-sm font-medium text-zinc-700 mb-1.5"
            >
              Category
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as SubscriptionCategory)}
              className="w-full px-3 py-2.5 border border-zinc-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent bg-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors"
            >
              Add subscription
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
