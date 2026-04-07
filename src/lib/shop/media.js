export const SHOP_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

/** @returns {string | null} Error message or null if valid */
export function validateShopImageFile(file) {
  if (!file.type.startsWith("image/")) {
    return "Please select an image file";
  }
  if (file.size > SHOP_IMAGE_MAX_BYTES) {
    return "Image size must be less than 5MB";
  }
  return null;
}
