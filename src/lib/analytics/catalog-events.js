import { z } from "zod";

export class CatalogEventValidationError extends Error {}

export const CATALOG_EVENT_TYPES = [
  "catalog_view",
  "item_click",
  "search_used",
  "contact_phone_click",
  "contact_maps_click",
  "contact_instagram_click",
  "upi_expand",
  "upi_pay_click",
];

export const CATALOG_TRAFFIC_SOURCES = ["direct", "qr", "share", "unknown"];

const baseCatalogEventSchema = z.object({
  shopId: z.string().uuid(),
  eventType: z.enum(CATALOG_EVENT_TYPES),
  source: z.enum(CATALOG_TRAFFIC_SOURCES).optional().default("direct"),
  sessionId: z.string().trim().min(8).max(120).nullable().optional(),
  menuItemId: z.string().uuid().nullable().optional(),
  metadata: z.record(z.string(), z.any()).optional().default({}),
});

function cleanText(value, maxLength = 120) {
  if (typeof value !== "string") return null;
  const normalized = value.trim().replace(/\s+/g, " ");
  if (!normalized) return null;
  return normalized.slice(0, maxLength);
}

function cleanInteger(value, { min = 0, max = 100000 } = {}) {
  if (!Number.isFinite(value)) return null;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function sanitizeMetadata(eventType, rawMetadata) {
  const metadata = rawMetadata && typeof rawMetadata === "object" ? rawMetadata : {};

  switch (eventType) {
    case "catalog_view":
      return {
        slug: cleanText(metadata.slug, 120),
        layout_mode: cleanText(metadata.layout_mode, 32),
      };
    case "item_click":
      return {
        item_name: cleanText(metadata.item_name, 120),
        layout_mode: cleanText(metadata.layout_mode, 32),
        position: cleanInteger(metadata.position, { min: 0, max: 10000 }),
      };
    case "search_used": {
      const query = cleanText(metadata.query, 120);
      if (!query || query.length < 2) {
        throw new CatalogEventValidationError(
          "Search events require a query with at least 2 characters",
        );
      }
      return {
        query,
        result_count: cleanInteger(metadata.result_count),
        total_count: cleanInteger(metadata.total_count),
      };
    }
    case "contact_phone_click":
    case "contact_maps_click":
    case "contact_instagram_click":
    case "upi_expand":
      return {
        placement: cleanText(metadata.placement, 32),
      };
    case "upi_pay_click":
      return {
        placement: cleanText(metadata.placement, 32),
        target: cleanText(metadata.target, 32),
      };
    default:
      return {};
  }
}

export function normalizeCatalogEventPayload(input) {
  const parsed = baseCatalogEventSchema.parse(input);

  if (parsed.eventType === "item_click" && !parsed.menuItemId) {
    throw new CatalogEventValidationError(
      "Item click events require a menuItemId",
    );
  }

  return {
    shopId: parsed.shopId,
    eventType: parsed.eventType,
    source: parsed.source,
    sessionId: parsed.sessionId || null,
    menuItemId: parsed.menuItemId || null,
    metadata: sanitizeMetadata(parsed.eventType, parsed.metadata),
  };
}
