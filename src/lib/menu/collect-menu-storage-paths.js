import { getStorageObjectPathFromPublicUrl } from "@/lib/storage-path";

export const MENU_IMAGES_BUCKET = "menu-images";

/**
 * Paths under `menu-images` for a menu row and its item rows (for storage.remove).
 * @param {{ original_image_url?: string|null }} menu
 * @param {{ image_url?: string|null }[]} itemRows
 * @returns {string[]}
 */
export function collectMenuImagePathsFromRows(menu, itemRows) {
  const paths = new Set();
  const push = (url) => {
    const p = getStorageObjectPathFromPublicUrl(url, MENU_IMAGES_BUCKET);
    if (p) paths.add(p);
  };
  push(menu?.original_image_url);
  for (const row of itemRows ?? []) {
    push(row.image_url);
  }
  return [...paths];
}
