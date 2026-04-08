import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { fetchUserSubscription } from "@/lib/api/queries";
import { FREE_PLAN_CODE } from "@/lib/billing/constants";
import { createClient } from "@/lib/supabase/server";

function safeEqual(a, b) {
  const left = Buffer.from(String(a ?? ""), "utf8");
  const right = Buffer.from(String(b ?? ""), "utf8");
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function getAllowedCodes() {
  const single = process.env.FREE_ACCESS_REDEEM_CODE?.trim();
  const csv = process.env.FREE_ACCESS_REDEEM_CODES?.trim();
  const fromCsv = csv
    ? csv
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean)
    : [];

  return [...(single ? [single] : []), ...fromCsv];
}

export async function POST(request) {
  try {
    const allowedCodes = getAllowedCodes();
    if (allowedCodes.length === 0) {
      return NextResponse.json(
        { error: "Free access code redemption is not configured." },
        { status: 503 },
      );
    }

    const body = await request.json().catch(() => ({}));
    const code = String(body?.code ?? "").trim();
    if (!code) {
      return NextResponse.json({ error: "Code is required." }, { status: 400 });
    }

    const isValid = allowedCodes.some((value) => safeEqual(value, code));
    if (!isValid) {
      return NextResponse.json({ error: "Invalid code." }, { status: 400 });
    }

    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) return auth.response;
    const { user } = auth;

    const { data: existing, error: fetchError } = await fetchUserSubscription(
      supabase,
      user.id,
    );
    if (fetchError) {
      return NextResponse.json(
        { error: "Failed to load current subscription." },
        { status: 500 },
      );
    }

    // Keep existing paid subscription rows untouched.
    if (existing?.is_free === false && existing?.razorpay_subscription_id) {
      return NextResponse.json(
        { error: "Paid subscription exists. Cancel it before redeeming code." },
        { status: 409 },
      );
    }

    const { error } = await supabase.from("subscriptions").upsert(
      {
        user_id: user.id,
        plan_code: FREE_PLAN_CODE,
        plan_id: FREE_PLAN_CODE,
        is_free: true,
        status: "active",
        cancel_at_period_end: false,
      },
      { onConflict: "user_id" },
    );

    if (error) {
      return NextResponse.json(
        { error: "Failed to redeem free access code." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in billing/redeem-free-code:", error);
    return NextResponse.json(
      { error: "Failed to redeem free access code." },
      { status: 500 },
    );
  }
}
