/**
 * Supabase queries for the public menu page (by shop slug).
 * @param {import("@supabase/supabase-js").SupabaseClient} supabase
 */

export function fetchShopBySlug(supabase, slug) {
  return supabase.from("shops").select("*").eq("slug", slug).single();
}

export function fetchCompletedMenusForShop(supabase, shopId) {
  return supabase
    .from("menus")
    .select("id")
    .eq("shop_id", shopId)
    .eq("status", "completed")
    .order("created_at", { ascending: false });
}

export function fetchActiveItemsForMenuIds(supabase, menuIds) {
  if (menuIds.length === 0) {
    return Promise.resolve({ data: [], error: null });
  }
  return supabase
    .from("menu_items")
    .select("*")
    .in("menu_id", menuIds)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
}
