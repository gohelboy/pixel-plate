/**
 * Opens a maps app / web search for the given free-text address (no API key).
 * @param {string} address
 * @returns {string} URL safe for href
 */
export function mapsSearchUrl(address) {
  const q = typeof address === "string" ? address.trim() : "";
  if (!q) return "#";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
