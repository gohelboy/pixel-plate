import { AnimatedSection } from "@/components/home/animated-section";
import { Button } from "@/components/ui/button";
import {
  BILLING_PLAN_LIST_PRICE_INR,
  BILLING_PLAN_PRICE_INR,
} from "@/lib/billing/constants";
import { PRO_PLAN_FEATURE_LINES } from "@/lib/billing/pro-plan-features";
import {
  ArrowRight,
  Check,
  Crown,
  Shield,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import Link from "next/link";

const FREE_FEATURES = [
  "Basic shop profile with logo & banner",
  "Public catalog page with shareable link",
  "Listed in the shop directory",
];

const FREE_LIMITATIONS = [
  "No AI catalog extraction",
  "No theme customization",
  "No analytics dashboard",
  "No QR code generation",
  "No UPI payment integration",
];

const TRUST_SIGNALS = [
  { icon: Shield, text: "Cancel anytime" },
  { icon: Zap, text: "Instant activation" },
  { icon: Crown, text: "30-day money back" },
];

/**
 * @param {{ user: import("@supabase/supabase-js").User | null }} props
 */
export function PricingSection({ user }) {
  const proHref = user ? "/dashboard/billing" : "/signup";
  const proLabel = user ? "Upgrade in dashboard" : "Start Pro trial";
  const savings = BILLING_PLAN_LIST_PRICE_INR - BILLING_PLAN_PRICE_INR;
  const discountPct = Math.round(
    (savings / BILLING_PLAN_LIST_PRICE_INR) * 100,
  );

  return (
    <section className="relative z-10 pt-24 pb-20 sm:pt-36 sm:pb-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 text-orange-600 dark:text-orange-400 font-semibold tracking-wider uppercase text-xs sm:text-sm mb-3 sm:mb-4">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Pricing
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-5 text-zinc-900 dark:text-zinc-50 text-balance tracking-tight">
              One plan. Everything included.
            </h1>
            <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Start free to get listed. Upgrade to Pro to unlock the full power
              of AI, analytics, themes & more.
            </p>
          </div>
        </AnimatedSection>

        {/* Cards — Pro first on mobile via order classes */}
        <div className="flex flex-col lg:grid lg:grid-cols-5 gap-5 sm:gap-6 max-w-5xl mx-auto">
          {/* ── Pro Card — shows first on mobile ── */}
          <AnimatedSection delay={100} className="order-1 lg:order-2 lg:col-span-3">
            <div className="h-full flex flex-col rounded-2xl border-2 border-orange-400/60 dark:border-orange-500/40 bg-white dark:bg-zinc-900 relative overflow-hidden">
              {/* Glow effects */}
              <div className="absolute -top-24 -right-24 w-48 sm:w-64 h-48 sm:h-64 bg-orange-400/10 dark:bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-32 -left-32 w-56 sm:w-72 h-56 sm:h-72 bg-amber-400/8 dark:bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />

              {/* Popular banner */}
              <div className="bg-orange-500 text-white text-center py-2 text-[11px] sm:text-xs font-bold tracking-widest uppercase">
                Most Popular — {discountPct}% Off
              </div>

              <div className="p-5 sm:p-7 md:p-8 flex flex-col flex-1 relative z-10">
                {/* Badge row */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400 text-xs font-semibold">
                    <Sparkles className="h-3 w-3" />
                    Pro
                  </div>
                  <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 text-[10px] font-bold uppercase tracking-wide">
                    Save ₹{savings}/mo
                  </span>
                </div>

                {/* Price */}
                <div className="mb-1">
                  <div className="flex items-baseline gap-2 sm:gap-3">
                    <span className="text-lg sm:text-xl text-zinc-400 dark:text-zinc-500 line-through font-medium">
                      ₹{BILLING_PLAN_LIST_PRICE_INR}
                    </span>
                    <span className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
                      ₹{BILLING_PLAN_PRICE_INR}
                    </span>
                    <span className="text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm font-medium">
                      / month
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                    Billed monthly in INR. Cancel anytime, no questions asked.
                  </p>
                </div>

                {/* Divider */}
                <div className="border-t border-orange-100 dark:border-orange-900/30 my-5 sm:my-6" />

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 flex-1 mb-6 sm:mb-8">
                  {PRO_PLAN_FEATURE_LINES.map((line) => (
                    <div
                      key={line}
                      className="flex items-start gap-2 text-[13px] sm:text-sm text-zinc-700 dark:text-zinc-200"
                    >
                      <div className="mt-0.5 w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center shrink-0">
                        <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-orange-600 dark:text-orange-400" />
                      </div>
                      <span className="leading-snug">{line}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <Link href={proHref} className="w-full block">
                  <Button
                    size="lg"
                    className="w-full h-12 sm:h-13 rounded-xl bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all font-semibold text-sm sm:text-base group"
                  >
                    {proLabel}
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* ── Free Card — shows second on mobile ── */}
          <AnimatedSection delay={200} className="order-2 lg:order-1 lg:col-span-2">
            <div className="h-full flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-7 md:p-8">
              <div className="mb-6 sm:mb-8">
                <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-semibold mb-4">
                  Starter
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    ₹0
                  </span>
                  <span className="text-zinc-400 dark:text-zinc-500 text-xs sm:text-sm font-medium ml-1">
                    / forever
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2">
                  Get your catalog online in minutes
                </p>
              </div>

              <div className="space-y-2.5 sm:space-y-3 flex-1 mb-6 sm:mb-8">
                {FREE_FEATURES.map((line) => (
                  <div
                    key={line}
                    className="flex items-start gap-2 sm:gap-2.5 text-[13px] sm:text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <div className="mt-0.5 w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                      <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-zinc-500 dark:text-zinc-400" />
                    </div>
                    <span className="leading-snug">{line}</span>
                  </div>
                ))}

                <div className="border-t border-zinc-100 dark:border-zinc-800 my-3!" />

                {FREE_LIMITATIONS.map((line) => (
                  <div
                    key={line}
                    className="flex items-start gap-2 sm:gap-2.5 text-[13px] sm:text-sm text-zinc-400 dark:text-zinc-500"
                  >
                    <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 mt-0.5 shrink-0" />
                    <span className="leading-snug">{line}</span>
                  </div>
                ))}
              </div>

              <Link href="/signup" className="w-full block">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full h-11 sm:h-12 rounded-xl border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-semibold text-sm"
                >
                  Create free account
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Trust signals */}
        <AnimatedSection delay={300}>
          <div className="flex items-center justify-center gap-4 sm:gap-8 mt-8 sm:mt-12 flex-wrap">
            {TRUST_SIGNALS.map((s) => (
              <div
                key={s.text}
                className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400"
              >
                <s.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-500" />
                <span className="font-medium">{s.text}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Footer links */}
        <AnimatedSection delay={400}>
          <p className="text-center text-xs sm:text-sm text-zinc-400 dark:text-zinc-500 mt-8 sm:mt-10 max-w-2xl mx-auto px-2">
            By subscribing you agree to our{" "}
            <Link
              href="/terms"
              className="text-orange-600 dark:text-orange-400 hover:underline"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-orange-600 dark:text-orange-400 hover:underline"
            >
              Privacy Policy
            </Link>
            .
            {user ? (
              <>
                {" "}
                Manage your plan under{" "}
                <Link
                  href="/dashboard/billing"
                  className="text-orange-600 dark:text-orange-400 hover:underline"
                >
                  Billing
                </Link>
                .
              </>
            ) : null}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
