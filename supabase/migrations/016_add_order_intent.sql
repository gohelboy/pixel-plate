ALTER TABLE shops
  ADD COLUMN IF NOT EXISTS order_intent_enabled BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS order_intent_mode TEXT
    CHECK (order_intent_mode IN ('whatsapp', 'phone', 'upi', 'custom_url')),
  ADD COLUMN IF NOT EXISTS order_intent_label TEXT,
  ADD COLUMN IF NOT EXISTS order_intent_value TEXT,
  ADD COLUMN IF NOT EXISTS order_intent_message TEXT;

ALTER TABLE catalog_events
  DROP CONSTRAINT IF EXISTS catalog_events_event_type_check;

ALTER TABLE catalog_events
  ADD CONSTRAINT catalog_events_event_type_check CHECK (
    event_type IN (
      'catalog_view',
      'item_click',
      'search_used',
      'contact_phone_click',
      'contact_maps_click',
      'contact_instagram_click',
      'upi_expand',
      'upi_pay_click',
      'order_intent_click'
    )
  );

DROP FUNCTION IF EXISTS get_shop_analytics_summary(UUID, INTEGER);

CREATE OR REPLACE FUNCTION get_shop_analytics_summary(
  p_shop_id UUID,
  p_days INTEGER DEFAULT 7
)
RETURNS TABLE (
  catalog_views BIGINT,
  qr_visits BIGINT,
  item_clicks BIGINT,
  searches BIGINT,
  contact_clicks BIGINT,
  phone_clicks BIGINT,
  map_clicks BIGINT,
  instagram_clicks BIGINT,
  upi_clicks BIGINT,
  order_intent_clicks BIGINT
)
LANGUAGE sql
SECURITY INVOKER
SET search_path = public
AS $$
  SELECT
    COUNT(*) FILTER (WHERE ce.event_type = 'catalog_view') AS catalog_views,
    COUNT(*) FILTER (
      WHERE ce.event_type = 'catalog_view' AND ce.source = 'qr'
    ) AS qr_visits,
    COUNT(*) FILTER (WHERE ce.event_type = 'item_click') AS item_clicks,
    COUNT(*) FILTER (WHERE ce.event_type = 'search_used') AS searches,
    COUNT(*) FILTER (
      WHERE ce.event_type IN (
        'contact_phone_click',
        'contact_maps_click',
        'contact_instagram_click'
      )
    ) AS contact_clicks,
    COUNT(*) FILTER (WHERE ce.event_type = 'contact_phone_click') AS phone_clicks,
    COUNT(*) FILTER (WHERE ce.event_type = 'contact_maps_click') AS map_clicks,
    COUNT(*) FILTER (
      WHERE ce.event_type = 'contact_instagram_click'
    ) AS instagram_clicks,
    COUNT(*) FILTER (WHERE ce.event_type = 'upi_pay_click') AS upi_clicks,
    COUNT(*) FILTER (
      WHERE ce.event_type = 'order_intent_click'
    ) AS order_intent_clicks
  FROM catalog_events ce
  JOIN shops s
    ON s.id = ce.shop_id
  WHERE ce.shop_id = p_shop_id
    AND s.owner_id = auth.uid()
    AND ce.occurred_at >= NOW() - (GREATEST(COALESCE(p_days, 7), 1) || ' days')::INTERVAL;
$$;

GRANT EXECUTE ON FUNCTION get_shop_analytics_summary(UUID, INTEGER) TO authenticated;
