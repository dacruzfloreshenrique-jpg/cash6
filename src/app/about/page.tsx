import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "About — Subscription Leak",
  description: "Learn about Subscription Leak, a free tool to understand your subscription costs.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-8">About</h1>

        <div className="prose prose-zinc max-w-none">
          <p className="text-lg text-zinc-600 leading-relaxed">
            Subscription Leak is a free web utility designed to help you understand how much your
            recurring subscriptions really cost.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Why we built this</h2>
          <p className="text-zinc-600 leading-relaxed">
            Small subscriptions can quietly add up to thousands every year. We wanted to create a
            simple, privacy-focused tool that helps you see the full picture without requiring an
            account, connecting your bank, or sharing any personal data.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">How it works</h2>
          <ol className="list-decimal list-inside space-y-2 text-zinc-600">
            <li>Add your subscriptions with their names, prices, and billing cycles</li>
            <li>See your total monthly and yearly spending at a glance</li>
            <li>Identify your biggest subscription leaks</li>
            <li>Simulate cutting subscriptions to see potential savings</li>
            <li>Share your results if you want to</li>
          </ol>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Privacy first</h2>
          <p className="text-zinc-600 leading-relaxed">
            Your data stays on your device. All subscription information is stored locally in your
            browser using localStorage and is never sent to any server. You can clear your data at
            any time.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Built with care</h2>
          <p className="text-zinc-600 leading-relaxed">
            This is a V1 product built to be fast, simple, and useful. No accounts, no database, no
            unnecessary features—just a focused tool that does one thing well.
          </p>

          <div className="mt-12 pt-8 border-t border-zinc-200">
            <Link href="/" className="text-sm font-medium text-zinc-900 hover:text-zinc-700">
              ← Back to calculator
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
