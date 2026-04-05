/**
 * Parse object path from a Supabase Storage public URL.
 * Example: .../object/public/menu-images/shops/x/a.jpg → shops/x/a.jpg
 * @param {string} publicUrl
 * @param {string} [expectedBucket] - If set, return null when bucket segment does not match
 * @returns {string|null}
 */
export function getStorageObjectPathFromPublicUrl(publicUrl, expectedBucket) {
  try {
    const url = new URL(publicUrl);
    const pathParts = url.pathname.split("/");
    const publicIndex = pathParts.indexOf("public");
    if (publicIndex === -1 || pathParts.length < publicIndex + 3) {
      return null;
    }
    const bucket = pathParts[publicIndex + 1];
    if (expectedBucket && bucket !== expectedBucket) {
      return null;
    }
    const objectPath = pathParts.slice(publicIndex + 2).join("/");
    return objectPath || null;
  } catch {
    return null;
  }
}
