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
      <div className="flex items-center justify-center min-h-[300px]">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
          Billing
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">
          Manage your plan and unlock premium features.
        </p>
      </div>

      <Card className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800">
        <div className="flex items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 dark:bg-orange-900/20 px-3 py-1 text-sm text-orange-700 dark:text-orange-300">
              <CreditCard className="h-4 w-4" />
              Pro Plan
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              INR 199 / month
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-xl">
              Includes unlimited catalog analysis, advanced branding, and
              premium support.
            </p>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Unlimited AI item extraction
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Priority processing
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                Premium support
              </li>
            </ul>
          </div>
          <div className="text-right space-y-3">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Status: <span className="font-semibold uppercase">{status}</span>
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Plan:{" "}
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">
                {planDisplayName}
              </span>
            </p>
            {hasAccess
              ? <Button disabled className="bg-green-600 text-white">
                  Active subscription
                </Button>
              : <Button
                  className="bg-orange-600 hover:bg-orange-700 text-white"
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
