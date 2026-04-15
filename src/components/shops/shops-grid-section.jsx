import { ShopCard } from "@/components/shops/shop-card";
import { ShopsAnimatedSection } from "@/components/shops/shops-animated-section";
import { CATEGORY_MAP } from "@/lib/shop/categories";
import { EmptyState } from "@/components/ui/empty-state";
import { Search, Store } from "lucide-react";

export function ShopsGridSection({ filteredShops, searchQuery, selectedCategory }) {
  const hasFilters = searchQuery || selectedCategory;
  const categoryLabel = selectedCategory
    ? CATEGORY_MAP[selectedCategory]?.label || selectedCategory
    : null;

  let emptyTitle = "No shops yet";
  let emptyDescription = "Be the first to join our platform!";

  if (searchQuery && selectedCategory) {
    emptyTitle = "No shops found";
    emptyDescription = `No "${categoryLabel}" shops matching "${searchQuery}"`;
  } else if (searchQuery) {
    emptyTitle = "No shops found";
    emptyDescription = `We couldn't find anything matching "${searchQuery}"`;
  } else if (selectedCategory) {
    emptyTitle = `No ${categoryLabel} shops`;
    emptyDescription = "Try a different category or check back later!";
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
      {filteredShops.length === 0 ? (
        <ShopsAnimatedSection delay={200}>
          <EmptyState
            icon={hasFilters ? Search : Store}
            title={emptyTitle}
            description={emptyDescription}
            className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm border-dashed"
          />
        </ShopsAnimatedSection>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredShops.map((shop, index) => (
            <ShopCard key={shop.id} shop={shop} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
