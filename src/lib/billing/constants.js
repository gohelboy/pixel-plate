export const BILLING_PLAN_CODE = "pro_199_inr_monthly";
export const BILLING_PLAN_PRICE_INR = 199;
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
