import { Search, X } from "lucide-react";

export function PublicMenuSearchBar({
  searchQuery,
  onSearchChange,
  onClear,
  filteredCount,
  action,
}) {
  return (
    <div
      className="backdrop-blur-lg border p-2 flex items-center gap-2 max-w-4xl mx-auto"
      style={{
        backgroundColor: "var(--search-bg)",
        borderColor: "var(--search-border)",
        borderRadius: "var(--radius-card)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      <div className="flex-1 relative group">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors"
          style={{ color: searchQuery ? "var(--shop-accent)" : "var(--text-muted)" }}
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
          className="w-full h-10 pl-10 pr-4 bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 placeholder:opacity-50"
          style={{
            color: "var(--search-text)",
            borderRadius: "calc(var(--radius-card) - 4px)",
            "--tw-ring-color":
              "color-mix(in srgb, var(--shop-accent) 40%, transparent)",
          }}
        />
        {searchQuery ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={onClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full transition-colors focus-visible:outline-none hover:opacity-70"
            style={{ color: "var(--text-muted)" }}
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
      <div
        className="hidden sm:flex items-center gap-3 px-4 text-sm font-medium border-l min-h-10"
        style={{ color: "var(--text-muted)", borderColor: "var(--search-border)" }}
      >
        <span>
          {filteredCount} {filteredCount === 1 ? "Item" : "Items"}
        </span>
      </div>
    </div>
  );
}
