export const BILLING_PLAN_CODE = "pro_199_inr_monthly";
/** Current billed amount (INR / month). */
export const BILLING_PLAN_PRICE_INR = 199;
/** Shown as struck-through “original” price in marketing UI (not charged by Digithela). */
export const BILLING_PLAN_LIST_PRICE_INR = 499;
export const FREE_PLAN_CODE = "FREE";

/** User-facing plan name — never show raw `plan_code` slugs in the UI. */
export function getPlanDisplayName(planCode) {
  if (planCode == null || planCode === "") return "Free";
  const c = String(planCode).toLowerCase();
  if (c === FREE_PLAN_CODE.toLowerCase()) return "Free";
  return "Pro";
}

const ACTIVE_STATUSES = new Set(["active", "authenticated"]);

/**
 * Access is valid when:
 * - explicit free plan is active
 * - OR paid plan is active/authenticated
 */
export function hasAccess(subscription) {
  if (!subscription) return false;
  if (subscription.is_free && subscription.status === "active") return true;
  return (
    subscription.plan_code === BILLING_PLAN_CODE &&
    ACTIVE_STATUSES.has(subscription.status)
  );
}

const NON_CANCELLABLE_STATUSES = new Set([
  "cancelled",
  "expired",
  "completed",
  "inactive",
]);

/**
 * Paid Razorpay subscription that can be cancelled (not complimentary / free grant).
 */
export function canCancelPaidSubscription(subscription) {
  if (!subscription?.razorpay_subscription_id || subscription.is_free) {
    return false;
  }
  if (subscription.plan_code !== BILLING_PLAN_CODE) return false;
  if (subscription.cancel_at_period_end) return false;
  const s = subscription.status;
  if (!s || NON_CANCELLABLE_STATUSES.has(s)) return false;
  return ACTIVE_STATUSES.has(s) || s === "created" || s === "pending";
}
