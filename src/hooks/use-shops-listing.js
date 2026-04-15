"use client";

import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { loadShopsWithItemCounts } from "@/lib/shops/load-shops-with-item-counts";
import { CATEGORY_MAP } from "@/lib/shop/categories";
import { createClient } from "@/lib/supabase/client";

function filterShops(shops, query, category) {
  let result = shops;

  if (category) {
    result = result.filter((shop) => (shop.category || "other") === category);
  }

  const q = query.trim().toLowerCase();
  if (q) {
    result = result.filter((shop) => {
      const catLabel = CATEGORY_MAP[shop.category || "other"]?.label || "";
      return (
        shop.name.toLowerCase().includes(q) ||
        shop.description?.toLowerCase().includes(q) ||
        shop.address?.toLowerCase().includes(q) ||
        shop.instagram_handle?.toLowerCase().includes(q) ||
        catLabel.toLowerCase().includes(q)
      );
    });
  }

  return result;
}

export function useShopsListing() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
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

  const activeCategories = useMemo(() => {
    const counts = {};
    for (const shop of shops) {
      const cat = shop.category || "other";
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return counts;
  }, [shops]);

  const filteredShops = useMemo(
    () => filterShops(shops, searchQuery, selectedCategory),
    [shops, searchQuery, selectedCategory],
  );

  return {
    shops,
    filteredShops,
    loading: isPending,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    activeCategories,
  };
}
