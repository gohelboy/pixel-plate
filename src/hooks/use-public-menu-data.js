"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchActiveItemsForMenuIds,
  fetchCompletedMenusForShop,
  fetchShopBySlug,
} from "@/lib/menu/public-menu-queries";
import { createClient } from "@/lib/supabase/client";

/**
 * @param {string | undefined} slug
 */
export function usePublicMenuData(slug) {
  const [shop, setShop] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadMenuData = useCallback(async () => {
    if (!slug) {
      return;
    }

    const supabase = createClient();
    setLoading(true);
    setError(null);
    setShop(null);
    setMenuItems([]);

    try {
      const { data: shopData, error: shopError } = await fetchShopBySlug(
        supabase,
        slug,
      );

      if (shopError || !shopData) {
        setError("Shop not found");
        setShop(null);
        setMenuItems([]);
        return;
      }

      setShop(shopData);

      const { data: menusData, error: menusError } =
        await fetchCompletedMenusForShop(supabase, shopData.id);

      if (menusError) {
        console.error("Error loading menus:", menusError);
        setError("Failed to load menu");
        setMenuItems([]);
        return;
      }

      const menuIds = (menusData || []).map((m) => m.id);

      if (menuIds.length === 0) {
        setMenuItems([]);
        return;
      }

      const { data: itemsData, error: itemsError } =
        await fetchActiveItemsForMenuIds(supabase, menuIds);

      if (itemsError) {
        console.error("Error loading menu items:", itemsError);
        setMenuItems([]);
      } else {
        setMenuItems(itemsData || []);
      }
    } catch (err) {
      console.error("Error:", err);
      setError("An error occurred");
      setShop(null);
      setMenuItems([]);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setShop(null);
      setMenuItems([]);
      setError(null);
      return;
    }
    loadMenuData();
  }, [slug, loadMenuData]);

  return {
    shop,
    menuItems,
    loading,
    error,
    reload: loadMenuData,
  };
}
