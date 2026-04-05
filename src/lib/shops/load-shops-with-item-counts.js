/**
 * Fetches all shops and attaches items_count from completed menus + active menu_items.
 */
export async function loadShopsWithItemCounts(supabase) {
  const { data: shopsData, error } = await supabase
    .from("shops")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  if (!shopsData?.length) {
    return [];
  }

  const shopIds = shopsData.map((s) => s.id);

  const { data: menus } = await supabase
    .from("menus")
    .select("id, shop_id")
    .in("shop_id", shopIds)
    .eq("status", "completed");

  if (!menus?.length) {
    return shopsData.map((shop) => ({ ...shop, items_count: 0 }));
  }

  const menuIds = menus.map((m) => m.id);

  const { data: items } = await supabase
    .from("menu_items")
    .select("menu_id")
    .in("menu_id", menuIds)
    .eq("is_active", true);

  const menuCounts = {};
  items?.forEach((item) => {
    menuCounts[item.menu_id] = (menuCounts[item.menu_id] || 0) + 1;
  });

  const shopCounts = {};
  menus.forEach((menu) => {
    const count = menuCounts[menu.id] || 0;
    shopCounts[menu.shop_id] = (shopCounts[menu.shop_id] || 0) + count;
  });

  return shopsData.map((shop) => ({
    ...shop,
    items_count: shopCounts[shop.id] || 0,
  }));
}
