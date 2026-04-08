-- Add optional UPI ID for shop-level payments.
ALTER TABLE shops ADD COLUMN IF NOT EXISTS upi_id TEXT;

COMMENT ON COLUMN shops.upi_id IS 'Optional UPI ID displayed on public catalog for direct payments';
