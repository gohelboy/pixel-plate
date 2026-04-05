import { NextResponse } from "next/server";
import { handleMenuAnalyze } from "@/lib/api/menu-analyze-handler";

export async function POST(request) {
  try {
    return await handleMenuAnalyze(request);
  } catch (error) {
    console.error("Error in menu analyze:", error);
    return NextResponse.json(
      { error: error.message || "Failed to analyze menu" },
      { status: 500 },
    );
  }
}
