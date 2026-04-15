import { ShopsAnimatedSection } from "@/components/shops/shops-animated-section";
import { SHOP_CATEGORIES } from "@/lib/shop/categories";
import { LayoutGrid, Search, Store, X } from "lucide-react";

export function ShopsHero({
  searchQuery,
  onSearchChange,
  onClearSearch,
  resultCount,
  selectedCategory,
  onCategoryChange,
  activeCategories,
}) {
  return (
    <div className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ShopsAnimatedSection delay={0}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-orange-600 dark:text-orange-400 text-xs font-medium mb-6">
            <Store className="h-3 w-3" />
            <span>Discover businesses</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-6 tracking-tight">
            Find your next <br className="hidden sm:block" />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-amber-500">
              favorite shop
            </span>
          </h1>
        </ShopsAnimatedSection>

        <ShopsAnimatedSection delay={100}>
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-linear-to-r from-orange-500 to-amber-500 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />
            <div className="relative flex items-center bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-orange-100 dark:border-white/10 overflow-hidden h-14 sm:h-16">
              <div className="pl-4 sm:pl-6 text-zinc-400">
                <Search className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <label htmlFor="shops-search" className="sr-only">
                Search shops
              </label>
              <input
                id="shops-search"
                type="search"
                placeholder="Search shops by name, description, or location..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                className="w-full h-full px-4 sm:px-6 bg-transparent border-none focus:outline-none text-[#2C2C2C] dark:text-[#FAF8F3] placeholder:text-zinc-400 text-base sm:text-lg"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="p-2 mr-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5 text-zinc-400" />
                </button>
              ) : null}
            </div>
          </div>
        </ShopsAnimatedSection>

        {/* Category pill bar */}
        <ShopsAnimatedSection delay={200}>
          <div className="mt-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
              {/* All pill */}
              <button
                type="button"
                onClick={() => onCategoryChange(null)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all whitespace-nowrap shrink-0 ${
                  !selectedCategory
                    ? "bg-orange-500 text-white border-orange-500 shadow-md shadow-orange-500/25"
                    : "bg-white dark:bg-zinc-900 text-[#4A4A4A] dark:text-[#D4D4D4] border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                All
              </button>

              {SHOP_CATEGORIES.filter((cat) => activeCategories[cat.value]).map(
                (cat) => {
                  const active = selectedCategory === cat.value;
                  const Icon = cat.icon;
                  const count = activeCategories[cat.value] || 0;
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() =>
                        onCategoryChange(active ? null : cat.value)
                      }
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all whitespace-nowrap shrink-0 ${
                        active
                          ? "text-white shadow-md border-transparent"
                          : "bg-white dark:bg-zinc-900 text-[#4A4A4A] dark:text-[#D4D4D4] border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700"
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: cat.color,
                              borderColor: cat.color,
                              boxShadow: `0 4px 14px ${cat.color}40`,
                            }
                          : undefined
                      }
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {cat.label}
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${active ? "bg-white/20" : "bg-zinc-100 dark:bg-zinc-800 text-[#6B6B6B] dark:text-[#A3A3A3]"}`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>
        </ShopsAnimatedSection>
      </div>
    </div>
  );
}
