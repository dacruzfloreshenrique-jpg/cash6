import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Privacy — Subscription Leak",
  description: "Your privacy policy for Subscription Leak.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 mb-8">Privacy</h1>

        <div className="prose prose-zinc max-w-none">
          <p className="text-lg text-zinc-600 leading-relaxed">
            Your data stays yours. This page explains how Subscription Leak handles your information.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Data Storage</h2>
          <p className="text-zinc-600 leading-relaxed">
            All subscription data you enter is stored locally in your browser using localStorage. This
            means:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-600">
            <li>Your data never leaves your device</li>
            <li>No server stores your subscription information</li>
            <li>You maintain full control over your data</li>
            <li>You can clear your data at any time using the "Clear all data" button</li>
          </ul>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Data Collection</h2>
          <p className="text-zinc-600 leading-relaxed">
            Subscription Leak does not collect, store, or transmit any personal or financial
            information. We do not:
          </p>
          <ul className="list-disc list-inside space-y-2 text-zinc-600">
            <li>Track individual subscription names or prices</li>
            <li>Collect email addresses or require accounts</li>
            <li>Use cookies for tracking purposes</li>
            <li>Sell or share any user data</li>
          </ul>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Analytics</h2>
          <p className="text-zinc-600 leading-relaxed">
            This site may use anonymous analytics to understand product usage patterns. These
            analytics only track general product events (such as page views or feature usage) and
            never include subscription names, prices, or any personally identifiable information.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Third-Party Services</h2>
          <p className="text-zinc-600 leading-relaxed">
            If advertising is enabled in the future, ads may be served by third-party providers such
            as Google AdSense. These providers may have their own privacy policies and data
            collection practices. We will update this policy if any significant changes are made.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Children's Privacy</h2>
          <p className="text-zinc-600 leading-relaxed">
            This service is not directed at children under 13. We do not knowingly collect personal
            information from children.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Changes to This Policy</h2>
          <p className="text-zinc-600 leading-relaxed">
            We may update this privacy policy from time to time. Any changes will be posted on this
            page.
          </p>

          <h2 className="text-xl font-semibold text-zinc-900 mt-8 mb-4">Contact</h2>
          <p className="text-zinc-600 leading-relaxed">
            If you have questions about this privacy policy, please contact us.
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
