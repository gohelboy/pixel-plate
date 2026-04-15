import { createClient } from "@/lib/supabase/client";

export function makeOwnedShopQueryKey(columns = "*", options = {}) {
  const { redirectOnMissingShop = true } = options;
  return ["dashboard", "owned-shop", columns, redirectOnMissingShop];
}

export async function fetchOwnedShopForDashboard(columns = "*", options = {}) {
  const { redirectOnMissingShop = true } = options;
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      shop: null,
      redirectTo: "/login",
      missingShop: false,
    };
  }

  const { data, error } = await supabase
    .from("shops")
    .select(columns)
    .eq("owner_id", user.id)
    .single();

  if (error && error.code !== "PGRST116") {
    throw error;
  }

  if (!data) {
    return {
      shop: null,
      redirectTo: redirectOnMissingShop ? "/dashboard/shop" : null,
      missingShop: true,
    };
  }

  return {
    shop: data,
    redirectTo: null,
    missingShop: false,
  };
}
