-- Add explicit free-plan flags for mixed free + paid access model
ALTER TABLE subscriptions
  ADD COLUMN IF NOT EXISTS is_free BOOLEAN DEFAULT FALSE;

ALTER TABLE subscriptions
  ADD COLUMN IF NOT EXISTS plan_id TEXT;

CREATE INDEX IF NOT EXISTS idx_subscriptions_is_free ON subscriptions(is_free);

