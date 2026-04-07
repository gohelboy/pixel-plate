import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { BILLING_PLAN_CODE } from "@/lib/billing/constants";
import { unixSecondsToIso } from "@/lib/billing/timestamps";
import { createAdminClient } from "@/lib/supabase/admin";

function verifySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  const expected = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");
  if (expected.length !== signature.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
}

export async function POST(request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-razorpay-signature");
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;

  if (!verifySignature(rawBody, signature, webhookSecret)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    const payload = JSON.parse(rawBody);
    const subscription = payload?.payload?.subscription?.entity;
    if (!subscription?.id) {
      return NextResponse.json({ success: true });
    }

    const userIdFromNotes = subscription.notes?.user_id || null;
    const admin = createAdminClient();

    let userId = userIdFromNotes;
    if (!userId) {
      const { data: existing } = await admin
        .from("subscriptions")
        .select("user_id")
        .eq("razorpay_subscription_id", subscription.id)
        .maybeSingle();
      userId = existing?.user_id || null;
    }

    if (!userId) {
      return NextResponse.json({ success: true });
    }

    const { error } = await admin.from("subscriptions").upsert(
      {
        user_id: userId,
        plan_code: BILLING_PLAN_CODE,
        plan_id: subscription.plan_id || null,
        is_free: false,
        status: subscription.status || "inactive",
        razorpay_customer_id: subscription.customer_id || null,
        razorpay_subscription_id: subscription.id,
        amount: 19900,
        currency: "INR",
        current_period_start: unixSecondsToIso(subscription.current_start),
        current_period_end: unixSecondsToIso(subscription.current_end),
      },
      { onConflict: "user_id" },
    );

    if (error) {
      console.error("Failed to sync webhook subscription:", error);
      return NextResponse.json(
        { error: "Failed to sync subscription" },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in billing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}
