"use client";

import { CheckCircle2, CreditCard, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { startProSubscriptionCheckout } from "@/lib/billing/start-pro-checkout";

export default function BillingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("inactive");
  const [hasAccess, setHasAccess] = useState(false);
  const [planDisplayName, setPlanDisplayName] = useState("Free");
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    async function loadStatus() {
      try {
        const res = await fetch("/api/billing/status", { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load billing");
        setStatus(data.status);
        setHasAccess(Boolean(data.hasAccess));
        setPlanDisplayName(data.planDisplayName ?? "Free");
      } catch {
        setStatus("inactive");
        setHasAccess(false);
      } finally {
        setLoading(false);
      }
    }
    loadStatus();
  }, []);

  async function startSubscription() {
    setActionLoading(true);
    try {
      await startProSubscriptionCheckout({
        onPaymentSuccess: () => {
          toast.success("Payment authorized. Updating your plan…");
          router.refresh();
          window.setTimeout(async () => {
            try {
              const res = await fetch("/api/billing/status", {
                cache: "no-store",
              });
              const data = await res.json();
              if (res.ok) {
                setStatus(data.status);
                setHasAccess(Boolean(data.hasAccess));
                setPlanDisplayName(data.planDisplayName ?? "Free");
              }
            } catch {
              /* webhook may still be syncing */
            }
          }, 2000);
        },
        onPaymentFailure: () => {
          toast.error("Payment could not be completed. Try again.");
        },
      });
    } catch (error) {
      toast.error(error.message || "Unable to start subscription");
    } finally {
      setActionLoading(false);
    }
  }

  if (loading) {
    return (
      <div
        className="flex min-h-[min(50vh,320px)] items-center justify-center px-4"
        aria-busy="true"
      >
        <span className="sr-only">Loading billing…</span>
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" aria-hidden />
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-[env(safe-area-inset-bottom,0px)]">
      <div>
        <h1 className="text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
          Billing
        </h1>
        <p className="mt-1 text-zinc-500 dark:text-zinc-400">
          Manage your plan and unlock premium features.
        </p>
      </div>

      <Card className="border-zinc-200 bg-white p-4 sm:p-6 lg:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 flex-1 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-sm text-orange-700 dark:bg-orange-900/20 dark:text-orange-300">
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden />
              Pro Plan
            </div>
            <h2 className="text-balance text-2xl font-bold text-zinc-900 dark:text-white">
              INR 199 / month
            </h2>
            <p className="max-w-xl text-zinc-500 dark:text-zinc-400">
              Includes unlimited catalog analysis, advanced branding, and
              premium support.
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 sm:space-y-2">
              <li className="flex items-start gap-2.5 sm:items-center">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-green-600 sm:mt-0"
                  aria-hidden
                />
                Unlimited AI item extraction
              </li>
              <li className="flex items-start gap-2.5 sm:items-center">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-green-600 sm:mt-0"
                  aria-hidden
                />
                Priority processing
              </li>
              <li className="flex items-start gap-2.5 sm:items-center">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-green-600 sm:mt-0"
                  aria-hidden
                />
                Premium support
              </li>
            </ul>
          </div>

          <div className="flex w-full shrink-0 flex-col gap-4 border-t border-zinc-200 pt-6 sm:pt-6 lg:w-auto lg:min-w-[min(100%,220px)] lg:border-t-0 lg:pt-0 lg:text-right">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between lg:flex-col lg:items-end lg:gap-3">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Status:{" "}
                <span className="font-semibold uppercase text-zinc-800 dark:text-zinc-200">
                  {status}
                </span>
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Plan:{" "}
                <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                  {planDisplayName}
                </span>
              </p>
            </div>
            {hasAccess
              ? <Button
                  disabled
                  size="lg"
                  className="h-11 w-full touch-manipulation bg-green-600 text-white"
                >
                  Active subscription
                </Button>
              : <Button
                  size="lg"
                  className="h-11 w-full touch-manipulation bg-orange-600 text-white hover:bg-orange-700"
                  isLoading={actionLoading}
                  onClick={startSubscription}
                >
                  Upgrade to Pro
                </Button>}
          </div>
        </div>
      </Card>
    </div>
  );
}
