import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { fetchUserSubscription } from "@/lib/api/queries";
import {
  FREE_PLAN_CODE,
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

    return NextResponse.json({
      hasAccess: hasAccess(subscription),
      planDisplayName: getPlanDisplayName(planCode),
      status: subscription?.status || "inactive",
      amountInr: 199,
    });
  } catch (error) {
    console.error("Error in billing/status:", error);
    return NextResponse.json(
      { error: error.message || "Failed to load billing status" },
      { status: 500 },
    );
  }
}
