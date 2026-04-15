import { NextResponse } from "next/server";
import { generateQrPayload } from "@/lib/api/qr-code";
import { getOriginFromRequest } from "@/lib/api/request-origin";
import { getRouteParam } from "@/lib/api/route-params";
import { createClient } from "@/lib/supabase/server";

export async function GET(request, { params }) {
  try {
    const shopId = await getRouteParam(params, "shopId");

    if (!shopId) {
      console.error("Shop ID missing. Params:", params);
      return NextResponse.json(
        { error: "Shop ID is required" },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    const { data: shop, error: shopError } = await supabase
      .from("shops")
      .select("id, slug, name, image_url")
      .eq("id", shopId)
      .single();

    if (shopError || !shop) {
      return NextResponse.json({ error: "Shop not found" }, { status: 404 });
    }

    const appUrl = getOriginFromRequest(request);
    const menuUrl = `${appUrl}/menu/${shop.slug}?ref=qr`;

    const { dataUrl, svg } = await generateQrPayload(menuUrl);

    return NextResponse.json({
      success: true,
      qrCode: {
        dataUrl,
        svg,
        url: menuUrl,
        shopName: shop.name,
        shopLogo: shop.image_url,
      },
    });
  } catch (error) {
    console.error("Error generating QR code:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate QR code" },
      { status: 500 },
    );
  }
}
