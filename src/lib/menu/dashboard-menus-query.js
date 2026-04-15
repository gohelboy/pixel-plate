import { createClient } from "@/lib/supabase/client";

export const DASHBOARD_MENUS_QUERY_KEY = ["dashboard", "menus"];

export async function fetchDashboardMenusData() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      shop: null,
      menus: [],
      redirectTo: "/login",
      missingShop: false,
    };
  }

  const { data: shopData, error: shopError } = await supabase
    .from("shops")
    .select("id, name, slug")
    .eq("owner_id", user.id)
    .single();

  if (shopError && shopError.code !== "PGRST116") {
    throw shopError;
  }

  if (!shopData) {
    return {
      shop: null,
      menus: [],
      redirectTo: "/dashboard/shop",
      missingShop: true,
    };
  }

  const { data: menusData, error } = await supabase
    .from("menus")
    .select("*")
    .eq("shop_id", shopData.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  const menus = menusData || [];

  if (menus.length === 0) {
    return {
      shop: shopData,
      menus: [],
      redirectTo: null,
      missingShop: false,
    };
  }

  const menuIds = menus.map((menu) => menu.id);
  const { data: countsData, error: countsError } = await supabase
    .from("menu_items")
    .select("menu_id")
    .in("menu_id", menuIds);

  if (countsError) {
    throw countsError;
  }

  const countsMap = {};
  countsData?.forEach((item) => {
    countsMap[item.menu_id] = (countsMap[item.menu_id] || 0) + 1;
  });

  return {
    shop: shopData,
    menus: menus.map((menu) => ({
      ...menu,
      itemsCount: countsMap[menu.id] || 0,
    })),
    redirectTo: null,
    missingShop: false,
  };
}
