"use client";

import {
  CheckCircle2,
  CreditCard,
  Gift,
  Loader2,
  Sparkles,
  XCircle,
} from "lucide-react";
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
          <Loader2
            className="h-8 w-8 animate-spin text-orange-500"
            aria-hidden
          />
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

        <Card className="overflow-hidden border-zinc-200/90 bg-white shadow-sm ring-1 ring-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/10">
          <div className="border-b border-orange-100/90 bg-linear-to-br from-orange-50 via-white to-amber-50/40 px-5 py-6 sm:px-8 dark:border-orange-900/30 dark:from-orange-950/50 dark:via-zinc-900 dark:to-zinc-900">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200/80 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-800 shadow-sm dark:border-orange-800/60 dark:bg-orange-950/40 dark:text-orange-200">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    Pro
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900/5 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                    <CreditCard className="h-3 w-3 opacity-70" aria-hidden />
                    Billed in INR
                  </span>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Your price
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0">
                    <span
                      className="text-lg font-medium text-zinc-400 line-through decoration-zinc-300 dark:text-zinc-500"
                      aria-label={`Previous list price ${BILLING_PLAN_LIST_PRICE_INR} rupees per month`}
                    >
                      ₹{BILLING_PLAN_LIST_PRICE_INR}
                    </span>
                    <span className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                      ₹{BILLING_PLAN_PRICE_INR}
                      <span className="text-lg font-semibold text-zinc-500 dark:text-zinc-400">
                        {" "}
                        / mo
                      </span>
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-orange-800/90 dark:text-orange-300/95">
                    Limited-time offer · list ₹{BILLING_PLAN_LIST_PRICE_INR}/mo
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
                <span
                  className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
                    hasAccess
                      ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-200"
                      : "bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {hasAccess ? status : "Not subscribed"}
                </span>
                <span className="inline-flex w-fit items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                  Plan: {planDisplayName}
                  {isComplimentary ? " · Complimentary" : ""}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-[1fr_min(100%,320px)] lg:divide-x lg:divide-zinc-200 dark:lg:divide-zinc-800">
            <div className="p-5 sm:p-8">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                What&apos;s included
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-zinc-600 dark:text-zinc-400">
                Everything you need to run AI catalog extraction and publish
                your storefront.
              </p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {PRO_PLAN_FEATURE_LINES.map((line) => (
                  <li key={line} className="flex gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-500"
                      aria-hidden
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="flex flex-col justify-between gap-6 border-t border-zinc-200 bg-zinc-50/80 p-5 sm:p-8 dark:border-zinc-800 dark:bg-zinc-950/40 lg:border-t-0">
              <div className="space-y-3">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Subscription
                </h2>
                {hasAccess ? (
                  <>
                    <div className="rounded-xl border border-emerald-200/90 bg-emerald-50/90 px-4 py-3 dark:border-emerald-900/50 dark:bg-emerald-950/30">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                          aria-hidden
                        />
                        <div>
                          <p className="text-sm font-semibold text-emerald-950 dark:text-emerald-100">
                            You&apos;re on Pro
                          </p>
                          <p className="mt-0.5 text-xs text-emerald-900/85 dark:text-emerald-200/90">
                            Full access to catalog AI and premium tools.
                          </p>
                        </div>
                      </div>
                    </div>
                    {cancelAtPeriodEnd && (
                      <p className="text-xs text-amber-800 dark:text-amber-200/90">
                        Renewal cancelled
                        {currentPeriodEnd
                          ? ` — access until ${new Date(currentPeriodEnd).toLocaleDateString(undefined, { dateStyle: "long" })}`
                          : "."}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    Unlock AI catalog analysis and Pro features with a secure
                    Razorpay checkout.
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                {hasAccess ? (
                  canCancel && (
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      className="h-11 w-full touch-manipulation border-red-200/90 text-red-700 hover:bg-red-50 dark:border-red-900/50 dark:text-red-300 dark:hover:bg-red-950/40"
                      isLoading={cancelLoading}
                      disabled={cancelLoading}
                      onClick={cancelSubscription}
                    >
                      {!cancelLoading && (
                        <XCircle className="mr-2 h-4 w-4" aria-hidden />
                      )}
                      Cancel renewal
                    </Button>
                  )
                ) : (
                  <Button
                    size="lg"
                    className="h-11 w-full touch-manipulation bg-orange-600 text-white shadow-md hover:bg-orange-700"
                    isLoading={actionLoading}
                    onClick={startSubscription}
                  >
                    Upgrade to Pro
                  </Button>
                )}
              </div>
            </aside>
          </div>
        </Card>
        <Card className="overflow-hidden border-zinc-200/90 bg-white shadow-sm ring-1 ring-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900 dark:ring-white/10">
          <div className="border-b border-zinc-100 bg-linear-to-r from-zinc-50/90 to-white px-5 py-4 dark:border-zinc-800 dark:from-zinc-950/50 dark:to-zinc-900 sm:px-6">
            <div className="flex gap-4">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 shadow-inner dark:bg-orange-950/60"
                aria-hidden
              >
                <Gift className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="min-w-0 pt-0.5">
                <h3 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Promo code
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Got a complimentary Pro code from us? Enter it below to unlock
                  access instantly.
                </p>
              </div>
            </div>
          </div>
          <div className="p-5 sm:p-6">
            <div className="rounded-2xl border border-zinc-200/90 bg-zinc-50/90 p-3 shadow-inner dark:border-zinc-700/80 dark:bg-zinc-950/50">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                <Input
                  value={freeCode}
                  onChange={(event) => setFreeCode(event.target.value)}
                  placeholder="Paste your code"
                  autoComplete="off"
                  aria-label="Promo code"
                  className="h-11 flex-1 rounded-xl border-zinc-200/90 bg-white text-base shadow-sm transition-shadow focus-visible:ring-2 focus-visible:ring-orange-500/30 dark:border-zinc-700 dark:bg-zinc-900 sm:min-w-0"
                />
                <Button
                  type="button"
                  size="lg"
                  onClick={redeemFreeCode}
                  isLoading={redeemLoading}
                  disabled={redeemLoading}
                  className="h-11 shrink-0 rounded-xl bg-orange-600 px-6 font-semibold text-white shadow-md hover:bg-orange-700 sm:w-auto"
                >
                  Redeem
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
