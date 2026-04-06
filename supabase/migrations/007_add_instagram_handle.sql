-- Optional Instagram username (without @), for shop profile links
ALTER TABLE shops ADD COLUMN IF NOT EXISTS instagram_handle TEXT;

COMMENT ON COLUMN shops.instagram_handle IS 'Instagram username without @; used for profile link';
