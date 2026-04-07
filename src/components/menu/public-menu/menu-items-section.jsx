import { Search, ClipboardList } from "lucide-react";
import { MenuItemCard } from "@/components/menu/menu-item-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

import { AnimatedSection } from "./animated-section";

export function PublicMenuItemsSection({
  menuItems,
  filteredItems,
  searchQuery,
  onClearSearch,
  currency,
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

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <MenuItemCard
            key={item.id}
            item={item}
            index={index}
            currency={currency}
          />
        ))}
      </div>

      {filteredItems.length === 0 && searchQuery.trim() ? (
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
            className="mt-2 text-orange-600 dark:text-orange-500"
          >
            Clear Search
          </Button>
        </div>
      ) : null}
    </>
  );
}
