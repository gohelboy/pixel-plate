/**
 * Generate a URL-friendly slug from text
 * @param {string} text - The text to convert to a slug
 * @returns {string} URL-friendly slug
 */
export function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Validate if a string is a valid slug format
 * @param {string} slug - The slug to validate
 * @returns {boolean} True if valid slug format
 */
export function validateSlug(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}

/**
 * Generate a unique slug by appending a number if needed
 * @param {string} baseText - The base text to convert to slug
 * @param {Function} checkExists - Async function that checks if slug exists
 * @returns {Promise<string>} Unique slug
 */
export async function generateUniqueSlug(baseText, checkExists) {
  let slug = generateSlug(baseText)
  let uniqueSlug = slug
  let counter = 1

  while (await checkExists(uniqueSlug)) {
    uniqueSlug = `${slug}-${counter}`
    counter++
  }

  return uniqueSlug
}

