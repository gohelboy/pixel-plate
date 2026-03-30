"use client";

import { MenuItemCard } from "@/components/menu/menu-item-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { createClient } from "@/lib/supabase/client";
import {
  ChevronLeft,
  Loader2,
  MapPin,
  Menu,
  Phone,
  Search,
  Store,
  Utensils,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

// Animation wrapper
function AnimatedSection({ children, delay = 0, className = "" }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-[opacity,transform] duration-700 motion-safe:ease-out cubic-bezier(0.22, 1, 0.36, 1) ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-95"
      } motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100 ${className}`}
    >
      {children}
    </div>
  );
}

export function PublicMenuView({ slug }) {
  const [shop, setShop] = useState(null);
  const [menus, setMenus] = useState([]);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const supabase = createClient();

  useEffect(() => {
    if (slug) {
      loadMenuData();
    }
  }, [slug]);

  const loadMenuData = async () => {
    try {
      // Get shop by slug
      const { data: shopData, error: shopError } = await supabase
        .from("shops")
        .select("*")
        .eq("slug", slug)
        .single();

      if (shopError || !shopData) {
        setError("Shop not found");
        setLoading(false);
        return;
      }

      setShop(shopData);

      // Get all completed menus for this shop
      const { data: menusData, error: menusError } = await supabase
        .from("menus")
        .select("*")
        .eq("shop_id", shopData.id)
        .eq("status", "completed")
        .order("created_at", { ascending: false });

      if (menusError) {
        console.error("Error loading menus:", menusError);
        setError("Failed to load menu");
        setLoading(false);
        return;
      }

      setMenus(menusData || []);

      // Get all active menu items from all menus
      if (menusData && menusData.length > 0) {
        const menuIds = menusData.map((m) => m.id);
        const { data: itemsData, error: itemsError } = await supabase
          .from("menu_items")
          .select("*")
          .in("menu_id", menuIds)
          .eq("is_active", true)
          .order("display_order", { ascending: true });

        if (itemsError) {
          console.error("Error loading menu items:", itemsError);
        } else {
          setMenuItems(itemsData || []);
        }
      }
    } catch (err) {
      console.error("Error:", err);
      setError("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return menuItems;
    const query = searchQuery.toLowerCase();
    return menuItems.filter(
      (item) =>
        item.name?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query),
    );
  }, [menuItems, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4] text-lg font-medium">
            Loading menu…
          </p>
        </div>
      </div>
    );
  }

  if (error || !shop) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        <Card className="relative p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 max-w-md shadow-xl">
          <div className="w-20 h-20 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Utensils className="h-10 w-10 text-orange-500" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-3 text-[#2C2C2C] dark:text-[#FAF8F3]">
            Menu Not Found
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mb-6">
            {error ||
              "The menu you are looking for is not available or has been removed."}
          </p>
          <Link href="/shops">
            <Button className="rounded-full bg-orange-500 hover:bg-orange-600">
              Browse Other Restaurants
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20 pb-20">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
      </div>

      {/* Banner / Hero Section */}
      <div className="relative h-[300px] sm:h-[400px] w-full overflow-hidden z-10">
        {shop.banner_url ? (
          <img
            src={shop.banner_url}
            alt={`${shop.name} banner`}
            width={1200}
            height={500}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-linear-to-br from-orange-100 to-orange-200 dark:from-zinc-800 dark:to-zinc-900" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-[#FAF8F3] dark:from-[#0A0A0A] via-transparent to-transparent opacity-90" />

        {/* Back Button */}
        <Link
          href="/shops"
          aria-label="Back to shops"
          className="absolute top-6 left-6 z-20"
        >
          <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-transform hover:scale-105 shadow-lg">
            <ChevronLeft className="h-6 w-6" />
          </div>
        </Link>
      </div>

      {/* Sticky Header Group */}
      <div className="container mx-auto px-4 z-20 -mt-32 sm:-mt-40 sticky top-0 transition-transform duration-300 pt-4">
        <AnimatedSection delay={0}>
          {/* Shop Info Card */}
          <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl p-4 sm:p-8 border border-white/20 dark:border-zinc-700/30 shadow-2xl max-w-4xl mx-auto mb-4 sm:mb-8">
            <div className="flex flex-row items-start gap-4 text-left">
              {/* Logo */}
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-white dark:border-zinc-800 shadow-lg bg-white dark:bg-zinc-950">
                  {shop.image_url ? (
                    <img
                      src={shop.image_url}
                      alt={shop.name}
                      width={256}
                      height={256}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Store
                        className="h-8 w-8 sm:h-10 sm:w-10 text-orange-500"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0 pt-1 sm:pt-2">
                <h1 className="text-2xl sm:text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-1 sm:mb-2 tracking-tight line-clamp-1">
                  {shop.name}
                </h1>
                <p className="text-zinc-600 dark:text-zinc-400 mb-2 sm:mb-4 leading-relaxed max-w-2xl text-sm sm:text-base line-clamp-2">
                  {shop.description ||
                    "Welcome to our digital menu. Browse our selection of delicious items below."}
                </p>

                <div className="hidden sm:flex flex-wrap items-center justify-start gap-3">
                  {shop.address && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-sm text-orange-700 dark:text-orange-400">
                      <MapPin className="h-4 w-4" />
                      <span>{shop.address}</span>
                    </div>
                  )}
                  {shop.phone && (
                    <a
                      href={`tel:${shop.phone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    >
                      <Phone className="h-4 w-4" />
                      <span>{shop.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Contact Info - Below */}
            <div className="flex sm:hidden flex-wrap items-center gap-2 mt-4">
              {shop.address && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-xs text-orange-700 dark:text-orange-400 max-w-full truncate">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{shop.address}</span>
                </div>
              )}
              {shop.phone && (
                <a
                  href={`tel:${shop.phone}`}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-700 dark:text-zinc-300"
                >
                  <Phone className="h-3 w-3 shrink-0" />
                  <span>{shop.phone}</span>
                </a>
              )}
            </div>
          </div>

          {/* Search & Stats Bar - Sticky inside the wrapper */}
          {menuItems.length > 0 && (
            <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-lg p-2 flex items-center gap-2 max-w-4xl mx-auto">
              <div className="flex-1 relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-orange-500 transition-colors" />
                <label htmlFor="menu-search" className="sr-only">
                  Search menu items
                </label>
                <input
                  id="menu-search"
                  type="text"
                  placeholder="Search menu items..."
                  name="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search menu items"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full h-10 pl-10 pr-4 bg-transparent rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40 focus-visible:ring-offset-0 text-[#2C2C2C] dark:text-[#FAF8F3] placeholder:text-zinc-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
                  >
                    <X className="h-3.5 w-3.5 text-zinc-500" />
                  </button>
                )}
              </div>
              <div className="hidden sm:flex items-center px-4 text-sm font-medium text-zinc-500 border-l border-zinc-200 dark:border-zinc-700 h-6">
                {filteredItems.length}{" "}
                {filteredItems.length === 1 ? "Item" : "Items"}
              </div>
            </div>
          )}
        </AnimatedSection>
      </div>

      {/* Menu Content */}
      <div className="container mx-auto px-4 mt-8 relative z-10">
        <div className="max-w-4xl mx-auto">
          {menuItems.length === 0 ? (
            <AnimatedSection delay={200}>
              <EmptyState
                icon={Utensils}
                title="No Menu Items"
                description="This menu is currently empty. Please check back later."
                className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-dashed mt-8"
              />
            </AnimatedSection>
          ) : (
            <>
              {/* Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredItems.map((item, index) => (
                  <MenuItemCard
                    key={item.id}
                    item={item}
                    index={index}
                    currency={shop?.currency}
                  />
                ))}
              </div>

              {filteredItems.length === 0 && (
                <div className="text-center py-20">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 mb-4">
                    <Search className="h-8 w-8 text-zinc-400" />
                  </div>
                  <h3 className="text-lg font-medium text-[#2C2C2C] dark:text-[#FAF8F3]">
                    No items found
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 mt-1">
                    Try searching for something else
                  </p>
                  <Button
                    variant="link"
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="mt-2 text-orange-600 dark:text-orange-500"
                  >
                    Clear Search
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Branding Footer */}
      <footer className="mt-20 py-8 text-center relative z-10">
        <Link
          href="https://dwarkesh.vercel.app/"
          target="_blank"
          className="inline-flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Made by
          </span>
          <span className="text-sm font-bold text-[#2C2C2C] dark:text-[#FAF8F3] flex items-center gap-1">
            <Menu className="h-3 w-3" />
            @gohelboy
          </span>
        </Link>
        {/* <Link
          href="/"
          className="inline-flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Powered by
          </span>
          <span className="text-sm font-bold text-[#2C2C2C] dark:text-[#FAF8F3] flex items-center gap-1">
            <Menu className="h-3 w-3" />
            pexelplate
          </span>
        </Link> */}
      </footer>
    </div>
  );
}
