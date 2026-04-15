CREATE TABLE IF NOT EXISTS catalog_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES shops(id) ON DELETE CASCADE NOT NULL,
  menu_item_id UUID,
  event_type TEXT NOT NULL CHECK (
    event_type IN (
      'catalog_view',
      'item_click',
      'search_used',
      'contact_phone_click',
      'contact_maps_click',
      'contact_instagram_click',
      'upi_expand',
      'upi_pay_click'
    )
  ),
  source TEXT NOT NULL DEFAULT 'direct' CHECK (
    source IN ('direct', 'qr', 'share', 'unknown')
  ),
  session_id TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_catalog_events_shop_occurred_at
  ON catalog_events (shop_id, occurred_at DESC);

CREATE INDEX IF NOT EXISTS idx_catalog_events_shop_type_occurred_at
  ON catalog_events (shop_id, event_type, occurred_at DESC);

CREATE INDEX IF NOT EXISTS idx_catalog_events_shop_source_occurred_at
  ON catalog_events (shop_id, source, occurred_at DESC);

CREATE INDEX IF NOT EXISTS idx_catalog_events_menu_item_occurred_at
  ON catalog_events (menu_item_id, occurred_at DESC)
  WHERE menu_item_id IS NOT NULL;

ALTER TABLE catalog_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can view analytics for their shops" ON catalog_events
  FOR SELECT USING (
    EXISTS (
      SELECT 1
      FROM shops
      WHERE shops.id = catalog_events.shop_id
        AND shops.owner_id = auth.uid()
    )
  );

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
  upi_clicks BIGINT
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
    COUNT(*) FILTER (WHERE ce.event_type = 'upi_pay_click') AS upi_clicks
  FROM catalog_events ce
  JOIN shops s
    ON s.id = ce.shop_id
  WHERE ce.shop_id = p_shop_id
    AND s.owner_id = auth.uid()
    AND ce.occurred_at >= NOW() - (GREATEST(COALESCE(p_days, 7), 1) || ' days')::INTERVAL;
$$;

GRANT EXECUTE ON FUNCTION get_shop_analytics_summary(UUID, INTEGER) TO authenticated;
