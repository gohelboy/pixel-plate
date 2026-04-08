import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request) {
  try {
    const isProduction = process.env.NODE_ENV === "production";
    const expectedHealthKey = process.env.INTERNAL_HEALTHCHECK_KEY;
    const healthKey = request.headers.get("x-internal-health-key");

    // Do not expose internals publicly in production.
    if (isProduction) {
      if (!expectedHealthKey || healthKey !== expectedHealthKey) {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
    }

    const supabase = await createClient();

    // Test basic connection
    const { error } = await supabase
      .from("shops")
      .select("count")
      .limit(1);

    if (error && error.code !== "PGRST116") {
      // PGRST116 means table doesn't exist yet, which is okay.
      return NextResponse.json(
        {
          success: false,
          message: "Supabase connection failed.",
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Supabase connection successful!",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in test-connection:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to connect to Supabase.",
      },
      { status: 500 },
    );
  }
}
