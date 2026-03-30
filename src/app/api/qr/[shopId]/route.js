import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import QRCode from "qrcode";

function getOriginFromRequest(request) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto");

  const url = new URL(request.url);
  const host = forwardedHost || url.host;

  // x-forwarded-proto can be "https" or "https, http" depending on proxy
  const protoCandidate = forwardedProto ? forwardedProto.split(",")[0].trim() : "";
  const proto =
    protoCandidate ||
    (host.includes("localhost") || host.startsWith("127.")
      ? "http"
      : url.protocol.replace(":", ""));

  return `${proto}://${host}`;
}

export async function GET(request, { params }) {
  try {
    // Handle params - in Next.js 15+ it might be a Promise
    let shopId;
    if (params && typeof params.then === "function") {
      // params is a Promise
      const resolvedParams = await params;
      shopId = resolvedParams?.shopId;
    } else {
      // params is an object
      shopId = params?.shopId;
    }

    if (!shopId) {
      console.error("Shop ID missing. Params:", params);
      return NextResponse.json(
        { error: "Shop ID is required" },
        { status: 400 },
      );
    }

    const supabase = await createClient();

    // Get shop to verify it exists and get slug
    const { data: shop, error: shopError } = await supabase
      .from("shops")
      .select("id, slug, name, image_url")
      .eq("id", shopId)
      .single();

    if (shopError || !shop) {
      return NextResponse.json({ error: "Shop not found" }, { status: 404 });
    }

    // Check if user is authenticated and owns the shop (optional - for security)
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      const { data: ownerShop } = await supabase
        .from("shops")
        .select("owner_id")
        .eq("id", shopId)
        .eq("owner_id", user.id)
        .single();

      // If user is logged in but doesn't own the shop, still allow (public QR codes)
      // But we could restrict this if needed
    }

    // Generate the menu URL
    const appUrl = getOriginFromRequest(request);
    const menuUrl = `${appUrl}/menu/${shop.slug}`;

    // Generate styled QR code with brand colors
    const qrCodeDataUrl = await QRCode.toDataURL(menuUrl, {
      width: 600,
      margin: 3,
      color: {
        dark: "#EA580C", // Orange-600 - Brand color
        light: "#FFFFFF", // White background
      },
      errorCorrectionLevel: "H", // High error correction for better scanning
      rendererOpts: {
        quality: 1.0,
      },
    });

    // Also generate SVG for better scalability with rounded corners
    const qrCodeSvg = await QRCode.toString(menuUrl, {
      type: "svg",
      width: 600,
      margin: 3,
      color: {
        dark: "#EA580C", // Orange-600 - Brand color
        light: "#FFFFFF", // White background
      },
      errorCorrectionLevel: "H",
    });

    return NextResponse.json({
      success: true,
      qrCode: {
        dataUrl: qrCodeDataUrl,
        svg: qrCodeSvg,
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
