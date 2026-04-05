import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { MENU_IMAGES_BUCKET } from "@/lib/api/constants";
import { fetchMenuItemById } from "@/lib/api/queries";
import { replaceUploadedImage } from "@/lib/api/uploads";
import { createClient } from "@/lib/supabase/server";

export async function POST(request) {
  try {
    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) {
      return auth.response;
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const itemId = formData.get("itemId");

    if (!file || !itemId) {
      return NextResponse.json(
        { error: "Missing file or itemId" },
        { status: 400 },
      );
    }

    const { data: menuItem, error: itemError } = await fetchMenuItemById(
      supabase,
      itemId,
      "id, menu_id, image_url",
    );

    if (itemError || !menuItem) {
      return NextResponse.json(
        { error: "Menu item not found or access denied" },
        { status: 404 },
      );
    }

    const fileBuffer = await file.arrayBuffer();
    const fileExtension = file.name.split(".").pop() || "jpg";
    const fileName = `items/${menuItem.menu_id}/${menuItem.id}-${Date.now()}.${fileExtension}`;

    const result = await replaceUploadedImage({
      bucket: MENU_IMAGES_BUCKET,
      storagePath: fileName,
      fileBuffer,
      previousPublicUrl: menuItem.image_url,
      persist: (imageUrl) =>
        supabase
          .from("menu_items")
          .update({ image_url: imageUrl, image_type: "uploaded" })
          .eq("id", menuItem.id),
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: "Failed to update menu item image" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl: result.imageUrl,
    });
  } catch (error) {
    console.error("Error in menu item image upload:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 },
    );
  }
}
