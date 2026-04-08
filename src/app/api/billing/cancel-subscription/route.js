import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { fetchUserSubscription } from "@/lib/api/queries";
import {
  BILLING_PLAN_CODE,
  canCancelPaidSubscription,
} from "@/lib/billing/constants";
import { formatRazorpayCaughtError } from "@/lib/billing/razorpay-errors";
import { createRazorpayClient } from "@/lib/billing/razorpay";
import { unixSecondsToIso } from "@/lib/billing/timestamps";
import { createClient } from "@/lib/supabase/server";

/**
 * Cancel the user's paid Pro subscription via Razorpay.
 * Default: cancel at end of current billing period (no further charges; access until then).
 */
export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const cancelAtCycleEnd = body.cancelAtCycleEnd !== false;

    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) return auth.response;

    const { user } = auth;
    const { data: sub, error: fetchError } = await fetchUserSubscription(
      supabase,
      user.id,
    );

    if (fetchError) {
      return NextResponse.json(
        { error: "Failed to load subscription" },
        { status: 500 },
      );
    }

    if (!canCancelPaidSubscription(sub)) {
      return NextResponse.json(
        {
          error:
            "There is no active paid subscription to cancel. Complimentary access cannot be cancelled here.",
        },
        { status: 400 },
      );
    }

    const razorpay = createRazorpayClient();
    let entity;
    try {
      entity = await razorpay.subscriptions.cancel(
        sub.razorpay_subscription_id,
        cancelAtCycleEnd,
      );
    } catch (err) {
      const message = formatRazorpayCaughtError(err);
      console.error("Razorpay cancel subscription:", err);
      return NextResponse.json({ error: message }, { status: 502 });
    }

    const { error: updateError } = await supabase
      .from("subscriptions")
      .update({
        plan_code: BILLING_PLAN_CODE,
        status: entity.status || sub.status,
        is_free: false,
        cancel_at_period_end: Boolean(entity.cancel_at_cycle_end),
        current_period_start: unixSecondsToIso(entity.current_start),
        current_period_end: unixSecondsToIso(entity.current_end),
      })
      .eq("user_id", user.id);

    if (updateError) {
      console.error("subscriptions update after cancel:", updateError);
      return NextResponse.json(
        { error: "Cancelled with Razorpay but failed to update account. Contact support." },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      cancelAtCycleEnd: cancelAtCycleEnd,
      status: entity.status,
      currentPeriodEnd: unixSecondsToIso(entity.current_end),
    });
  } catch (error) {
    console.error("POST /api/billing/cancel-subscription:", error);
    return NextResponse.json(
      { error: error.message || "Failed to cancel subscription" },
      { status: 500 },
    );
  }
}
