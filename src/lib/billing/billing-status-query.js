export const BILLING_STATUS_QUERY_KEY = ["billing", "status"];

export async function fetchBillingStatus() {
  const res = await fetch("/api/billing/status", { cache: "no-store" });
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Failed to load billing");
  }

  return data;
}
