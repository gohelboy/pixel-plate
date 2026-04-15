import { ClipboardList, Heart, Search } from "lucide-react";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import { AnimatedSection } from "./animated-section";

const LAYOUT_CLASSES = {
  grid: "grid-cols-1 sm:grid-cols-3",
  list: "grid-cols-1 max-w-2xl mx-auto",
  showcase: "grid-cols-1 sm:grid-cols-2",
};

export function PublicMenuItemsSection({
  menuItems,
  filteredItems,
  searchQuery,
  onClearSearch,
  currency,
  paymentConfig,
  layoutMode = "grid",
  isWishlistView = false,
  savedCount = 0,
  isWishlisted,
  onItemClick,
  onItemPayClick,
  onToggleWishlist,
  onShowAllItems,
}) {
  if (menuItems.length === 0) {
    return (
      <AnimatedSection delay={200}>
        <EmptyState
          icon={ClipboardList}
          title="No items yet"
          description="This catalog is empty for now. Please check back later."
          className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-dashed mt-8"
        />
      </AnimatedSection>
    );
  }

  const gridClass = LAYOUT_CLASSES[layoutMode] ?? LAYOUT_CLASSES.grid;
  const hasSearchQuery = Boolean(searchQuery.trim());

  if (filteredItems.length === 0) {
    if (isWishlistView && savedCount === 0) {
      return (
        <AnimatedSection delay={200}>
          <EmptyState
            icon={Heart}
            title="No saved items yet"
            description="Save items to build your local wishlist on this device."
            className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mt-8"
            action={
              <Button
                type="button"
                variant="outline"
                onClick={onShowAllItems}
                style={{ color: "var(--shop-accent)" }}
              >
                Browse all items
              </Button>
            }
          />
        </AnimatedSection>
      );
    }

    if (isWishlistView) {
      return (
        <AnimatedSection delay={200}>
          <EmptyState
            icon={Search}
            title="No saved items match"
            description={
              hasSearchQuery
                ? "Try a different search or clear it to see your saved items."
                : "Save more items or switch back to all items."
            }
            className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm mt-8"
            action={
              <div className="flex flex-wrap items-center justify-center gap-2">
                {hasSearchQuery ? (
                  <Button
                    variant="link"
                    type="button"
                    onClick={onClearSearch}
                    style={{ color: "var(--shop-accent)" }}
                  >
                    Clear Search
                  </Button>
                ) : null}
                <Button
                  type="button"
                  variant="outline"
                  onClick={onShowAllItems}
                  style={{ color: "var(--shop-accent)" }}
                >
                  Show all items
                </Button>
              </div>
            }
          />
        </AnimatedSection>
      );
    }

    if (hasSearchQuery) {
      return (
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
            onClick={onClearSearch}
            className="mt-2"
            style={{ color: "var(--shop-accent)" }}
          >
            Clear Search
          </Button>
        </div>
      );
    }
  }

  return (
    <>
      <div className={`grid gap-6 ${gridClass}`}>
        {filteredItems.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            index={index}
            currency={currency}
            paymentConfig={paymentConfig}
            isWishlisted={isWishlisted?.(item.id)}
            onItemClick={onItemClick}
            onItemPayClick={onItemPayClick}
            onToggleWishlist={onToggleWishlist}
          />
        ))}
      </div>
    </>
  );
}
