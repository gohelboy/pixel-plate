"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { loadShopsWithItemCounts } from "@/lib/shops/load-shops-with-item-counts";
import { createClient } from "@/lib/supabase/client";

function filterShopsByQuery(shops, query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return shops;
  }
  return shops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(q) ||
      shop.description?.toLowerCase().includes(q) ||
      shop.address?.toLowerCase().includes(q) ||
      shop.instagram_handle?.toLowerCase().includes(q),
  );
}

export function useShopsListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const supabase = createClient();
  const { data: shops = [], isPending } = useQuery({
    queryKey: ["shops", "listing"],
    queryFn: async () => {
      try {
        return await loadShopsWithItemCounts(supabase);
      } catch (err) {
        console.error("Error loading shops:", err);
        return [];
      }
    },
  });

  const filteredShops = useMemo(
    () => filterShopsByQuery(shops, searchQuery),
    [shops, searchQuery],
  );

  return {
    shops,
    filteredShops,
    loading: isPending,
    searchQuery,
    setSearchQuery,
  };
}
