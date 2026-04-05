import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { MENU_IMAGES_BUCKET } from "@/lib/api/constants";
import { fetchOwnedShop } from "@/lib/api/queries";
import { replaceUploadedImage } from "@/lib/api/uploads";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  try {
    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) {
      return auth.response;
    }
    const { user } = auth;

    const formData = await request.formData();
    const file = formData.get("file");
    const shopId = formData.get("shopId");

    if (!file || !shopId) {
      return NextResponse.json(
        { error: "Missing file or shopId" },
        { status: 400 },
      );
    }

    const { data: shop, error: shopError } = await fetchOwnedShop(
      supabase,
      user.id,
      shopId,
      "id, owner_id, banner_url",
    );

    if (shopError || !shop) {
      return NextResponse.json(
        { error: "Shop not found or access denied" },
        { status: 403 },
      );
    }

    const fileBuffer = await file.arrayBuffer();
    const fileExtension = file.name.split(".").pop() || "jpg";
    const fileName = `shops/${shopId}/banner-${Date.now()}.${fileExtension}`;

    const result = await replaceUploadedImage({
      bucket: MENU_IMAGES_BUCKET,
      storagePath: fileName,
      fileBuffer,
      previousPublicUrl: shop.banner_url,
      persist: (imageUrl) =>
        supabase
          .from("shops")
          .update({ banner_url: imageUrl })
          .eq("id", shopId),
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: "Failed to update shop banner" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl: result.imageUrl,
    });
  } catch (error) {
    console.error("Error in shop banner upload:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload banner" },
      { status: 500 },
    );
  }
}
