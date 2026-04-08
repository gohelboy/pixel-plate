import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { fetchUserSubscription } from "@/lib/api/queries";
import {
  FREE_PLAN_CODE,
  canCancelPaidSubscription,
  getPlanDisplayName,
  hasAccess,
} from "@/lib/billing/constants";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) return auth.response;

    const { user } = auth;
    const { data: subscription, error } = await fetchUserSubscription(
      supabase,
      user.id,
    );

    if (error) {
      return NextResponse.json(
        { error: "Failed to load billing status" },
        { status: 500 },
      );
    }

    const planCode = subscription?.plan_code || FREE_PLAN_CODE;

    const access = hasAccess(subscription);

    return NextResponse.json({
      hasAccess: access,
      planDisplayName: getPlanDisplayName(planCode),
      status: subscription?.status || "inactive",
      amountInr: 199,
      canCancel: canCancelPaidSubscription(subscription),
      cancelAtPeriodEnd: Boolean(subscription?.cancel_at_period_end),
      currentPeriodEnd: subscription?.current_period_end ?? null,
      isComplimentary: Boolean(subscription?.is_free && access),
    });
  } catch (error) {
    console.error("Error in billing/status:", error);
    return NextResponse.json(
      { error: error.message || "Failed to load billing status" },
      { status: 500 },
    );
  }
}
