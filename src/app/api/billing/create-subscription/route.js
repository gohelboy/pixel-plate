import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { fetchUserSubscription } from "@/lib/api/queries";
import { BILLING_PLAN_CODE, hasAccess } from "@/lib/billing/constants";
import { createRazorpayClient } from "@/lib/billing/razorpay";
import { getOrCreateRazorpayCustomerId } from "@/lib/billing/razorpay-customers";
import { formatRazorpayCaughtError } from "@/lib/billing/razorpay-errors";
import { unixSecondsToIso } from "@/lib/billing/timestamps";
import { createClient } from "@/lib/supabase/server";

function checkoutPrefillFromUser(user) {
  return {
    email: user.email || undefined,
    name:
      (typeof user.user_metadata?.full_name === "string" &&
        user.user_metadata.full_name) ||
      undefined,
    contact:
      (typeof user.user_metadata?.phone === "string" &&
        user.user_metadata.phone) ||
      undefined,
  };
}

export async function POST() {
  try {
    const planId = process.env.RAZORPAY_PLAN_ID_PRO_199;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const totalCount = Number(
      process.env.RAZORPAY_SUBSCRIPTION_TOTAL_COUNT || 120,
    );

    if (!planId) {
      return NextResponse.json(
        { error: "Missing RAZORPAY_PLAN_ID_PRO_199" },
        { status: 500 },
      );
    }
    if (!keyId) {
      return NextResponse.json(
        { error: "Missing RAZORPAY_KEY_ID" },
        { status: 500 },
      );
    }

    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) return auth.response;

    const { user } = auth;
    const razorpay = createRazorpayClient();

    const { data: existing } = await fetchUserSubscription(supabase, user.id);
    if (hasAccess(existing)) {
      return NextResponse.json(
        { error: "You already have active access." },
        { status: 409 },
      );
    }

    const customerId = await getOrCreateRazorpayCustomerId(
      razorpay,
      user,
      existing,
    );

    const subscription = await razorpay.subscriptions.create({
      plan_id: planId,
      total_count: totalCount,
      quantity: 1,
      customer_notify: 1,
      customer_id: customerId,
      notes: {
        user_id: user.id,
        plan_code: BILLING_PLAN_CODE,
      },
    });

    const { error: upsertError } = await supabase.from("subscriptions").upsert(
      {
        user_id: user.id,
        plan_code: BILLING_PLAN_CODE,
        plan_id: planId,
        is_free: false,
        status: subscription.status || "created",
        razorpay_customer_id: customerId,
        razorpay_subscription_id: subscription.id,
        amount: 19900,
        currency: "INR",
        current_period_start: unixSecondsToIso(subscription.current_start),
        current_period_end: unixSecondsToIso(subscription.current_end),
      },
      { onConflict: "user_id" },
    );

    if (upsertError) {
      console.error("subscriptions upsert:", upsertError);
      const body = {
        error: "Failed to persist subscription state",
        ...(process.env.NODE_ENV === "development" && {
          details: upsertError.message,
          hint: "If this mentions RLS or policy, run migration 010_subscriptions_rls_insert_update.sql in Supabase.",
        }),
      };
      return NextResponse.json(body, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      /** Prefer Razorpay.js Checkout (subscription_id); hosted short_url often shows "Hosted page is not available". */
      keyId,
      subscriptionId: subscription.id,
      prefill: checkoutPrefillFromUser(user),
      checkoutUrl: subscription.short_url,
      status: subscription.status,
    });
  } catch (error) {
    const message = formatRazorpayCaughtError(error);
    console.error("Error in billing/create-subscription:", error);
    const body = { error: message };
    if (process.env.NODE_ENV === "development") {
      body.details =
        error && typeof error === "object" ? error : { message: String(error) };
    }
    return NextResponse.json(body, { status: 500 });
  }
}
