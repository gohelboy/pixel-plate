import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { FREE_PLAN_CODE } from "@/lib/billing/constants";
import { createAdminClient } from "@/lib/supabase/admin";

function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ""), "utf8");
  const right = Buffer.from(String(b ?? ""), "utf8");
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    String(value ?? ""),
  );
}

/**
 * Admin-only endpoint for promo/beta free access grants.
 * Requires header: x-admin-grant-key = GRANT_FREE_ACCESS_KEY
 */
export async function POST(request) {
  try {
    const expectedKey = process.env.GRANT_FREE_ACCESS_KEY;
    if (!expectedKey) {
      console.error("GRANT_FREE_ACCESS_KEY is not configured.");
      return NextResponse.json(
        { error: "Grant access is not configured" },
        { status: 500 },
      );
    }

    const adminKey = request.headers.get("x-admin-grant-key");
    if (!adminKey || !safeEqual(adminKey, expectedKey)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const userId = body?.userId;
    if (!isUuid(userId)) {
      return NextResponse.json(
        { error: "Missing or invalid userId" },
        { status: 400 },
      );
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
      { error: "Failed to grant free access" },
      { status: 500 },
    );
  }
}
