import { NextResponse } from "next/server";
import { analyzeMenuImage } from "@/lib/ai/gemini-vision";
import { requireAuthUser } from "@/lib/api/auth";
import { MENU_IMAGES_BUCKET } from "@/lib/api/constants";
import { fetchOwnedShop, fetchUserSubscription } from "@/lib/api/queries";
import { rollbackNewUpload } from "@/lib/api/uploads";
import { hasAccess } from "@/lib/billing/constants";
import { uploadFile } from "@/lib/storage";
import { createClient } from "@/lib/supabase/server";

/**
 * @param {Request} request
 * @returns {Promise<NextResponse>}
 */
export async function handleMenuAnalyze(request) {
  const supabase = await createClient();

  const auth = await requireAuthUser(supabase);
  if ("response" in auth) {
    return auth.response;
  }
  const { user } = auth;

  const { data: subscription, error: subscriptionError } =
    await fetchUserSubscription(supabase, user.id);
  if (subscriptionError) {
    return NextResponse.json(
      { error: "Failed to validate subscription" },
      { status: 500 },
    );
  }
  if (!hasAccess(subscription)) {
    return NextResponse.json(
      {
        error:
          "Pro subscription required. Upgrade to continue AI catalog analysis.",
      },
      { status: 402 },
    );
  }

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
    "id, owner_id",
  );

  if (shopError || !shop) {
    return NextResponse.json(
      { error: "Shop not found or access denied" },
      { status: 403 },
    );
  }

  const fileBuffer = await file.arrayBuffer();
  const fileExtension = file.name.split(".").pop() || "jpg";
  const fileName = `${shopId}/${Date.now()}.${fileExtension}`;

  const { path: imagePath, url: imageUrl } = await uploadFile(
    MENU_IMAGES_BUCKET,
    fileName,
    Buffer.from(fileBuffer),
  );

  const imageBase64 = Buffer.from(fileBuffer).toString("base64");
  const mimeType = file.type || `image/${fileExtension}`;

  let menuItems = [];
  try {
    menuItems = await analyzeMenuImage(imageBase64, mimeType);
  } catch (aiError) {
    const { data: menu, error: menuError } = await supabase
      .from("menus")
      .insert({
        shop_id: shopId,
        original_image_url: imageUrl,
        status: "failed",
      })
      .select()
      .single();

    if (menuError) {
      console.error("Error creating menu:", menuError);
      await rollbackNewUpload(MENU_IMAGES_BUCKET, imagePath);
    }

    const errorMessage =
      aiError.message?.includes("quota") || aiError.message?.includes("429")
        ? "Google AI API quota exceeded. Please wait a few minutes and try again, or check your API usage at https://ai.dev/usage"
        : aiError.message || "Failed to analyze menu with AI";

    return NextResponse.json(
      { error: errorMessage, menuId: menu?.id },
      { status: 429 },
    );
  }

  const { data: menu, error: menuError } = await supabase
    .from("menus")
    .insert({
      shop_id: shopId,
      original_image_url: imageUrl,
      status: "processing",
    })
    .select()
    .single();

  if (menuError) {
    console.error("Error creating menu:", menuError);
    await rollbackNewUpload(MENU_IMAGES_BUCKET, imagePath);
    return NextResponse.json(
      { error: "Failed to create menu record" },
      { status: 500 },
    );
  }

  if (menuItems && menuItems.length > 0) {
    const itemsToInsert = menuItems.map((item, index) => ({
      menu_id: menu.id,
      name: item.name || "Unnamed Item",
      description: item.description || "",
      price: item.price ? parseFloat(item.price) : null,
      display_order: index,
      is_active: true,
    }));

    const { error: itemsError } = await supabase
      .from("menu_items")
      .insert(itemsToInsert);

    if (itemsError) {
      console.error("Error inserting menu items:", itemsError);
    }
  }

  await supabase
    .from("menus")
    .update({ status: "completed" })
    .eq("id", menu.id);

  return NextResponse.json({
    success: true,
    menu: {
      id: menu.id,
      shop_id: menu.shop_id,
      status: "completed",
      itemsCount: menuItems?.length || 0,
    },
  });
}
