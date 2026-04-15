import { NextResponse } from "next/server";
import { ZodError } from "zod";
import {
  CatalogEventValidationError,
  normalizeCatalogEventPayload,
} from "@/lib/analytics/catalog-events";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request) {
  try {
    const payload = normalizeCatalogEventPayload(await request.json());
    const admin = createAdminClient();

    const { error } = await admin.from("catalog_events").insert({
      shop_id: payload.shopId,
      menu_item_id: payload.menuItemId,
      event_type: payload.eventType,
      source: payload.source,
      session_id: payload.sessionId,
      metadata: payload.metadata,
    });

    if (error) {
      console.error("Analytics insert failed:", error);
      return NextResponse.json(
        { error: "Failed to record analytics event" },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true }, { status: 202 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { error: "Invalid analytics payload", details: error.flatten() },
        { status: 400 },
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 },
      );
    }

    if (error instanceof CatalogEventValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    console.error("Analytics event API error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to record analytics event" },
      { status: 500 },
    );
  }
}
