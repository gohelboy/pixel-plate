"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useConfirm } from "@/hooks/use-confirm";
import { formatPrice } from "@/lib/currency";
import {
  fetchDashboardMenuDetail,
  makeDashboardMenuDetailQueryKey,
} from "@/lib/menu/dashboard-menu-detail-query";
import { getStorageObjectPathFromPublicUrl } from "@/lib/storage-path";
import { createClient } from "@/lib/supabase/client";
import {
  ArrowLeft,
  Edit,
  Image as ImageIcon,
  Loader2,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function MenuDetailPage() {
  const params = useParams();
  const menuId = params.menuId;
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);
  const [tempItemId, setTempItemId] = useState(null);
  const [isAddingItem, setIsAddingItem] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    description: "",
    price: "",
  });
  const supabase = createClient();
  const { confirm, confirmDialog } = useConfirm();
  const menuDetailQueryKey = makeDashboardMenuDetailQueryKey(menuId);
  const {
    data,
    isPending: loading,
    error: menuDetailError,
  } = useQuery({
    queryKey: menuDetailQueryKey,
    queryFn: () => fetchDashboardMenuDetail(menuId),
    enabled: Boolean(menuId),
    retry: false,
  });
  const menuItems = data?.menuItems ?? [];
  const shopCurrency = data?.shopCurrency ?? "USD";

  useEffect(() => {
    if (!menuDetailError) {
      return;
    }

    console.error("Error loading menu items:", menuDetailError);
    toast.error(menuDetailError.message || "Failed to load items");
  }, [menuDetailError]);

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditForm({
      name: item.name,
      description: item.description || "",
      price: item.price ? item.price.toString() : "",
    });
  };

  const handleCancelEdit = async (itemIdToCancel) => {
    // If this is a temporary row created by "Add New Item", remove it on cancel
    if (itemIdToCancel && tempItemId && itemIdToCancel === tempItemId) {
      try {
        const cancelled = menuItems.find((it) => it.id === itemIdToCancel);
        const path = getStorageObjectPathFromPublicUrl(
          cancelled?.image_url,
          "menu-images",
        );
        const { error } = await supabase
          .from("menu_items")
          .delete()
          .eq("id", itemIdToCancel);

        if (error) throw error;

        if (path) {
          const { error: storageError } = await supabase.storage
            .from("menu-images")
            .remove([path]);
          if (storageError) {
            console.warn("Failed to delete temp item image:", storageError);
          }
        }

        // Keep UI consistent immediately
        queryClient.setQueryData(menuDetailQueryKey, (current) => ({
          shopCurrency: current?.shopCurrency ?? "USD",
          menuItems: (current?.menuItems ?? []).filter(
            (it) => it.id !== itemIdToCancel,
          ),
        }));
      } catch (error) {
        console.error("Error cancelling temp menu item:", error);
        toast.error("Failed to cancel adding item");
      } finally {
        setTempItemId(null);
      }
    }

    setEditingId(null);
    setEditForm({ name: "", description: "", price: "" });
  };

  const handleAddNewItem = async () => {
    if (!menuId || isAddingItem) return;

    setIsAddingItem(true);
    try {
      const nextDisplayOrder =
        (menuItems || []).reduce((max, item) => {
          const v =
            typeof item.display_order === "number" ? item.display_order : 0;
          return Math.max(max, v);
        }, 0) + 1;

      const { data: inserted, error } = await supabase
        .from("menu_items")
        .insert({
          menu_id: menuId,
          name: "New item",
          description: null,
          price: null,
          is_active: true,
          display_order: nextDisplayOrder,
        })
        .select("*")
        .single();

      if (error) throw error;

      setTempItemId(inserted.id);
      setEditingId(inserted.id);
      setEditForm({
        name: inserted.name || "",
        description: inserted.description || "",
        price: inserted.price ? inserted.price.toString() : "",
      });

      queryClient.setQueryData(menuDetailQueryKey, (current) => ({
        shopCurrency: current?.shopCurrency ?? "USD",
        menuItems: [...(current?.menuItems ?? []), inserted],
      }));
    } catch (error) {
      console.error("Error adding menu item:", error);
      toast.error("Failed to add item");
    } finally {
      setIsAddingItem(false);
    }
  };

  const handleSaveEdit = async (itemId) => {
    setIsSaving(true);
    try {
      if (!editForm.name || editForm.name.trim().length === 0) {
        toast.error("Item name is required");
        return;
      }

      const updateData = {
        name: editForm.name.trim(),
        description: editForm.description || null,
        price: editForm.price ? parseFloat(editForm.price) : null,
      };

      const { error } = await supabase
        .from("menu_items")
        .update(updateData)
        .eq("id", itemId);

      if (error) throw error;

      toast.success("Item updated successfully");
      setEditingId(null);
      if (tempItemId && itemId === tempItemId) setTempItemId(null);
      queryClient.setQueryData(menuDetailQueryKey, (current) => ({
        shopCurrency: current?.shopCurrency ?? "USD",
        menuItems: (current?.menuItems ?? []).map((item) =>
          item.id === itemId ? { ...item, ...updateData } : item,
        ),
      }));
    } catch (error) {
      console.error("Error updating item:", error);
      toast.error("Failed to update item");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (itemId) => {
    const ok = await confirm({
      title: "Delete this item?",
      description:
        "This removes the item from your catalog and deletes its image from storage.",
      confirmLabel: "Delete",
      cancelLabel: "Cancel",
      destructive: true,
    });
    if (!ok) return;

    setDeletingId(itemId);
    try {
      const removed = menuItems.find((it) => it.id === itemId);
      const path = getStorageObjectPathFromPublicUrl(
        removed?.image_url,
        "menu-images",
      );

      const { error } = await supabase
        .from("menu_items")
        .delete()
        .eq("id", itemId);

      if (error) throw error;

      if (path) {
        const { error: storageError } = await supabase.storage
          .from("menu-images")
          .remove([path]);
        if (storageError) {
          console.warn("Failed to delete item image:", storageError);
        }
      }

      toast.success("Item deleted successfully");
      queryClient.setQueryData(menuDetailQueryKey, (current) => ({
        shopCurrency: current?.shopCurrency ?? "USD",
        menuItems: (current?.menuItems ?? []).filter((item) => item.id !== itemId),
      }));
    } catch (error) {
      console.error("Error deleting item:", error);
      toast.error("Failed to delete item");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleActive = async (itemId, currentStatus) => {
    try {
      const { error } = await supabase
        .from("menu_items")
        .update({ is_active: !currentStatus })
        .eq("id", itemId);

      if (error) throw error;

      toast.success(`Item ${!currentStatus ? "activated" : "deactivated"}`);
      queryClient.setQueryData(menuDetailQueryKey, (current) => ({
        shopCurrency: current?.shopCurrency ?? "USD",
        menuItems: (current?.menuItems ?? []).map((item) =>
          item.id === itemId ? { ...item, is_active: !currentStatus } : item,
        ),
      }));
    } catch (error) {
      console.error("Error toggling item:", error);
      toast.error("Failed to update item status");
    }
  };

  const handleImageUpload = async (itemId, event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      event.target.value = "";
      return;
    }

    setUploadingId(itemId);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("itemId", itemId);

      const response = await fetch("/api/menu/item/upload-image", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Failed to upload image");
        return;
      }

      toast.success("Item image updated");

      queryClient.setQueryData(menuDetailQueryKey, (current) => ({
        shopCurrency: current?.shopCurrency ?? "USD",
        menuItems: (current?.menuItems ?? []).map((item) =>
          item.id === itemId
            ? { ...item, image_url: data.imageUrl, image_type: "uploaded" }
            : item,
        ),
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error("Failed to upload image");
    } finally {
      setUploadingId(null);
      event.target.value = "";
    }
  };

  if (loading) {
    return (
      <>
        {confirmDialog}
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
        </div>
      </>
    );
  }

  return (
    <>
      {confirmDialog}
      <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <Link
          href="/dashboard/menu"
          className="inline-flex items-center text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Menu
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
              Menu items
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 mt-1">
              Manage items for this menu
            </p>
          </div>
          <Button
            className="bg-orange-600 hover:bg-orange-700 text-white shadow-sm"
            onClick={handleAddNewItem}
            disabled={isAddingItem}
          >
            <Plus className="mr-2 h-4 w-4" />
            {isAddingItem ? "Adding…" : "Add New Item"}
          </Button>
        </div>
      </div>

      {menuItems.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No items yet"
          description="This menu doesn't have any items yet. Add your first item to get started."
          iconClassName="text-zinc-400 bg-zinc-100 dark:bg-zinc-800"
          action={
            <Button
              className="mt-4 bg-orange-600 hover:bg-orange-700 text-white"
              onClick={handleAddNewItem}
              disabled={isAddingItem}
            >
              <Plus className="mr-2 h-4 w-4" />
              {isAddingItem ? "Adding…" : "Add Item"}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {menuItems.map((item) => (
            <Card
              key={item.id}
              className={`
                group relative overflow-hidden transition-all
                ${
                  item.is_active
                    ? "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-orange-300 dark:hover:border-orange-800"
                    : "bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 opacity-75"
                }
              `}
            >
              {editingId === item.id ? (
                <div className="p-6 bg-orange-50/30 dark:bg-orange-900/10">
                  <div className="grid gap-4">
                    <div className="grid sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 block">
                          Item Name
                        </Label>
                        <Input
                          value={editForm.name}
                          onChange={(e) =>
                            setEditForm({
                              ...editForm,
                              name: e.target.value,
                            })
                          }
                          className="bg-white dark:bg-zinc-950"
                          placeholder="e.g. Classic Burger"
                        />
                      </div>
                      <div>
                        <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 block">
                          Price
                        </Label>
                        <div className="relative">
                          <span className="absolute left-3 top-2.5 text-zinc-400 text-sm">
                            $
                          </span>
                          <Input
                            type="number"
                            step="0.01"
                            value={editForm.price}
                            onChange={(e) =>
                              setEditForm({
                                ...editForm,
                                price: e.target.value,
                              })
                            }
                            placeholder="0.00"
                            className="pl-7 bg-white dark:bg-zinc-950"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-1.5 block">
                        Description
                      </Label>
                      <Textarea
                        value={editForm.description}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            description: e.target.value,
                          })
                        }
                        rows={2}
                        className="bg-white dark:bg-zinc-950 resize-none"
                        placeholder="Describe the item..."
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCancelEdit(item.id)}
                        disabled={isSaving}
                        className="text-zinc-500 hover:text-zinc-900"
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleSaveEdit(item.id)}
                        className="bg-orange-600 hover:bg-orange-700 text-white min-w-[100px]"
                        isLoading={isSaving}
                      >
                        <Save className="mr-2 h-4 w-4" />
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-6">
                  {/* Image Section */}
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    {item.image_url ? (
                      <>
                        {/* biome-ignore lint/performance/noImgElement: dashboard item thumbnails are editor previews sourced from uploaded URLs */}
                        <img
                        src={item.image_url}
                        alt={item.name}
                        className="h-20 w-20 sm:h-24 sm:w-24 rounded-lg object-cover border border-zinc-100 dark:border-zinc-800 shadow-sm"
                        />
                      </>
                    ) : (
                      <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-300 dark:text-zinc-600">
                        <ImageIcon className="h-8 w-8" />
                      </div>
                    )}
                    <input
                      id={`item-image-${item.id}`}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(event) => handleImageUpload(item.id, event)}
                    />
                    <Button
                      type="button"
                      size="xs"
                      variant="outline"
                      className="h-7 px-2 text-xs"
                      onClick={() =>
                        document
                          .getElementById(`item-image-${item.id}`)
                          ?.click()
                      }
                      disabled={uploadingId === item.id}
                    >
                      {uploadingId === item.id ? (
                        <>
                          <Loader2 className="mr-1.5 h-3 w-3 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <ImageIcon className="mr-1.5 h-3 w-3" />
                          {item.image_url ? "Change image" : "Upload image"}
                        </>
                      )}
                    </Button>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg text-zinc-900 dark:text-white group-hover:text-orange-600 transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                          {item.description || "No description provided."}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="block text-lg font-bold text-zinc-900 dark:text-white">
                          {item.price
                            ? formatPrice(item.price, shopCurrency)
                            : "-"}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={item.is_active}
                            onCheckedChange={() =>
                              handleToggleActive(item.id, item.is_active)
                            }
                            className="scale-75 data-[state=checked]:bg-green-500"
                          />
                          <span
                            className={`text-xs font-medium ${item.is_active ? "text-green-600 dark:text-green-400" : "text-zinc-400"}`}
                          >
                            {item.is_active ? "Visible" : "Hidden"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleEdit(item)}
                          className="h-8 w-8 p-0 hover:bg-orange-50 hover:text-orange-600 dark:hover:bg-orange-900/20 dark:hover:text-orange-400"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(item.id)}
                          className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                          isLoading={deletingId === item.id}
                        >
                          {!deletingId && <Trash2 className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
