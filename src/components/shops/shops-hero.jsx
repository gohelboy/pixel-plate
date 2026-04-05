import { ShopsAnimatedSection } from "@/components/shops/shops-animated-section";
import { Search, Store, X } from "lucide-react";

export function ShopsHero({
  searchQuery,
  onSearchChange,
  onClearSearch,
  resultCount,
}) {
  return (
    <div className="relative pt-32 pb-12 sm:pt-40 sm:pb-16 overflow-hidden z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ShopsAnimatedSection delay={0}>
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
        </ShopsAnimatedSection>

        <ShopsAnimatedSection delay={100}>
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500" />
            <div className="relative flex items-center bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-orange-100 dark:border-white/10 overflow-hidden h-14 sm:h-16">
              <div className="pl-4 sm:pl-6 text-zinc-400">
                <Search className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <label htmlFor="shops-search" className="sr-only">
                Search restaurants
              </label>
              <input
                id="shops-search"
                type="search"
                placeholder="Search for restaurants, cafes, or cuisines..."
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
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-4">
            {resultCount}{" "}
            {resultCount === 1 ? "restaurant" : "restaurants"} available near
            you
          </p>
        </ShopsAnimatedSection>
      </div>
    </div>
  );
}
