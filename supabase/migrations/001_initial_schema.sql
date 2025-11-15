-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Shops table
CREATE TABLE shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  address TEXT,
  phone TEXT,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menus table
CREATE TABLE menus (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES shops(id) ON DELETE CASCADE NOT NULL,
  original_image_url TEXT,
  status TEXT DEFAULT 'processing' CHECK (status IN ('processing', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Menu items table
CREATE TABLE menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  menu_id UUID REFERENCES menus(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2),
  image_url TEXT,
  image_type TEXT DEFAULT 'ai' CHECK (image_type IN ('ai', 'uploaded')),
  is_active BOOLEAN DEFAULT true,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_shops_owner_id ON shops(owner_id);
CREATE INDEX idx_shops_slug ON shops(slug);
CREATE INDEX idx_menus_shop_id ON menus(shop_id);
CREATE INDEX idx_menu_items_menu_id ON menu_items(menu_id);
CREATE INDEX idx_menu_items_active ON menu_items(is_active);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to auto-update updated_at
CREATE TRIGGER update_shops_updated_at BEFORE UPDATE ON shops
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menus_updated_at BEFORE UPDATE ON menus
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_menu_items_updated_at BEFORE UPDATE ON menu_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies for shops
CREATE POLICY "Users can view their own shops" ON shops
  FOR SELECT USING (auth.uid() = owner_id);

CREATE POLICY "Users can create their own shops" ON shops
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Users can update their own shops" ON shops
  FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Users can delete their own shops" ON shops
  FOR DELETE USING (auth.uid() = owner_id);

-- Public can view shops by slug
CREATE POLICY "Public can view shops by slug" ON shops
  FOR SELECT USING (true);

-- RLS Policies for menus
CREATE POLICY "Users can view menus of their shops" ON menus
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM shops WHERE shops.id = menus.shop_id AND shops.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can create menus for their shops" ON menus
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM shops WHERE shops.id = menus.shop_id AND shops.owner_id = auth.uid()
    )
  );

CREATE POLICY "Users can update menus of their shops" ON menus
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM shops WHERE shops.id = menus.shop_id AND shops.owner_id = auth.uid()
    )
  );

-- Public can view menus of public shops
CREATE POLICY "Public can view menus" ON menus
  FOR SELECT USING (true);

-- RLS Policies for menu_items
CREATE POLICY "Users can manage menu items of their shops" ON menu_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id AND s.owner_id = auth.uid()
    )
  );

-- Public can view active menu items
CREATE POLICY "Public can view active menu items" ON menu_items
  FOR SELECT USING (
    is_active = true AND
    EXISTS (
      SELECT 1 FROM menus m
      JOIN shops s ON m.shop_id = s.id
      WHERE m.id = menu_items.menu_id
    )
  );

