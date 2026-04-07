import { NextResponse } from "next/server";
import { FREE_PLAN_CODE } from "@/lib/billing/constants";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Admin-only endpoint for promo/beta free access grants.
 * Requires header: x-admin-grant-key = GRANT_FREE_ACCESS_KEY
 */
export async function POST(request) {
  try {
    const adminKey = request.headers.get("x-admin-grant-key");
    if (!adminKey || adminKey !== process.env.GRANT_FREE_ACCESS_KEY) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const userId = body?.userId;
    if (!userId) {
      return NextResponse.json({ error: "Missing userId" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { error } = await admin.from("subscriptions").upsert(
      {
        user_id: userId,
        plan_code: FREE_PLAN_CODE,
        plan_id: FREE_PLAN_CODE,
        is_free: true,
        status: "active",
      },
      { onConflict: "user_id" },
    );

    if (error) {
      return NextResponse.json(
        { error: "Failed to grant free access" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in billing/grant-free:", error);
    return NextResponse.json(
      { error: error.message || "Failed to grant free access" },
      { status: 500 },
    );
  }
}
