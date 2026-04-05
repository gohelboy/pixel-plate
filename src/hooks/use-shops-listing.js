"use client";

import { createClient } from "@/lib/supabase/client";
import { loadShopsWithItemCounts } from "@/lib/shops/load-shops-with-item-counts";
import { useEffect, useMemo, useState } from "react";

function filterShopsByQuery(shops, query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return shops;
  }
  return shops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(q) ||
      shop.description?.toLowerCase().includes(q) ||
      shop.address?.toLowerCase().includes(q),
  );
}

export function useShopsListing() {
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const supabase = createClient();

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const data = await loadShopsWithItemCounts(supabase);
        if (!cancelled) {
          setShops(data);
        }
      } catch (err) {
        console.error("Error loading shops:", err);
        if (!cancelled) {
          setShops([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [supabase]);

  const filteredShops = useMemo(
    () => filterShopsByQuery(shops, searchQuery),
    [shops, searchQuery],
  );

  return {
    shops,
    filteredShops,
    loading,
    searchQuery,
    setSearchQuery,
  };
}
