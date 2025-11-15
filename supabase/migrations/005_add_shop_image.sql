-- Add image_url (logo/icon) and banner_url columns to shops table
ALTER TABLE shops ADD COLUMN IF NOT EXISTS image_url TEXT;
ALTER TABLE shops ADD COLUMN IF NOT EXISTS banner_url TEXT;

