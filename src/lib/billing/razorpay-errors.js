/**
 * Razorpay's Node SDK rejects with a plain object `{ statusCode, error }`, not `Error`,
 * so `err.message` is usually undefined.
 *
 * @param {unknown} err
 * @returns {string}
 */
export function formatRazorpayCaughtError(err) {
  if (err == null) return "Unknown error";
  if (typeof err === "string") return err;
  if (err instanceof Error && err.message) return err.message;

  const e = /** @type {{ statusCode?: number; error?: unknown }} */ (err).error;
  if (typeof e === "string") return e;
  if (e && typeof e === "object") {
    const o =
      /** @type {{ description?: string; code?: string; field?: string }} */ (
        e
      );
    if (typeof o.description === "string" && o.description.trim()) {
      return o.description.trim();
    }
    if (typeof o.field === "string" && typeof o.description === "string") {
      return `${o.field}: ${o.description}`;
    }
    if (typeof o.code === "string") return o.code;
  }

  const status = /** @type {{ statusCode?: number }} */ (err).statusCode;
  if (typeof status === "number") {
    return `Razorpay request failed (HTTP ${status})`;
  }

  return "Failed to create subscription";
}
