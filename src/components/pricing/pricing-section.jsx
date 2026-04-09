import { AnimatedSection } from "@/components/home/animated-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  BILLING_PLAN_LIST_PRICE_INR,
  BILLING_PLAN_PRICE_INR,
} from "@/lib/billing/constants";
import { PRO_PLAN_FEATURE_LINES } from "@/lib/billing/pro-plan-features";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const FREE_FEATURES = [
  "Shop profile & branding (logo, banner)",
  "Public catalog page & shareable link",
  "Browse the shop directory",
];

/**
 * @param {{ user: import("@supabase/supabase-js").User | null }} props
 */
export function PricingSection({ user }) {
  const proHref = user ? "/dashboard/billing" : "/signup";
  const proLabel = user ? "Upgrade in dashboard" : "Get started";

  return (
    <section className="relative z-10 pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-orange-600 dark:text-orange-500 font-semibold tracking-wider uppercase text-sm">
              Pricing
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mt-3 mb-4 text-[#2C2C2C] dark:text-[#FAF8F3] text-balance">
              Simple plans for every business
            </h1>
            <p className="text-lg text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto">
              Start free and publish your catalog. Upgrade to Pro when you are
              ready for AI-powered extraction and premium tools.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          <AnimatedSection delay={100}>
            <Card className="h-full flex flex-col p-8 sm:p-10 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  Free
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  Publish and share your catalog
                </p>
                <p className="mt-6">
                  <span className="text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                    ₹0
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 ml-2">
                    forever
                  </span>
                </p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {FREE_FEATURES.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-300"
                  >
                    <Check
                      className="h-5 w-5 shrink-0 text-zinc-400 dark:text-zinc-500 mt-0.5"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="w-full block">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-12 rounded-full border-2 border-zinc-200 dark:border-zinc-700"
                >
                  Create free account
                </Button>
              </Link>
            </Card>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <Card className="h-full flex flex-col p-8 sm:p-10 border-orange-200 dark:border-orange-900/50 bg-linear-to-b from-orange-50/80 to-white dark:from-orange-950/30 dark:to-zinc-900 shadow-lg ring-1 ring-orange-200/50 dark:ring-orange-900/30 relative overflow-hidden">
              <div className="absolute top-4 right-4 flex flex-col items-end gap-1.5">
                <span className="flex items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden />
                  Pro
                </span>
                <span className="rounded-full bg-zinc-900/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white dark:bg-white/15">
                  Save ₹{BILLING_PLAN_LIST_PRICE_INR - BILLING_PLAN_PRICE_INR}
                </span>
              </div>
              <div className="mb-6 pr-24">
                <h2 className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  Pro
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  AI catalog analysis, unlimited extraction & premium tools
                </p>
                <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-1">
                  <span className="text-xl font-semibold text-zinc-400 line-through dark:text-zinc-500">
                    ₹{BILLING_PLAN_LIST_PRICE_INR}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-orange-600 dark:text-orange-500">
                      ₹{BILLING_PLAN_PRICE_INR}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400 pb-1">
                      / month
                    </span>
                  </div>
                </div>
                <p className="text-xs text-orange-700 dark:text-orange-300 mt-2 font-medium">
                  Limited-time offer — billed at ₹{BILLING_PLAN_PRICE_INR}/mo (list ₹
                  {BILLING_PLAN_LIST_PRICE_INR}/mo).
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                  Billed in INR via secure checkout. Cancel anytime.
                </p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {PRO_PLAN_FEATURE_LINES.map((line) => (
                  <li
                    key={line}
                    className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-200"
                  >
                    <Check
                      className="h-5 w-5 shrink-0 text-green-600 dark:text-green-500 mt-0.5"
                      aria-hidden
                    />
                    {line}
                  </li>
                ))}
              </ul>
              <Link href={proHref} className="w-full block">
                <Button
                  size="lg"
                  className="w-full h-12 rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md"
                >
                  {proLabel}
                </Button>
              </Link>
            </Card>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={300}>
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mt-12 max-w-2xl mx-auto">
            Subscription billing, cancellation, and any complimentary or
            promotional access are described in our{" "}
            <Link
              href="/terms"
              className="text-orange-600 dark:text-orange-500 hover:underline font-medium"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-orange-600 dark:text-orange-500 hover:underline font-medium"
            >
              Privacy Policy
            </Link>
            .
          </p>
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-400 mt-4 max-w-2xl mx-auto">
            Questions?{" "}
            <Link
              href="/#features"
              className="text-orange-600 dark:text-orange-500 hover:underline font-medium"
            >
              See features
            </Link>
            {user ? (
              <>
                {" "}
                or manage your plan under{" "}
                <Link
                  href="/dashboard/billing"
                  className="text-orange-600 dark:text-orange-500 hover:underline font-medium"
                >
                  Billing
                </Link>
                .
              </>
            ) : (
              <>
                {" "}
                or{" "}
                <Link
                  href="/signup"
                  className="text-orange-600 dark:text-orange-500 hover:underline font-medium"
                >
                  create an account
                </Link>{" "}
                to get started.
              </>
            )}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
