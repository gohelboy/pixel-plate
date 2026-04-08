-- Add UPI QR image URL for shop-level scan-to-pay.
ALTER TABLE shops ADD COLUMN IF NOT EXISTS upi_qr_url TEXT;

COMMENT ON COLUMN shops.upi_qr_url IS 'Public URL to shop UPI QR image for customer payments';
