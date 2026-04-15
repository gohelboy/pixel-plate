import { Search, X } from "lucide-react";

export function PublicMenuSearchBar({
  searchQuery,
  onSearchChange,
  onClear,
  filteredCount,
  action,
}) {
  return (
    <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-lg rounded-2xl border border-zinc-200/50 dark:border-zinc-800/50 shadow-lg p-2 flex items-center gap-2 max-w-4xl mx-auto ">
      <div className="flex-1 relative group">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 transition-colors"
          style={searchQuery ? { color: "var(--shop-accent)" } : undefined}
        />
        <label htmlFor="menu-search" className="sr-only">
          Search items
        </label>
        <input
          id="menu-search"
          type="text"
          placeholder="Search items..."
          name="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search items"
          autoComplete="off"
          spellCheck={false}
          className="w-full h-10 pl-10 pr-4 bg-transparent rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 text-[#2C2C2C] dark:text-[#FAF8F3] placeholder:text-zinc-400"
          style={{
            "--tw-ring-color":
              "color-mix(in srgb, var(--shop-accent) 40%, transparent)",
          }}
        />
        {searchQuery ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={onClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full transition-colors focus-visible:outline-none"
          >
            <X className="h-3.5 w-3.5 text-zinc-500" />
          </button>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
      <div className="hidden sm:flex items-center gap-3 px-4 text-sm font-medium text-zinc-500 border-l border-zinc-200 dark:border-zinc-700 min-h-10">
        <span>
          {filteredCount} {filteredCount === 1 ? "Item" : "Items"}
        </span>
      </div>
    </div>
  );
}
