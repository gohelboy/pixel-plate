"use client";

import { Button } from "@/components/ui/button";
import { useLocalWishlist } from "@/hooks/use-local-wishlist";
import { usePublicMenuData } from "@/hooks/use-public-menu-data";
import { trackCatalogEvent } from "@/lib/analytics/public-catalog-client";
import { filterMenuItemsByQuery } from "@/lib/menu/filter-menu-items";
import { Heart, List } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const searchParams = useSearchParams();
  const lastTrackedSearchRef = useRef("");
  const menuItemIds = useMemo(() => menuItems.map((item) => item.id), [menuItems]);

  const filteredItems = useMemo(
    () => filterMenuItemsByQuery(menuItems, searchQuery),
    [menuItems, searchQuery],
  );

  const trafficSource = useMemo(() => {
    const ref = searchParams.get("ref");
    if (ref === "qr") return "qr";
    if (ref === "share") return "share";
    return "direct";
  }, [searchParams]);
  const accentColor = shop?.theme_color || "#f97316";
  const layoutMode = shop?.layout_mode || "grid";
  const normalizedSearchQuery = searchQuery.trim().replace(/\s+/g, " ");
  const itemPaymentConfig = useMemo(
    () => ({
      upiId: shop?.upi_id || "",
      payeeName: shop?.name || "",
      currency: shop?.currency || "",
    }),
    [shop?.currency, shop?.name, shop?.upi_id],
  );
  const { savedIds, savedCount, isSaved, toggleSaved } = useLocalWishlist(
    shop?.id,
    menuItemIds,
  );
  const savedIdSet = useMemo(() => new Set(savedIds), [savedIds]);
  const visibleItems = useMemo(() => {
    if (!showSavedOnly) {
      return filteredItems;
    }

    return filteredItems.filter((item) => savedIdSet.has(item.id));
  }, [filteredItems, savedIdSet, showSavedOnly]);

  const trackShopEvent = useCallback(
    ({ eventType, menuItemId = null, metadata = {} }) => {
      if (!shop?.id) {
        return;
      }

      trackCatalogEvent({
        shopId: shop.id,
        eventType,
        source: trafficSource,
        menuItemId,
        metadata: {
          slug: shop.slug,
          ...metadata,
        },
      });
    },
    [shop?.id, shop?.slug, trafficSource],
  );

  useEffect(() => {
    if (!shop?.id) {
      return;
    }

    const key = `digithela.catalog.view.${shop.id}.${trafficSource}`;

    try {
      if (window.sessionStorage.getItem(key)) {
        return;
      }

      window.sessionStorage.setItem(key, "1");
    } catch {
      // If sessionStorage is unavailable, still attempt the event below.
    }

    trackShopEvent({
      eventType: "catalog_view",
      metadata: {
        layout_mode: layoutMode,
      },
    });
  }, [shop?.id, trafficSource, layoutMode, trackShopEvent]);

  useEffect(() => {
    if (!shop?.id) {
      return;
    }

    if (normalizedSearchQuery.length < 2) {
      lastTrackedSearchRef.current = "";
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const fingerprint = [
        shop.id,
        trafficSource,
        normalizedSearchQuery.toLowerCase(),
        filteredItems.length,
      ].join(":");

      if (lastTrackedSearchRef.current === fingerprint) {
        return;
      }

      lastTrackedSearchRef.current = fingerprint;

      trackShopEvent({
        eventType: "search_used",
        metadata: {
          query: normalizedSearchQuery,
          result_count: filteredItems.length,
          total_count: menuItems.length,
        },
      });
    }, 600);

    return () => window.clearTimeout(timeoutId);
  }, [
    shop?.id,
    trafficSource,
    normalizedSearchQuery,
    filteredItems.length,
    menuItems.length,
    trackShopEvent,
  ]);

  useEffect(() => {
    setShowSavedOnly(false);
  }, [shop?.id]);

  if (loading) {
    return <PublicMenuLoadingView />;
  }

  if (error || !shop) {
    return <PublicMenuNotFoundView message={error} />;
  }

  return (
    <div
      className="min-h-screen bg-(--bg-color) selection:bg-[color-mix(in_srgb,var(--shop-accent)_20%,transparent)] pb-20"
      style={{ "--shop-accent": accentColor, fontFamily: "var(--font-stack)" }}
      data-theme={shop.theme_name || "classic"}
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
            <PublicMenuShopInfoCard shop={shop} onTrackEvent={trackShopEvent} />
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
                filteredCount={visibleItems.length}
                action={
                  <Button
                    type="button"
                    variant={showSavedOnly ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowSavedOnly((current) => !current)}
                    className="rounded-xl"
                    style={
                      showSavedOnly
                        ? { backgroundColor: "var(--shop-accent)", color: "#fff" }
                        : { color: "var(--shop-accent)" }
                    }
                  >
                    {showSavedOnly ? (
                      <>
                        <List className="size-4" />
                        All
                      </>
                    ) : (
                      <>
                        <Heart className="size-4" />
                        Saved ({savedCount})
                      </>
                    )}
                  </Button>
                }
              />
            </div>
          ) : null}

          <div className="max-w-4xl md:max-w-7xl mx-auto mt-8">
            <PublicMenuItemsSection
              menuItems={menuItems}
              filteredItems={visibleItems}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery("")}
              currency={shop.currency}
              paymentConfig={itemPaymentConfig}
              layoutMode={layoutMode}
              isWishlistView={showSavedOnly}
              savedCount={savedCount}
              isWishlisted={isSaved}
              onItemClick={(item, index) =>
                trackShopEvent({
                  eventType: "item_click",
                  menuItemId: item.id,
                  metadata: {
                    item_name: item.name,
                    position: index + 1,
                    layout_mode: layoutMode,
                  },
                })
              }
              onItemPayClick={(item) =>
                trackShopEvent({
                  eventType: "upi_pay_click",
                  menuItemId: item.id,
                  metadata: {
                    placement: "item_card",
                    target: "button",
                  },
                })
              }
              onToggleWishlist={(item) => toggleSaved(item.id)}
              onShowAllItems={() => setShowSavedOnly(false)}
            />
          </div>
        </div>
      </div>

      <PublicMenuBrandFooter />
    </div>
  );
}
