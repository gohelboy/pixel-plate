import { ShopCard } from "@/components/shops/shop-card";
import { ShopsAnimatedSection } from "@/components/shops/shops-animated-section";
import { EmptyState } from "@/components/ui/empty-state";
import { Search, Store } from "lucide-react";

export function ShopsGridSection({ filteredShops, searchQuery }) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
      {filteredShops.length === 0 ? (
        <ShopsAnimatedSection delay={200}>
          <EmptyState
            icon={searchQuery ? Search : Store}
            title={searchQuery ? "No restaurants found" : "No restaurants yet"}
            description={
              searchQuery
                ? `We couldn't find anything matching "${searchQuery}"`
                : "Be the first to join our platform!"
            }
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
