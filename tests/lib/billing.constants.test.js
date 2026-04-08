const test = require("node:test");
const assert = require("node:assert/strict");

const {
  BILLING_PLAN_CODE,
  canCancelPaidSubscription,
  hasAccess,
} = require("../../src/lib/billing/constants.js");

test("hasAccess returns true for active complimentary plan", () => {
  assert.equal(
    hasAccess({
      is_free: true,
      status: "active",
      plan_code: "FREE",
    }),
    true,
  );
});

test("hasAccess returns true for active paid plan", () => {
  assert.equal(
    hasAccess({
      is_free: false,
      status: "active",
      plan_code: BILLING_PLAN_CODE,
    }),
    true,
  );
});

test("hasAccess returns false for inactive paid plan", () => {
  assert.equal(
    hasAccess({
      is_free: false,
      status: "cancelled",
      plan_code: BILLING_PLAN_CODE,
    }),
    false,
  );
});

test("canCancelPaidSubscription blocks complimentary plans", () => {
  assert.equal(
    canCancelPaidSubscription({
      is_free: true,
      status: "active",
      plan_code: BILLING_PLAN_CODE,
      razorpay_subscription_id: "sub_123",
    }),
    false,
  );
});

test("canCancelPaidSubscription allows active paid subscription", () => {
  assert.equal(
    canCancelPaidSubscription({
      is_free: false,
      status: "active",
      plan_code: BILLING_PLAN_CODE,
      razorpay_subscription_id: "sub_123",
      cancel_at_period_end: false,
    }),
    true,
  );
});

test("canCancelPaidSubscription blocks already scheduled cancellation", () => {
  assert.equal(
    canCancelPaidSubscription({
      is_free: false,
      status: "active",
      plan_code: BILLING_PLAN_CODE,
      razorpay_subscription_id: "sub_123",
      cancel_at_period_end: true,
    }),
    false,
  );
});
