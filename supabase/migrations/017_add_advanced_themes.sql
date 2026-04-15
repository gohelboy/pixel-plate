-- Add advanced theme field.
ALTER TABLE shops
  ADD COLUMN IF NOT EXISTS theme_name TEXT DEFAULT 'classic';

COMMENT ON COLUMN shops.theme_name IS 'Selected theme preset: classic, minimal, midnight, cafe, neon, candy, ocean, luxury';
