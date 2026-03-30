"use client";

import { ShopCard } from "@/components/shops/shop-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { createClient } from "@/lib/supabase/client";
import { Loader2, Menu, Search, Store, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// Animation wrapper
function AnimatedSection({ children, delay = 0, className = "" }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-1000 cubic-bezier(0.22, 1, 0.36, 1) ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-95"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function ShopsPage() {
  const [shops, setShops] = useState([]);
  const [filteredShops, setFilteredShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const supabase = createClient();
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadShops();
    checkUser();
  }, []);

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    setUser(user);
  };

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredShops(shops);
    } else {
      const query = searchQuery.toLowerCase();
      const filtered = shops.filter(
        (shop) =>
          shop.name.toLowerCase().includes(query) ||
          shop.description?.toLowerCase().includes(query) ||
          shop.address?.toLowerCase().includes(query),
      );
      setFilteredShops(filtered);
    }
  }, [searchQuery, shops]);

  const loadShops = async () => {
    try {
      // Fetch shops
      const { data: shopsData, error } = await supabase
        .from("shops")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading shops:", error);
        setLoading(false);
        return;
      }

      if (!shopsData || shopsData.length === 0) {
        setShops([]);
        setFilteredShops([]);
        setLoading(false);
        return;
      }

      // Fetch item counts efficiently
      const shopIds = shopsData.map((s) => s.id);

      // 1. Get completed menus for all shops
      const { data: menus } = await supabase
        .from("menus")
        .select("id, shop_id")
        .in("shop_id", shopIds)
        .eq("status", "completed");

      let shopsWithCounts = shopsData;

      if (menus && menus.length > 0) {
        const menuIds = menus.map((m) => m.id);

        const { data: items } = await supabase
          .from("menu_items")
          .select("menu_id")
          .in("menu_id", menuIds)
          .eq("is_active", true);

        const menuCounts = {};
        items?.forEach((item) => {
          menuCounts[item.menu_id] = (menuCounts[item.menu_id] || 0) + 1;
        });

        const shopCounts = {};
        menus.forEach((menu) => {
          const count = menuCounts[menu.id] || 0;
          shopCounts[menu.shop_id] = (shopCounts[menu.shop_id] || 0) + count;
        });

        shopsWithCounts = shopsData.map((shop) => ({
          ...shop,
          items_count: shopCounts[shop.id] || 0,
        }));
      } else {
        shopsWithCounts = shopsData.map((shop) => ({
          ...shop,
          items_count: 0,
        }));
      }

      setShops(shopsWithCounts);
      setFilteredShops(shopsWithCounts);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4] text-lg font-medium">
            Curating best places...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[120px] dark:bg-orange-900/10"></div>
      </div>

      {/* Floating Navigation */}
      <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="w-full max-w-3xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-orange-100 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-none transition-all duration-300 hover:shadow-lg hover:bg-white/90 dark:hover:bg-zinc-900/90">
          <div className="px-4 py-2.5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-md ring-2 ring-white dark:ring-zinc-900">
                <Menu className="h-4 w-4 text-white" />
              </div>
              <span className="text-base font-bold tracking-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
                pexelplate
              </span>
            </Link>

            <div className="flex items-center gap-2">
              {!user ? (
                <>
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full text-zinc-600 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-500"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button
                      size="sm"
                      className="rounded-full bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-lg px-4"
                    >
                      Get Started
                    </Button>
                  </Link>
                </>
              ) : (
                <Link href="/dashboard">
                  <Button
                    size="sm"
                    className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md px-4"
                  >
                    Dashboard
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Search Section */}
      <div className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection delay={0}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-orange-600 dark:text-orange-400 text-xs font-medium mb-6">
              <Store className="h-3 w-3" />
              <span>Discover Local Gems</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-6 tracking-tight">
              Find your next <br className="hidden sm:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500">
                favorite meal
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
              <div className="relative flex items-center bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-orange-100 dark:border-white/10 overflow-hidden h-14 sm:h-16">
                <div className="pl-4 sm:pl-6 text-zinc-400">
                  <Search className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <input
                  type="text"
                  placeholder="Search for restaurants, cafes, or cuisines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-full px-4 sm:px-6 bg-transparent border-none focus:outline-none text-[#2C2C2C] dark:text-[#FAF8F3] placeholder:text-zinc-400 text-base sm:text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="p-2 mr-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                  >
                    <X className="h-5 w-5 text-zinc-400" />
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-4">
              {filteredShops.length}{" "}
              {filteredShops.length === 1 ? "restaurant" : "restaurants"}{" "}
              available near you
            </p>
          </AnimatedSection>
        </div>
      </div>

      {/* Shops Grid */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
        {filteredShops.length === 0 ? (
          <AnimatedSection delay={200}>
            <EmptyState
              icon={searchQuery ? Search : Store}
              title={
                searchQuery ? "No restaurants found" : "No restaurants yet"
              }
              description={
                searchQuery
                  ? `We couldn't find anything matching "${searchQuery}"`
                  : "Be the first to join our platform!"
              }
              className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-dashed"
            />
          </AnimatedSection>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredShops.map((shop, index) => (
              <ShopCard key={shop.id} shop={shop} index={index} />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-200/50 dark:border-zinc-800/50 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm py-12 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-sm transition-transform group-hover:scale-110">
              <Menu className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              pexelplate
            </span>
          </Link>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()}{" "}
            <Link
              href="https://dwarkesh.vercel.app/"
              target="_blank"
              className="hover:text-orange-500 transition-colors"
            >
              @gohelboy
            </Link>
            . All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
