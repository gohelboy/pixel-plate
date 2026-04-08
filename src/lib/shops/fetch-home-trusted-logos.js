/**
 * Shops that have a logo image, for the home page "Trusted by" strip (public RLS read).
 * @param {import("@supabase/supabase-js").SupabaseClient} supabase
 * @param {number} limit
 */
export async function fetchHomeTrustedShopLogos(supabase, limit = 5) {
  const { data, error } = await supabase
    .from("shops")
    .select("id, name, slug, image_url")
    .not("image_url", "is", null)
    .order("updated_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw error;
  }
  return data ?? [];
}
