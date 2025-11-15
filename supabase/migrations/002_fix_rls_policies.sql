-- Fix RLS Policies for menu_items
-- The issue is that FOR ALL with USING doesn't work for INSERT operations
-- We need separate policies for INSERT (WITH CHECK) and other operations (USING)

-- Drop the existing menu_items policy
DROP POLICY IF EXISTS "Users can manage menu items of their shops" ON menu_items;

-- Create separate policies for menu_items
-- INSERT policy (uses WITH CHECK)
CREATE POLICY "Users can insert menu items of their shops" ON menu_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id AND s.owner_id = auth.uid()
    )
  );

-- SELECT policy (uses USING)
CREATE POLICY "Users can view menu items of their shops" ON menu_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id AND s.owner_id = auth.uid()
    )
  );

-- UPDATE policy (uses USING)
CREATE POLICY "Users can update menu items of their shops" ON menu_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id AND s.owner_id = auth.uid()
    )
  );

-- DELETE policy (uses USING)
CREATE POLICY "Users can delete menu items of their shops" ON menu_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id AND s.owner_id = auth.uid()
    )
  );

-- Also fix menus INSERT policy to ensure it works correctly
-- Drop and recreate to be safe
DROP POLICY IF EXISTS "Users can create menus for their shops" ON menus;

CREATE POLICY "Users can create menus for their shops" ON menus
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM shops WHERE shops.id = menus.shop_id AND shops.owner_id = auth.uid()
    )
  );

