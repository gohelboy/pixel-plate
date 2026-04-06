/** Strip @ and whitespace; empty string if invalid input. */
export function normalizeInstagramHandle(handle) {
  if (handle == null || typeof handle !== "string") return "";
  return handle.trim().replace(/^@+/, "").replace(/\s+/g, "");
}

/** https://www.instagram.com/{handle}/ */
export function instagramProfileUrl(handle) {
  const h = normalizeInstagramHandle(handle);
  if (!h) return "";
  return `https://www.instagram.com/${encodeURIComponent(h)}/`;
}
