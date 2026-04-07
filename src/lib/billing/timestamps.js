/** @param {unknown} unixSeconds */
export function unixSecondsToIso(unixSeconds) {
  if (unixSeconds == null || unixSeconds === "") return null;
  const n = Number(unixSeconds);
  if (!Number.isFinite(n)) return null;
  return new Date(n * 1000).toISOString();
}
