-- Add DELETE policy for menus
-- This allows shop owners to delete their menus

CREATE POLICY "Users can delete menus of their shops" ON menus
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM shops WHERE shops.id = menus.shop_id AND shops.owner_id = auth.uid()
    )
  );

