const SESSION_STORAGE_KEY = "digithela.catalog.session_id";

function getBrowserSessionId() {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const existing = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (existing) {
      return existing;
    }

    const created =
      globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    window.sessionStorage.setItem(SESSION_STORAGE_KEY, created);
    return created;
  } catch {
    return null;
  }
}

export function trackCatalogEvent({
  shopId,
  eventType,
  source = "direct",
  menuItemId = null,
  metadata = {},
}) {
  if (typeof window === "undefined" || !shopId || !eventType) {
    return;
  }

  const payload = JSON.stringify({
    shopId,
    eventType,
    source,
    menuItemId,
    metadata,
    sessionId: getBrowserSessionId(),
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/analytics/event", blob)) {
        return;
      }
    }
  } catch {
    // Fall back to fetch below.
  }

  void fetch("/api/analytics/event", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // Analytics should never interrupt the public browsing flow.
  });
}
