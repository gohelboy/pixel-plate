/**
 * @param {Array<{ name?: string, description?: string | null }>} items
 * @param {string} searchQuery
 */
export function filterMenuItemsByQuery(items, searchQuery) {
  if (!searchQuery.trim()) {
    return items;
  }
  const query = searchQuery.toLowerCase();
  return items.filter(
    (item) =>
      item.name?.toLowerCase().includes(query) ||
      item.description?.toLowerCase().includes(query),
  );
}
