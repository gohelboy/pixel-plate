"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MenuCard } from "@/components/menu/menu-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useConfirm } from "@/hooks/use-confirm";
import {
  DASHBOARD_MENUS_QUERY_KEY,
  fetchDashboardMenusData,
} from "@/lib/menu/dashboard-menus-query";
import {
  CheckCircle2,
  ClipboardList,
  FileText,
  Globe,
  Image as ImageIcon,
  Loader2,
  Menu as MenuIcon,
  Plus,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function MenuPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState(null);
  const { confirm, confirmDialog } = useConfirm();
  const { data, isPending, error } = useQuery({
    queryKey: DASHBOARD_MENUS_QUERY_KEY,
    queryFn: fetchDashboardMenusData,
    retry: false,
  });
  const menus = data?.menus || [];
  const shop = data?.shop || null;

  useEffect(() => {
    if (!data?.redirectTo) {
      return;
    }

    if (data.missingShop) {
      toast.error("Please create a shop first");
    }

    router.push(data.redirectTo);
  }, [data?.missingShop, data?.redirectTo, router]);

  useEffect(() => {
    if (!error) {
      return;
    }

    console.error("Error loading menus:", error);
    toast.error(error.message || "Failed to load catalogs");
  }, [error]);

  const deleteMenuMutation = useMutation({
    mutationFn: async (menuId) => {
      const res = await fetch(`/api/menu/${menuId}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete catalog");
      }
      return data;
    },
    onSuccess: async () => {
      toast.success("Catalog deleted successfully");
      await queryClient.invalidateQueries({ queryKey: DASHBOARD_MENUS_QUERY_KEY });
    },
    onError: (error) => {
      console.error("Error deleting menu:", error);
      toast.error(error.message || "Failed to delete catalog");
    },
  });

  const handleDeleteMenu = async (menuId) => {
    const ok = await confirm({
      title: "Delete this catalog?",
      description:
        "This permanently deletes the catalog, all its items, and removes associated images from storage.",
      confirmLabel: "Delete catalog",
      cancelLabel: "Keep",
      destructive: true,
    });
    if (!ok) return;

    setDeletingId(menuId);

    try {
      await deleteMenuMutation.mutateAsync(menuId);
    } finally {
      setDeletingId(null);
    }
  };

  if (isPending) {
    return (
      <>
        {confirmDialog}
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
            <p className="text-zinc-500 dark:text-zinc-400">
              Loading catalogs...
            </p>
          </div>
        </div>
      </>
    );
  }

  if (!shop) {
    return (
      <>
        {confirmDialog}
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
      </>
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
    <>
      {confirmDialog}
      <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Menus
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Manage your menus and extracted items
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
                <ClipboardList className="h-6 w-6 text-blue-600 dark:text-blue-500" />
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
      {menus.length === 0 ? (
        <EmptyState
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
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
        </div>
      )}
    </div>
    </>
  );
}
