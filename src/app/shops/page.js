"use client";

import { ShopsFooter } from "@/components/shops/shops-footer";
import { ShopsGridSection } from "@/components/shops/shops-grid-section";
import { ShopsHero } from "@/components/shops/shops-hero";
import { ShopsLoadingView } from "@/components/shops/shops-loading-view";
import { ShopsNav } from "@/components/shops/shops-nav";
import { ShopsPageBackground } from "@/components/shops/shops-page-background";
import { useLandingAuth } from "@/hooks/use-landing-auth";
import { useShopsListing } from "@/hooks/use-shops-listing";

export default function ShopsPage() {
  const { user, isLoading: authLoading } = useLandingAuth();
  const {
    filteredShops,
    loading,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    activeCategories,
  } = useShopsListing();
  const pageAccentColor = filteredShops[0]?.theme_color || "#f97316";

  if (loading) {
    return <ShopsLoadingView />;
  }

  return (
    <div
      className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-[color-mix(in_srgb,var(--shop-accent)_20%,transparent)]"
      style={{ "--shop-accent": pageAccentColor }}
    >
      <ShopsPageBackground />
      <ShopsNav user={user} isLoading={authLoading} />
      <ShopsHero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery("")}
        resultCount={filteredShops.length}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        activeCategories={activeCategories}
      />
      <ShopsGridSection
        filteredShops={filteredShops}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
      />
      <ShopsFooter />
    </div>
  );
}
