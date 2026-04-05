/**
 * Next.js 15+ may pass `params` as a Promise.
 * @param {Record<string, string>|Promise<Record<string, string>>} params
 * @param {string} key
 * @returns {Promise<string|undefined>}
 */
export async function getRouteParam(params, key) {
  const resolved =
    params && typeof params.then === "function" ? await params : params;
  return resolved?.[key];
}
