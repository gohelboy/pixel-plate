const CHECKOUT_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

/** Single in-flight load so concurrent checkouts share one script fetch. */
let scriptLoadPromise = null;

function loadRazorpayCheckoutScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Razorpay Checkout requires a browser"));
  }
  if (window.Razorpay) {
    return Promise.resolve();
  }
  if (scriptLoadPromise) {
    return scriptLoadPromise;
  }
  scriptLoadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${CHECKOUT_SCRIPT}"]`);
    if (existing) {
      if (window.Razorpay) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load Razorpay")),
      );
      return;
    }
    const s = document.createElement("script");
    s.src = CHECKOUT_SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptLoadPromise = null;
      reject(new Error("Failed to load Razorpay Checkout"));
    };
    document.body.appendChild(s);
  });
  return scriptLoadPromise;
}

/**
 * Opens Razorpay Standard Checkout for a subscription. Use this instead of redirecting to
 * `short_url` — the hosted redirect often returns "Hosted page is not available" for API-created subs.
 *
 * @param {object} opts
 * @param {string} opts.keyId
 * @param {string} opts.subscriptionId
 * @param {{ email?: string; name?: string; contact?: string }} [opts.prefill]
 * @param {(response: unknown) => void} [opts.onSuccess]
 * @param {(response: unknown) => void} [opts.onFailure]
 * @param {() => void} [opts.onModalDismiss]
 */
export async function openRazorpaySubscriptionCheckout({
  keyId,
  subscriptionId,
  prefill,
  onSuccess,
  onFailure,
  onModalDismiss,
}) {
  await loadRazorpayCheckoutScript();
  const Razorpay = window.Razorpay;
  if (!Razorpay) {
    throw new Error("Razorpay Checkout not available");
  }

  const options = {
    key: keyId,
    subscription_id: subscriptionId,
    name: "Digithela",
    description: "Pro plan — monthly",
    handler(response) {
      onSuccess?.(response);
    },
    prefill: prefill || {},
    theme: { color: "#ea580c" },
    modal: {
      ondismiss() {
        onModalDismiss?.();
      },
    },
  };

  const rzp = new Razorpay(options);
  rzp.on("payment.failed", (response) => {
    onFailure?.(response);
  });
  rzp.open();
}
