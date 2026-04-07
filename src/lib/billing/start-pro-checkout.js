"use client";

import { openRazorpaySubscriptionCheckout } from "./open-subscription-checkout";

/**
 * Creates a Razorpay subscription via API and opens Standard Checkout (or falls back to short_url).
 * @param {{ onPaymentSuccess?: () => void; onPaymentFailure?: () => void }} [callbacks]
 */
export async function startProSubscriptionCheckout(callbacks = {}) {
  const { onPaymentSuccess, onPaymentFailure } = callbacks;

  const res = await fetch("/api/billing/create-subscription", {
    method: "POST",
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Failed to start checkout");
  }

  if (data.keyId && data.subscriptionId) {
    await openRazorpaySubscriptionCheckout({
      keyId: data.keyId,
      subscriptionId: data.subscriptionId,
      prefill: data.prefill,
      onSuccess: () => onPaymentSuccess?.(),
      onFailure: () => onPaymentFailure?.(),
    });
    return;
  }

  if (data.checkoutUrl) {
    window.location.href = data.checkoutUrl;
    return;
  }

  throw new Error("Invalid checkout response from server");
}
