import { formatRazorpayCaughtError } from "./razorpay-errors";

/**
 * @param {unknown} err
 */
export function isDuplicateCustomerError(err) {
  return formatRazorpayCaughtError(err)
    .toLowerCase()
    .includes("customer already exists");
}

/**
 * Paginate Razorpay customers and find the first matching email (case-insensitive).
 * Used when `customers.create` fails because the email already exists on the account.
 *
 * @param {import("razorpay")} razorpay
 * @param {string | undefined} email
 * @returns {Promise<string | null>}
 */
export async function findCustomerIdByEmail(razorpay, email) {
  const want = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!want) return null;

  let skip = 0;
  const count = 100;
  const maxPages = 50;

  for (let i = 0; i < maxPages; i++) {
    const res = await razorpay.customers.all({ count, skip });
    const items = res.items || [];
    const match = items.find(
      (c) => typeof c.email === "string" && c.email.toLowerCase() === want,
    );
    if (match?.id) return match.id;
    if (items.length < count) break;
    skip += count;
  }

  return null;
}

/**
 * @param {import("razorpay")} razorpay
 * @param {import("@supabase/supabase-js").User} user
 * @param {{ razorpay_customer_id?: string | null } | null | undefined} existingSubscription
 */
export async function getOrCreateRazorpayCustomerId(
  razorpay,
  user,
  existingSubscription,
) {
  const existingId = existingSubscription?.razorpay_customer_id;
  if (existingId) return existingId;

  try {
    const customer = await razorpay.customers.create({
      name: user.user_metadata?.full_name || user.email || "Digithela customer",
      email: user.email,
      contact: user.user_metadata?.phone || undefined,
      notes: { user_id: user.id },
    });
    return customer.id;
  } catch (err) {
    if (!isDuplicateCustomerError(err)) throw err;
    const id = await findCustomerIdByEmail(razorpay, user.email);
    if (!id) throw err;
    return id;
  }
}
