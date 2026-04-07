/**
 * Shop rows the authenticated user owns (RLS-friendly).
 * @param {import("@supabase/supabase-js").SupabaseClient} supabase
 * @param {string} userId
 * @param {string} shopId
 * @param {string} columns
 */
export function fetchOwnedShop(supabase, userId, shopId, columns) {
  return supabase
    .from("shops")
    .select(columns)
    .eq("id", shopId)
    .eq("owner_id", userId)
    .single();
}

/**
 * Single menu item (ownership enforced by RLS).
 * @param {import("@supabase/supabase-js").SupabaseClient} supabase
 * @param {string} itemId
 * @param {string} columns
 */
export function fetchMenuItemById(supabase, itemId, columns) {
  return supabase.from("menu_items").select(columns).eq("id", itemId).single();
}

/**
 * Subscription row for an authenticated user.
 * @param {import("@supabase/supabase-js").SupabaseClient} supabase
 * @param {string} userId
 */
export function fetchUserSubscription(supabase, userId) {
  return supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle();
}
