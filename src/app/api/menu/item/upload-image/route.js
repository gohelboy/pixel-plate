import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { uploadFile, deleteFile } from "@/lib/storage";

export async function POST(request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    // Fetch menu item (RLS ensures ownership via auth.uid())
    const {
      data: menuItem,
      error: itemError,
    } = await supabase
      .from("menu_items")
      .select("id, menu_id, image_url")
      .eq("id", itemId)
      .single();

    if (itemError || !menuItem) {
      return NextResponse.json(
        { error: "Menu item not found or access denied" },
        { status: 404 },
      );
    }

    // Delete old image if exists
    if (menuItem.image_url) {
      try {
        const url = new URL(menuItem.image_url);
        const pathParts = url.pathname.split("/");
        const publicIndex = pathParts.findIndex((part) => part === "public");

        if (publicIndex !== -1 && pathParts[publicIndex + 2]) {
          const filePath = pathParts.slice(publicIndex + 2).join("/");
          await deleteFile("menu-images", filePath);
        }
      } catch (deleteError) {
        console.warn("Error deleting old item image:", deleteError);
        // Continue with upload even if delete fails
      }
    }

    // Upload new image
    const fileBuffer = await file.arrayBuffer();
    const fileExtension = file.name.split(".").pop() || "jpg";
    const fileName = `items/${menuItem.menu_id}/${menuItem.id}-${Date.now()}.${fileExtension}`;

    const { url: imageUrl } = await uploadFile(
      "menu-images",
      fileName,
      Buffer.from(fileBuffer),
    );

    // Update menu item with new image URL
    const { error: updateError } = await supabase
      .from("menu_items")
      .update({ image_url: imageUrl, image_type: "uploaded" })
      .eq("id", menuItem.id);

    if (updateError) {
      console.error("Error updating menu item:", updateError);
      return NextResponse.json(
        { error: "Failed to update menu item image" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl,
    });
  } catch (error) {
    console.error("Error in menu item image upload:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 },
    );
  }
}

