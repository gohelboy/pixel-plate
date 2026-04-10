-- Add brand color and catalog layout customization fields.
ALTER TABLE shops
  ADD COLUMN IF NOT EXISTS theme_color TEXT DEFAULT '#f97316',
  ADD COLUMN IF NOT EXISTS layout_mode TEXT DEFAULT 'grid';

COMMENT ON COLUMN shops.theme_color IS 'Hex accent color for public storefront (e.g. #f97316)';
COMMENT ON COLUMN shops.layout_mode IS 'Public catalog layout: grid | list | showcase';
