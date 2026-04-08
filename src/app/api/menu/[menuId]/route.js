import { NextResponse } from "next/server";
import { requireAuthUser } from "@/lib/api/auth";
import { getRouteParam } from "@/lib/api/route-params";
import {
  collectMenuImagePathsFromRows,
  MENU_IMAGES_BUCKET,
} from "@/lib/menu/collect-menu-storage-paths";
import { createClient } from "@/lib/supabase/server";

/**
 * Delete a catalog (menu): removes DB row (cascades menu_items) then storage files.
 */
export async function DELETE(_request, context) {
  try {
    const menuId = await getRouteParam(context.params, "menuId");
    if (!menuId) {
      return NextResponse.json({ error: "Missing menu id" }, { status: 400 });
    }

    const supabase = await createClient();
    const auth = await requireAuthUser(supabase);
    if ("response" in auth) return auth.response;

    const { user } = auth;

    const { data: menu, error: menuError } = await supabase
      .from("menus")
      .select("id, shop_id, original_image_url")
      .eq("id", menuId)
      .maybeSingle();

    if (menuError) {
      return NextResponse.json(
        { error: "Failed to load catalog" },
        { status: 500 },
      );
    }
    if (!menu) {
      return NextResponse.json({ error: "Catalog not found" }, { status: 404 });
    }

    const { data: shop, error: shopError } = await supabase
      .from("shops")
      .select("id")
      .eq("id", menu.shop_id)
      .eq("owner_id", user.id)
      .maybeSingle();

    if (shopError) {
      return NextResponse.json(
        { error: "Failed to verify shop" },
        { status: 500 },
      );
    }
    if (!shop) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { data: itemRows } = await supabase
      .from("menu_items")
      .select("image_url")
      .eq("menu_id", menuId);

    const paths = collectMenuImagePathsFromRows(menu, itemRows ?? []);

    const { error: deleteError } = await supabase
      .from("menus")
      .delete()
      .eq("id", menuId);

    if (deleteError) {
      console.error("delete menu:", deleteError);
      return NextResponse.json(
        { error: "Failed to delete catalog" },
        { status: 500 },
      );
    }

    if (paths.length > 0) {
      const { error: storageError } = await supabase.storage
        .from(MENU_IMAGES_BUCKET)
        .remove(paths);

      if (storageError) {
        console.warn("delete menu storage files:", storageError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/menu/[menuId]:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete catalog" },
      { status: 500 },
    );
  }
}
