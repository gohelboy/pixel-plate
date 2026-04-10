"use client";

import { useMemo, useState } from "react";
import { usePublicMenuData } from "@/hooks/use-public-menu-data";
import { filterMenuItemsByQuery } from "@/lib/menu/filter-menu-items";

import { AnimatedSection } from "./public-menu/animated-section";
import { PublicMenuBrandFooter } from "./public-menu/brand-footer";
import { PublicMenuHeroBanner } from "./public-menu/hero-banner";
import { PublicMenuLoadingView } from "./public-menu/loading-view";
import { PublicMenuItemsSection } from "./public-menu/menu-items-section";
import { PublicMenuSearchBar } from "./public-menu/menu-search-bar";
import { PublicMenuNotFoundView } from "./public-menu/not-found-view";
import { PageBackgroundPattern } from "./public-menu/page-background";
import { PublicMenuShopInfoCard } from "./public-menu/shop-info-card";

export function PublicMenuView({ slug }) {
  const { shop, menuItems, loading, error } = usePublicMenuData(slug);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(
    () => filterMenuItemsByQuery(menuItems, searchQuery),
    [menuItems, searchQuery],
  );

  if (loading) {
    return <PublicMenuLoadingView />;
  }

  if (error || !shop) {
    return <PublicMenuNotFoundView message={error} />;
  }

  const accentColor = shop.theme_color || "#f97316";
  const layoutMode = shop.layout_mode || "grid";

  return (
    <div
      className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-[color-mix(in_srgb,var(--shop-accent)_20%,transparent)] pb-20"
      style={{ "--shop-accent": accentColor }}
    >
      <PageBackgroundPattern />

      <PublicMenuHeroBanner
        shopName={shop.name}
        bannerUrl={shop.banner_url}
        accentColor={accentColor}
      />

      <div className="relative z-20 -mt-32 sm:-mt-40 pt-4">
        <div className="container mx-auto px-4">
          <AnimatedSection delay={0}>
            <PublicMenuShopInfoCard shop={shop} />
          </AnimatedSection>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {menuItems.length > 0 ? (
            <div className="sticky top-0 z-30 pt-3 pb-3 -mx-4 px-4 ">
              <PublicMenuSearchBar
                shop={shop}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onClear={() => setSearchQuery("")}
                filteredCount={filteredItems.length}
              />
            </div>
          ) : null}

          <div className="max-w-4xl md:max-w-7xl mx-auto mt-8">
            <PublicMenuItemsSection
              menuItems={menuItems}
              filteredItems={filteredItems}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery("")}
              currency={shop.currency}
              layoutMode={layoutMode}
            />
          </div>
        </div>
      </div>

      <PublicMenuBrandFooter />
    </div>
  );
}
