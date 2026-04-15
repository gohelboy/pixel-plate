"use client";

import { useQuery } from "@tanstack/react-query";
import {
  fetchActiveItemsForMenuIds,
  fetchCompletedMenusForShop,
  fetchShopBySlug,
} from "@/lib/menu/public-menu-queries";
import { createClient } from "@/lib/supabase/client";

const EMPTY_MENU_ITEMS = [];

async function loadPublicMenuData(slug) {
  const supabase = createClient();

  const { data: shopData, error: shopError } = await fetchShopBySlug(
    supabase,
    slug,
  );

  if (shopError || !shopData) {
    throw new Error("Shop not found");
  }

  const { data: menusData, error: menusError } = await fetchCompletedMenusForShop(
    supabase,
    shopData.id,
  );

  if (menusError) {
    console.error("Error loading menus:", menusError);
    throw new Error("Failed to load menu");
  }

  const menuIds = (menusData || []).map((menu) => menu.id);

  if (menuIds.length === 0) {
    return {
      shop: shopData,
      menuItems: EMPTY_MENU_ITEMS,
    };
  }

  const { data: itemsData, error: itemsError } =
    await fetchActiveItemsForMenuIds(supabase, menuIds);

  if (itemsError) {
    console.error("Error loading menu items:", itemsError);
    throw new Error("Failed to load menu");
  }

  return {
    shop: shopData,
    menuItems: itemsData || EMPTY_MENU_ITEMS,
  };
}

/**
 * @param {string | undefined} slug
 */
export function usePublicMenuData(slug) {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["public-menu", slug],
    queryFn: () => loadPublicMenuData(slug),
    enabled: Boolean(slug),
  });

  return {
    shop: data?.shop ?? null,
    menuItems: data?.menuItems ?? EMPTY_MENU_ITEMS,
    loading: Boolean(slug) ? isPending : false,
    error: error?.message ?? null,
    reload: refetch,
  };
}
