-- Add category field so shops can be classified by business type.
ALTER TABLE shops
  ADD COLUMN IF NOT EXISTS category TEXT DEFAULT 'other';

COMMENT ON COLUMN shops.category IS 'Business type: restaurant, bakery, grocery, health, fashion, electronics, services, beauty, home, sports, other';
