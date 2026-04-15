import { createClient } from "@/lib/supabase/client";

export function makeDashboardMenuDetailQueryKey(menuId) {
  return ["dashboard", "menu", menuId, "detail"];
}

export async function fetchDashboardMenuDetail(menuId) {
  const supabase = createClient();
  const { data: menuData, error: menuError } = await supabase
    .from("menus")
    .select("shop_id")
    .eq("id", menuId)
    .single();

  if (menuError) {
    throw menuError;
  }

  let shopCurrency = "USD";

  if (menuData?.shop_id) {
    const { data: shopData, error: shopError } = await supabase
      .from("shops")
      .select("currency")
      .eq("id", menuData.shop_id)
      .single();

    if (shopError) {
      throw shopError;
    }

    if (shopData?.currency) {
      shopCurrency = shopData.currency;
    }
  }

  const { data: menuItems, error: menuItemsError } = await supabase
    .from("menu_items")
    .select("*")
    .eq("menu_id", menuId)
    .order("display_order", { ascending: true });

  if (menuItemsError) {
    throw menuItemsError;
  }

  return {
    shopCurrency,
    menuItems: menuItems || [],
  };
}
