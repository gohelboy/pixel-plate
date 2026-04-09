"use client";

import { CheckCircle2, CreditCard, Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  BILLING_PLAN_LIST_PRICE_INR,
  BILLING_PLAN_PRICE_INR,
} from "@/lib/billing/constants";
import { PRO_PLAN_FEATURE_LINES } from "@/lib/billing/pro-plan-features";
import { startProSubscriptionCheckout } from "@/lib/billing/start-pro-checkout";
import { useConfirm } from "@/hooks/use-confirm";

export default function BillingPage() {
  const router = useRouter();
  const { confirm, confirmDialog } = useConfirm();
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("inactive");
  const [hasAccess, setHasAccess] = useState(false);
  const [planDisplayName, setPlanDisplayName] = useState("Free");
  const [actionLoading, setActionLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [canCancel, setCanCancel] = useState(false);
  const [cancelAtPeriodEnd, setCancelAtPeriodEnd] = useState(false);
  const [currentPeriodEnd, setCurrentPeriodEnd] = useState(null);
  const [isComplimentary, setIsComplimentary] = useState(false);
  const [freeCode, setFreeCode] = useState("");
  const [redeemLoading, setRedeemLoading] = useState(false);

  async function refreshStatus() {
    const res = await fetch("/api/billing/status", { cache: "no-store" });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to load billing");
    setStatus(data.status);
    setHasAccess(Boolean(data.hasAccess));
    setPlanDisplayName(data.planDisplayName ?? "Free");
    setCanCancel(Boolean(data.canCancel));
    setCancelAtPeriodEnd(Boolean(data.cancelAtPeriodEnd));
    setCurrentPeriodEnd(data.currentPeriodEnd ?? null);
    setIsComplimentary(Boolean(data.isComplimentary));
  }

  useEffect(() => {
    async function loadStatus() {
      try {
        await refreshStatus();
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
              await refreshStatus();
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

  async function cancelSubscription() {
    const endLabel = currentPeriodEnd
      ? new Date(currentPeriodEnd).toLocaleDateString(undefined, {
          dateStyle: "long",
        })
      : "the end of your billing period";
    const ok = await confirm({
      title: "Cancel subscription renewal?",
      description: `You will keep Pro access until ${endLabel}. You will not be charged again after that.`,
      confirmLabel: "Cancel renewal",
      cancelLabel: "Keep Pro",
      destructive: true,
    });
    if (!ok) return;

    setCancelLoading(true);
    try {
      const res = await fetch("/api/billing/cancel-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cancelAtCycleEnd: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not cancel subscription");
      }
      toast.success("Subscription cancelled — no further charges.");
      router.refresh();
      await refreshStatus();
    } catch (error) {
      toast.error(error.message || "Could not cancel subscription");
    } finally {
      setCancelLoading(false);
    }
  }

  async function redeemFreeCode() {
    const code = freeCode.trim();
    if (!code) {
      toast.error("Enter a free access code.");
      return;
    }

    setRedeemLoading(true);
    try {
      const res = await fetch("/api/billing/redeem-free-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to redeem code");

      toast.success("Free Pro access activated.");
      setFreeCode("");
      router.refresh();
      await refreshStatus();
    } catch (error) {
      toast.error(error.message || "Failed to redeem code");
    } finally {
      setRedeemLoading(false);
    }
  }

  if (loading) {
    return (
      <>
        {confirmDialog}
        <div
          className="flex min-h-[min(50vh,320px)] items-center justify-center px-4"
          aria-busy="true"
        >
          <span className="sr-only">Loading billing…</span>
          <Loader2 className="h-8 w-8 animate-spin text-orange-500" aria-hidden />
        </div>
      </>
    );
  }

  return (
    <>
      {confirmDialog}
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
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              <span className="text-lg font-semibold text-zinc-400 line-through dark:text-zinc-500">
                ₹{BILLING_PLAN_LIST_PRICE_INR}
              </span>
              <h2 className="text-balance text-2xl font-bold text-zinc-900 dark:text-white">
                ₹{BILLING_PLAN_PRICE_INR}{" "}
                <span className="text-base font-normal text-zinc-500 dark:text-zinc-400">
                  / month
                </span>
              </h2>
            </div>
            <p className="text-xs font-medium text-orange-700 dark:text-orange-300">
              Limited-time offer (list ₹{BILLING_PLAN_LIST_PRICE_INR}/mo).
            </p>
            <p className="max-w-xl text-zinc-500 dark:text-zinc-400">
              Full Pro access: AI catalog analysis, unlimited extraction, and
              premium tools — see below.
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 sm:space-y-2">
              {PRO_PLAN_FEATURE_LINES.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 sm:items-center"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-green-600 sm:mt-0"
                    aria-hidden
                  />
                  {line}
                </li>
              ))}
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
                  {isComplimentary ? " (complimentary)" : ""}
                </span>
              </p>
            </div>
            {hasAccess
              ? <div className="flex w-full flex-col gap-2">
                  <Button
                    disabled
                    size="lg"
                    className="h-11 w-full touch-manipulation bg-green-600 text-white"
                  >
                    Active subscription
                  </Button>
                  {cancelAtPeriodEnd && (
                    <p className="text-left text-xs text-zinc-500 lg:text-right dark:text-zinc-400">
                      Renewal cancelled
                      {currentPeriodEnd
                        ? ` — access until ${new Date(currentPeriodEnd).toLocaleDateString(undefined, { dateStyle: "long" })}`
                        : "."}
                    </p>
                  )}
                  {canCancel && (
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="h-11 w-full touch-manipulation border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
                      isLoading={cancelLoading}
                      disabled={cancelLoading}
                      onClick={cancelSubscription}
                    >
                      {!cancelLoading && (
                        <XCircle className="mr-2 h-4 w-4" aria-hidden />
                      )}
                      Cancel subscription
                    </Button>
                  )}
                </div>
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
      <Card className="border-zinc-200 bg-white p-4 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Have a free access code?
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Enter your code to activate complimentary Pro access.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              value={freeCode}
              onChange={(event) => setFreeCode(event.target.value)}
              placeholder="Enter code"
              autoComplete="off"
              className="sm:max-w-xs"
            />
            <Button
              type="button"
              onClick={redeemFreeCode}
              isLoading={redeemLoading}
              disabled={redeemLoading}
              className="bg-orange-600 text-white hover:bg-orange-700"
            >
              Redeem code
            </Button>
          </div>
        </div>
      </Card>
    </div>
    </>
  );
}
