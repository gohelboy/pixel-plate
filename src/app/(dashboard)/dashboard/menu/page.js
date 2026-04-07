"use client";

import {
  CheckCircle2,
  FileText,
  Globe,
  Image as ImageIcon,
  Loader2,
  Menu as MenuIcon,
  Plus,
  Upload,
  Utensils,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { MenuCard } from "@/components/menu/menu-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { getStorageObjectPathFromPublicUrl } from "@/lib/storage-path";
import { createClient } from "@/lib/supabase/client";

export default function MenuPage() {
  const router = useRouter();
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [shop, setShop] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      // Get shop
      const { data: shopData } = await supabase
        .from("shops")
        .select("id, name, slug")
        .eq("owner_id", user.id)
        .single();

      if (!shopData) {
        toast.error("Please create a shop first");
        router.push("/dashboard/shop");
        return;
      }

      setShop(shopData);

      // Get menus
      const { data: menusData, error } = await supabase
        .from("menus")
        .select("*")
        .eq("shop_id", shopData.id)
        .order("created_at", { ascending: false });

      // Get item counts for each menu
      if (menusData && menusData.length > 0) {
        const menuIds = menusData.map((m) => m.id);
        const { data: countsData } = await supabase
          .from("menu_items")
          .select("menu_id")
          .in("menu_id", menuIds);

        const countsMap = {};
        countsData?.forEach((item) => {
          countsMap[item.menu_id] = (countsMap[item.menu_id] || 0) + 1;
        });

        menusData.forEach((menu) => {
          menu.itemsCount = countsMap[menu.id] || 0;
        });
      }

      if (error) {
        console.error("Error loading menus:", error);
        toast.error("Failed to load catalogs");
        return;
      }

      setMenus(menusData || []);
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMenu = async (menuId) => {
    if (
      !confirm(
        "Are you sure you want to delete this catalog? This will also delete all items and associated images.",
      )
    ) {
      return;
    }

    setDeletingId(menuId);

    try {
      const { data: menu, error: fetchError } = await supabase
        .from("menus")
        .select("original_image_url")
        .eq("id", menuId)
        .single();

      if (fetchError) throw fetchError;

      const { data: itemRows } = await supabase
        .from("menu_items")
        .select("image_url")
        .eq("menu_id", menuId);

      const paths = new Set();
      const pushPath = (url) => {
        const p = getStorageObjectPathFromPublicUrl(url, "menu-images");
        if (p) paths.add(p);
      };
      pushPath(menu?.original_image_url);
      for (const row of itemRows ?? []) {
        pushPath(row.image_url);
      }

      const { error: deleteError } = await supabase
        .from("menus")
        .delete()
        .eq("id", menuId);

      if (deleteError) throw deleteError;

      if (paths.size > 0) {
        const { error: storageError } = await supabase.storage
          .from("menu-images")
          .remove([...paths]);

        if (storageError) {
          console.warn("Failed to delete menu storage files:", storageError);
        }
      }

      toast.success("Catalog deleted successfully");
      loadData();
    } catch (error) {
      console.error("Error deleting menu:", error);
      toast.error(error.message || "Failed to delete catalog");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-zinc-500 dark:text-zinc-400">Loading catalogs...</p>
        </div>
      </div>
    );
  }

  if (!shop) {
    return (
      <Card className="p-12 text-center bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
          <MenuIcon className="h-8 w-8 text-orange-600 dark:text-orange-500" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
          No Shop Found
        </h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-sm mx-auto">
          You need to set up your shop profile before you can manage catalogs.
        </p>
        <Button
          onClick={() => router.push("/dashboard/shop")}
          size="lg"
          className="bg-orange-600 hover:bg-orange-700 text-white shadow-md"
        >
          Create Shop Profile
        </Button>
      </Card>
    );
  }

  const totalItems = menus.reduce(
    (sum, menu) => sum + (menu.itemsCount || 0),
    0,
  );
  const completedMenus = menus.filter((m) => m.status === "completed").length;
  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const publicMenuUrl = shop ? `${appUrl}/menu/${shop.slug}` : "";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Catalogs
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Manage your catalogs and extracted items
          </p>
        </div>
        <div className="flex items-center gap-3">
          {publicMenuUrl && (
            <a
              href={publicMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-lg transition-colors"
            >
              <Globe className="h-4 w-4" />
              View Live
            </a>
          )}
          <Link href="/dashboard/menu/upload">
            <Button className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm">
              <Plus className="mr-2 h-4 w-4" />
              New Upload
            </Button>
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      {menus.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
                <FileText className="h-6 w-6 text-orange-600 dark:text-orange-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Total catalogs
                </p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {menus.length}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Completed
                </p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {completedMenus}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                <Utensils className="h-6 w-6 text-blue-600 dark:text-blue-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  Total Items
                </p>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {totalItems}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu List */}
      {menus.length === 0
        ? <EmptyState
            icon={ImageIcon}
            title="No catalogs yet"
            description="Upload your first catalog to get started. Our AI will extract items from your image automatically."
            action={
              <Link href="/dashboard/menu/upload">
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white shadow-md mt-4"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload your first catalog
                </Button>
              </Link>
            }
            className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
            iconClassName="bg-zinc-100 dark:bg-zinc-800 text-zinc-400"
          />
        : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menus.map((menu, index) => (
              <MenuCard
                key={menu.id}
                menu={menu}
                index={index}
                shopSlug={shop?.slug}
                onDelete={handleDeleteMenu}
                isDeleting={deletingId === menu.id}
              />
            ))}
          </div>}
    </div>
  );
}
