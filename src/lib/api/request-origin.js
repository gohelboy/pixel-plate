/**
 * Public URL origin for redirects and QR links (respects proxies).
 * @param {Request} request
 * @returns {string} e.g. "https://example.com"
 */
export function getOriginFromRequest(request) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  const url = new URL(request.url);
  const host = forwardedHost || url.host;

  const protoCandidate = forwardedProto
    ? forwardedProto.split(",")[0].trim()
    : "";
  const proto =
    protoCandidate ||
    (host.includes("localhost") || host.startsWith("127.")
      ? "http"
      : url.protocol.replace(":", ""));

  return `${proto}://${host}`;
}
