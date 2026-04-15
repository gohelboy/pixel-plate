"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AddressAutocompleteInput } from "@/components/address/address-autocomplete-input";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useConfirm } from "@/hooks/use-confirm";
import { useShopMedia } from "@/hooks/use-shop-media";
import { normalizeInstagramHandle } from "@/lib/instagram";
import { SHOP_CURRENCIES } from "@/lib/shop/currencies";
import {
  fetchOwnedShopForDashboard,
  makeOwnedShopQueryKey,
} from "@/lib/shop/dashboard-owned-shop-query";
import { SHOP_CATEGORIES } from "@/lib/shop/categories";
import { shopFormSchema } from "@/lib/shop/schema";
import { generateSlug } from "@/lib/slug";
import { createClient } from "@/lib/supabase/client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  Columns2,
  DollarSign,
  FileText,
  Globe,
  Image as ImageIcon,
  Instagram,
  LayoutGrid,
  List,
  Loader2,
  MapPin,
  Palette,
  Phone,
  QrCode,
  Store,
  Tag,
  Upload,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

function SectionCard({ icon: Icon, title, children }) {
  return (
    <div className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2.5 bg-zinc-50/60 dark:bg-zinc-800/40">
        <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/40">
          <Icon className="h-3.5 w-3.5 text-orange-600 dark:text-orange-500" />
        </div>
        <h2 className="text-sm font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] tracking-tight">
          {title}
        </h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export default function ShopPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [shop, setShop] = useState(null);
  const supabase = createClient();
  const { confirm, confirmDialog } = useConfirm();
  const shopQueryOptions = { redirectOnMissingShop: false };
  const shopQueryKey = makeOwnedShopQueryKey("*", shopQueryOptions);

  const form = useForm({
    resolver: zodResolver(shopFormSchema),
    defaultValues: {
      name: "",
      slug: "",
      address: "",
      phone: "",
      instagram_handle: "",
      description: "",
      category: "other",
      theme_color: "#f97316",
      theme_name: "classic",
      layout_mode: "grid",
      upi_id: "",
      currency: "INR",
    },
  });

  const { reset } = form;

  const {
    imagePreview,
    bannerPreview,
    upiQrPreview,
    hasNewImage,
    hasNewBanner,
    hasNewUpiQr,
    isUploadingImage,
    isUploadingBanner,
    isUploadingUpiQr,
    handleImageChange,
    handleBannerChange,
    handleUpiQrChange,
    handleImageUpload,
    handleBannerUpload,
    handleUpiQrUpload,
    handleRemoveImage,
    handleRemoveBanner,
    handleRemoveUpiQr,
    syncFromShop,
    imageInputId,
    bannerInputId,
    upiQrInputId,
  } = useShopMedia(shop, setShop, supabase, confirm);

  const applyShopToForm = (shopData) => {
    if (!shopData) {
      setShop(null);
      syncFromShop(null);
      reset({
        name: "",
        slug: "",
        address: "",
        phone: "",
        instagram_handle: "",
        description: "",
        category: "other",
        theme_color: "#f97316",
        theme_name: "classic",
        layout_mode: "grid",
        upi_id: "",
        currency: "INR",
      });
      return;
    }

    setShop(shopData);
    syncFromShop(shopData);
    reset({
      name: shopData.name,
      slug: shopData.slug,
      address: shopData.address || "",
      phone: shopData.phone || "",
      instagram_handle: shopData.instagram_handle || "",
      description: shopData.description || "",
      category: shopData.category || "other",
      theme_color: shopData.theme_color || "#f97316",
      theme_name: shopData.theme_name || "classic",
      layout_mode: shopData.layout_mode || "grid",
      upi_id: shopData.upi_id || "",
      currency: shopData.currency || "USD",
    });
  };

  const {
    data: shopResult,
    isPending: isLoadingShop,
    error: shopError,
  } = useQuery({
    queryKey: shopQueryKey,
    queryFn: () => fetchOwnedShopForDashboard("*", shopQueryOptions),
    retry: false,
  });

  useEffect(() => {
    if (!shopResult) {
      return;
    }

    if (shopResult.redirectTo) {
      router.push(shopResult.redirectTo);
      return;
    }

    applyShopToForm(shopResult.shop);
  }, [reset, router, shopResult, syncFromShop]);

  useEffect(() => {
    if (!shopError) {
      return;
    }

    console.error("Error loading shop:", shopError);
    toast.error("Failed to load shop settings.");
  }, [shopError]);

  const handleNameChange = (e) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (!shop) {
      form.setValue("slug", generateSlug(name));
    }
  };

  const saveShopMutation = useMutation({
    mutationFn: async (data) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        throw new Error("You must be logged in");
      }

      const ig = normalizeInstagramHandle(data.instagram_handle);

      if (shop) {
        const { data: updatedShop, error } = await supabase
          .from("shops")
          .update({
            name: data.name,
            slug: data.slug,
            address: data.address || null,
            phone: data.phone || null,
            instagram_handle: ig || null,
            description: data.description || null,
            category: data.category || "other",
            theme_color: data.theme_color || "#f97316",
            theme_name: data.theme_name || "classic",
            layout_mode: data.layout_mode || "grid",
            upi_id: data.upi_id?.trim() || null,
            currency: data.currency || "USD",
          })
          .eq("id", shop.id)
          .select("*")
          .single();

        if (error) {
          throw error;
        }

        return {
          shop: updatedShop,
          created: false,
        };
      } else {
        const { data: createdShop, error } = await supabase
          .from("shops")
          .insert({
            owner_id: user.id,
            name: data.name,
            slug: data.slug,
            address: data.address || null,
            phone: data.phone || null,
            instagram_handle: ig || null,
            description: data.description || null,
            category: data.category || "other",
            theme_color: data.theme_color || "#f97316",
            theme_name: data.theme_name || "classic",
            layout_mode: data.layout_mode || "grid",
            upi_id: data.upi_id?.trim() || null,
            currency: data.currency || "USD",
          })
          .select("*")
          .single();

        if (error) {
          throw error;
        }

        return {
          shop: createdShop,
          created: true,
        };
      }
    },
    onSuccess: ({ shop: nextShop, created }) => {
      queryClient.setQueryData(shopQueryKey, {
        shop: nextShop,
        redirectTo: null,
        missingShop: false,
      });
      applyShopToForm(nextShop);
      toast.success(
        created ? "Shop created successfully!" : "Shop updated successfully!",
      );
      router.refresh();
    },
    onError: (error) => {
      if (error.code === "23505") {
        toast.error("This slug is already taken. Please choose another.");
        return;
      }
      if (error.message === "You must be logged in") {
        toast.error(error.message);
        return;
      }
      toast.error(error.message || "An unexpected error occurred");
      console.error("Error:", error);
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await saveShopMutation.mutateAsync(data);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoadingShop) {
    return (
      <>
        {confirmDialog}
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
            <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">
              Loading shop settings...
            </p>
          </div>
        </div>
      </>
    );
  }

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const menuUrl = shop ? `${appUrl}/menu/${shop.slug}` : "";

  return (
    <>
      {confirmDialog}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-5 max-w-full">
            {/* ── Page Header ── */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-1">
              <div>
                <div className="flex items-center gap-2.5 mb-1">
                  <div className="p-1.5 rounded-lg bg-orange-100 dark:bg-orange-950/30">
                    <Store className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                  </div>
                  <h1 className="text-xl sm:text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                    Shop Settings
                  </h1>
                </div>
                <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] ml-9">
                  {shop
                    ? "Manage your shop information and branding"
                    : "Create your shop to get started with Digithela"}
                </p>
              </div>
              {shop && menuUrl && (
                <a
                  href={menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 text-sm font-medium text-orange-600 dark:text-orange-500 border border-orange-300 dark:border-orange-700 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors shrink-0"
                >
                  <Globe className="h-4 w-4" />
                  View catalog
                </a>
              )}
            </div>

            {/* ── Visual Branding ── */}
            <SectionCard icon={ImageIcon} title="Visual Branding">
              <div className="space-y-5">
                {/* Logo + Banner side-by-side on desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 items-start">
                  {/* Logo */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-dashed border-orange-200 dark:border-orange-800 bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 flex items-center justify-center">
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="Shop logo"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <ImageIcon className="h-7 w-7 text-orange-300 dark:text-orange-600" />
                        )}
                      </div>
                      {imagePreview && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute -top-1.5 -right-1.5 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove logo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <div className="flex flex-col items-center gap-2 w-full">
                      <Label
                        htmlFor={imageInputId}
                        className="cursor-pointer w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] transition-colors"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        {imagePreview ? "Change" : "Upload Logo"}
                      </Label>
                      <input
                        id={imageInputId}
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      {hasNewImage && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleImageUpload}
                          disabled={isUploadingImage}
                          isLoading={isUploadingImage}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white text-xs h-8"
                        >
                          {!isUploadingImage && (
                            <>
                              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                              Save
                            </>
                          )}
                          {isUploadingImage && "Saving..."}
                        </Button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#9B9B9B] dark:text-[#666] text-center leading-tight">
                      Square · max 5MB
                    </p>
                  </div>

                  {/* Banner */}
                  <div className="space-y-2.5">
                    <div className="relative group w-full rounded-xl overflow-hidden border-2 border-dashed border-orange-200 dark:border-orange-800 bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 h-32 sm:h-40 flex items-center justify-center">
                      {bannerPreview ? (
                        <>
                          <img
                            src={bannerPreview}
                            alt="Shop banner"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={handleRemoveBanner}
                            className="absolute top-2 right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Remove banner"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </>
                      ) : (
                        <div className="text-center">
                          <ImageIcon className="h-8 w-8 text-orange-300 dark:text-orange-700 mx-auto mb-1" />
                          <p className="text-xs text-[#9B9B9B]">
                            No banner image
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Label
                        htmlFor={bannerInputId}
                        className="cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] transition-colors"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        {bannerPreview ? "Change Banner" : "Upload Banner"}
                      </Label>
                      <input
                        id={bannerInputId}
                        type="file"
                        accept="image/*"
                        onChange={handleBannerChange}
                        className="hidden"
                      />
                      {hasNewBanner && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={handleBannerUpload}
                          disabled={isUploadingBanner}
                          isLoading={isUploadingBanner}
                          className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-8"
                        >
                          {!isUploadingBanner && (
                            <>
                              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                              Save
                            </>
                          )}
                          {isUploadingBanner && "Saving..."}
                        </Button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#9B9B9B] dark:text-[#666]">
                      16:9 or 21:9 · max 5MB · JPG, PNG, WebP
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* ── Basic Information ── */}
            <SectionCard icon={FileText} title="Basic Information">
              <div className="space-y-4">
                {/* Name + Slug */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <Store className="h-3.5 w-3.5 text-orange-500" />
                          Shop Name *
                        </FormLabel>
                        <Input
                          placeholder="The Burger Shack"
                          {...field}
                          onChange={(e) => {
                            field.onChange(e);
                            handleNameChange(e);
                          }}
                          disabled={isLoading}
                          className="h-9 text-sm"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="slug"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5 text-orange-500" />
                          URL Slug *
                          {shop && (
                            <span className="text-[10px] text-[#9B9B9B] font-normal ml-1">
                              (locked)
                            </span>
                          )}
                        </FormLabel>
                        <Input
                          placeholder="the-burger-shack"
                          {...field}
                          disabled={isLoading || !!shop}
                          className="h-9 text-sm font-mono"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Public URL preview */}
                <FormField
                  control={form.control}
                  name="slug"
                  render={({ field }) => (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
                      <Globe className="h-3.5 w-3.5 text-orange-500 shrink-0" />
                      <code className="text-xs text-orange-600 dark:text-orange-400 font-mono flex-1 min-w-0 truncate">
                        {appUrl}/menu/{field.value || "your-slug"}
                      </code>
                      {field.value && (
                        <CopyButton text={`${appUrl}/menu/${field.value}`} />
                      )}
                    </div>
                  )}
                />

                {/* Address + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-orange-500" />
                          Address
                        </FormLabel>
                        <AddressAutocompleteInput
                          field={field}
                          disabled={isLoading}
                          placeholder="Start typing your address..."
                          className="h-9 text-sm"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-orange-500" />
                          Phone
                        </FormLabel>
                        <Input
                          placeholder="+91 98765 43210"
                          {...field}
                          disabled={isLoading}
                          className="h-9 text-sm"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Instagram */}
                <FormField
                  control={form.control}
                  name="instagram_handle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                        <Instagram className="h-3.5 w-3.5 text-orange-500" />
                        Instagram
                      </FormLabel>
                      <div className="flex min-w-0 rounded-md shadow-xs">
                        <span className="inline-flex shrink-0 items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                          @
                        </span>
                        <Input
                          placeholder="yourshop"
                          {...field}
                          disabled={isLoading}
                          className="min-w-0 flex-1 rounded-l-none h-9 text-sm"
                          autoComplete="off"
                        />
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Description */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium">
                        Description
                      </FormLabel>
                      <Textarea
                        placeholder="Tell customers about your shop, specialties, and what makes you unique..."
                        {...field}
                        disabled={isLoading}
                        rows={3}
                        className="text-sm resize-none"
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Category */}
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-orange-500" />
                        Business Category
                      </FormLabel>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {SHOP_CATEGORIES.map((cat) => {
                          const active = field.value === cat.value;
                          const Icon = cat.icon;
                          return (
                            <button
                              key={cat.value}
                              type="button"
                              onClick={() => field.onChange(cat.value)}
                              className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 transition-all text-center ${
                                active
                                  ? "border-orange-500 bg-orange-50 dark:bg-orange-950/30 scale-[1.02]"
                                  : "border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700 bg-white dark:bg-zinc-800/50"
                              }`}
                            >
                              <Icon
                                className="h-5 w-5"
                                style={{ color: active ? "#f97316" : cat.color }}
                              />
                              <span className={`text-[11px] font-semibold leading-tight ${active ? "text-orange-600 dark:text-orange-400" : "text-[#2C2C2C] dark:text-[#FAF8F3]"}`}>
                                {cat.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </SectionCard>

            {/* ── Business Settings ── */}
            <SectionCard icon={DollarSign} title="Business Settings">
              <div className="space-y-5">
                {/* Currency + UPI ID side by side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="currency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <DollarSign className="h-3.5 w-3.5 text-orange-500" />
                          Currency *
                        </FormLabel>
                        <Select
                          value={field.value}
                          onValueChange={field.onChange}
                          disabled={isLoading}
                        >
                          <SelectTrigger className="h-9 text-sm">
                            <SelectValue placeholder="Select currency" />
                          </SelectTrigger>
                          <SelectContent>
                            {SHOP_CURRENCIES.map((currency) => (
                              <SelectItem
                                key={currency.code}
                                value={currency.code}
                              >
                                <span className="flex items-center gap-2">
                                  <span className="font-medium w-6">
                                    {currency.symbol}
                                  </span>
                                  <span>{currency.code}</span>
                                  <span className="text-zinc-400 text-xs hidden sm:inline">
                                    {currency.name}
                                  </span>
                                </span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="upi_id"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <QrCode className="h-3.5 w-3.5 text-orange-500" />
                          UPI ID
                        </FormLabel>
                        <Input
                          placeholder="yourname@bank"
                          {...field}
                          disabled={isLoading}
                          autoComplete="off"
                          className="h-9 text-sm font-mono"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* UPI QR — compact horizontal block */}
                <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 p-4 bg-zinc-50/50 dark:bg-zinc-800/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <QrCode className="h-4 w-4 text-orange-500" />
                      <p className="text-xs font-medium text-[#2C2C2C] dark:text-[#FAF8F3]">
                        UPI QR Code
                      </p>
                      <span className="text-[11px] text-[#9B9B9B]">
                        (optional)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    {/* QR preview */}
                    <div className="relative group shrink-0">
                      <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-dashed border-orange-200 dark:border-orange-800 bg-white dark:bg-zinc-900 flex items-center justify-center">
                        {upiQrPreview ? (
                          <img
                            src={upiQrPreview}
                            alt="UPI QR code"
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <QrCode className="h-7 w-7 text-orange-300 dark:text-orange-700" />
                        )}
                      </div>
                      {upiQrPreview && (
                        <button
                          type="button"
                          onClick={handleRemoveUpiQr}
                          className="absolute -top-1.5 -right-1.5 p-1 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove UPI QR"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </div>

                    {/* Upload controls */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        <Label
                          htmlFor={upiQrInputId}
                          className="cursor-pointer flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800 text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] transition-colors"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          {upiQrPreview ? "Change QR" : "Upload QR"}
                        </Label>
                        <input
                          id={upiQrInputId}
                          type="file"
                          accept="image/*"
                          onChange={handleUpiQrChange}
                          className="hidden"
                        />
                        {hasNewUpiQr && (
                          <Button
                            type="button"
                            size="sm"
                            onClick={handleUpiQrUpload}
                            disabled={isUploadingUpiQr}
                            isLoading={isUploadingUpiQr}
                            className="bg-orange-500 hover:bg-orange-600 text-white text-xs h-8"
                          >
                            {!isUploadingUpiQr && (
                              <>
                                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />
                                Save
                              </>
                            )}
                            {isUploadingUpiQr && "Saving..."}
                          </Button>
                        )}
                      </div>
                      <p className="text-[11px] text-[#9B9B9B] dark:text-[#666]">
                        Square image · max 5MB. Customers can scan to pay
                        directly.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* ── Brand & Layout ── */}
            <SectionCard icon={Palette} title="Brand & Layout">
              <div className="space-y-5">
                {/* Accent Color */}
                <FormField
                  control={form.control}
                  name="theme_color"
                  render={({ field }) => {
                    const PRESETS = [
                      { label: "Orange", value: "#f97316" },
                      { label: "Red", value: "#ef4444" },
                      { label: "Rose", value: "#f43f5e" },
                      { label: "Violet", value: "#8b5cf6" },
                      { label: "Blue", value: "#3b82f6" },
                      { label: "Indigo", value: "#6366f1" },
                      { label: "Teal", value: "#14b8a6" },
                      { label: "Green", value: "#22c55e" },
                      { label: "Amber", value: "#f59e0b" },
                      { label: "Slate", value: "#64748b" },
                    ];
                    return (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <Palette className="h-3.5 w-3.5 text-orange-500" />
                          Accent Color
                        </FormLabel>
                        <div className="space-y-3">
                          {/* Swatches + custom picker in one row */}
                          <div className="flex flex-wrap items-center gap-2">
                            {PRESETS.map((preset) => (
                              <button
                                key={preset.value}
                                type="button"
                                title={preset.label}
                                onClick={() => field.onChange(preset.value)}
                                className="w-7 h-7 rounded-full border-2 transition-all hover:scale-110 focus:outline-none"
                                style={{
                                  backgroundColor: preset.value,
                                  borderColor:
                                    field.value === preset.value
                                      ? "#1a1a1a"
                                      : "transparent",
                                  boxShadow:
                                    field.value === preset.value
                                      ? `0 0 0 3px ${preset.value}50`
                                      : undefined,
                                }}
                              />
                            ))}
                            {/* Divider */}
                            <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-700 mx-1" />
                            {/* Native color picker */}
                            <label
                              className="relative cursor-pointer group"
                              title="Pick any color"
                            >
                              <div
                                className="w-7 h-7 rounded-full border-2 border-zinc-300 dark:border-zinc-600 shadow-sm transition-all group-hover:scale-110"
                                style={{
                                  backgroundColor: field.value || "#f97316",
                                }}
                              />
                              <input
                                type="color"
                                value={field.value || "#f97316"}
                                onChange={(e) => field.onChange(e.target.value)}
                                disabled={isLoading}
                                className="sr-only"
                              />
                            </label>
                          </div>
                          {/* Hex input row */}
                          <div className="flex items-center gap-2.5">
                            <div
                              className="w-8 h-8 rounded-lg border border-zinc-200 dark:border-zinc-700 shrink-0"
                              style={{
                                backgroundColor: field.value || "#f97316",
                              }}
                            />
                            <Input
                              placeholder="#f97316"
                              {...field}
                              onChange={(e) => field.onChange(e.target.value)}
                              disabled={isLoading}
                              maxLength={7}
                              className="font-mono text-sm h-8 w-28"
                            />
                            <p className="text-[11px] text-[#9B9B9B]">
                              Or type a hex value
                            </p>
                          </div>
                        </div>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* Theme Template */}
                <FormField
                  control={form.control}
                  name="theme_name"
                  render={({ field }) => {
                    const accentHex = form.watch("theme_color") || "#f97316";
                    const THEMES = [
                      { value: "classic",  label: "Classic",  desc: "Warm editorial",    font: "System Sans", bg: "#FAF8F3", card: "#FFFFFF", border: "#EAE6DD", text: "#1A1A1A", muted: "#9B9B9B", priceBg: "#FFFFFF", priceText: accentHex, radius: "6px" },
                      { value: "minimal",  label: "Minimal",  desc: "Swiss content-first", font: "Helvetica", bg: "#FFFFFF", card: "#FFFFFF", border: "#E5E5E5", text: "#0A0A0A", muted: "#A3A3A3", priceBg: "#0A0A0A", priceText: "#FFFFFF", radius: "1px" },
                      { value: "midnight", label: "Midnight", desc: "Deep space glow",   font: "Monospace", bg: "#09090F", card: "#16161D", border: "#1E1E2E", text: "#E8E8F0", muted: "#555570", priceBg: "rgba(0,0,0,0.7)", priceText: "#FFFFFF", radius: "5px" },
                      { value: "cafe",     label: "Cafe",     desc: "Espresso warmth",   font: "Georgia Serif", bg: "#F3EAE0", card: "#FFFBF5", border: "#DDD0BE", text: "#2E1E10", muted: "#A09080", priceBg: "#2E1E10", priceText: "#FFFBF5", radius: "4px" },
                      { value: "neon",     label: "Neon",     desc: "Electric nightlife", font: "System Sans", bg: "#050505", card: "#0D0D0D", border: accentHex, text: "#F5F5F5", muted: "#555555", priceBg: accentHex, priceText: "#FFFFFF", radius: "6px", glow: true },
                      { value: "candy",    label: "Candy",    desc: "Pastel dreamscape",  font: "Rounded", bg: "#FFF5F8", card: "#FFFFFF", border: "#FADCE6", text: "#3D1233", muted: "#C09AB0", priceBg: "#FFFFFF", priceText: accentHex, radius: "8px" },
                      { value: "ocean",    label: "Ocean",    desc: "Coastal breeze",    font: "Avenir", bg: "#EFF6FA", card: "#FFFFFF", border: "#C5DCE8", text: "#0B2A40", muted: "#7DA0B5", priceBg: "#0B2A40", priceText: "#FFFFFF", radius: "6px" },
                      { value: "luxury",   label: "Luxury",   desc: "Black & gold",     font: "Didot Serif", bg: "#080808", card: "#111111", border: "#2A2520", text: "#F0EBE0", muted: "#605840", priceBg: "#C9A84C", priceText: "#080808", radius: "2px", goldAccent: true },
                    ];
                    return (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <Palette className="h-3.5 w-3.5 text-orange-500" />
                          Theme Template
                        </FormLabel>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {THEMES.map((t) => {
                            const active = field.value === t.value;
                            const glowShadow = t.glow ? `0 0 12px ${accentHex}30` : undefined;
                            return (
                              <button
                                key={t.value}
                                type="button"
                                onClick={() => field.onChange(t.value)}
                                className={`relative flex flex-col rounded-xl border-2 transition-all overflow-hidden ${
                                  active
                                    ? "border-orange-500 ring-2 ring-orange-500/20 scale-[1.02]"
                                    : "border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700 hover:scale-[1.01]"
                                }`}
                              >
                                {/* Mini app preview */}
                                <div
                                  className="w-full px-2.5 pt-2.5 pb-2"
                                  style={{ backgroundColor: t.bg }}
                                >
                                  {/* Mini header bar */}
                                  <div className="flex items-center gap-1.5 mb-2">
                                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: t.border, border: `1px solid ${t.border}` }} />
                                    <div className="flex-1 space-y-0.5">
                                      <div className="h-[3px] rounded-full w-3/4" style={{ backgroundColor: t.text, opacity: 0.8 }} />
                                      <div className="h-[2px] rounded-full w-1/2" style={{ backgroundColor: t.muted, opacity: 0.6 }} />
                                    </div>
                                  </div>

                                  {/* Mini cards row */}
                                  <div className="flex gap-1.5">
                                    {[1, 2].map((i) => (
                                      <div
                                        key={i}
                                        className="flex-1 overflow-hidden"
                                        style={{
                                          backgroundColor: t.card,
                                          border: `1px solid ${t.border}`,
                                          borderRadius: t.radius,
                                          boxShadow: glowShadow,
                                        }}
                                      >
                                        <div
                                          className="w-full h-5"
                                          style={{
                                            background: `linear-gradient(135deg, ${t.border}, ${t.bg === t.card ? t.border : t.card})`,
                                          }}
                                        />
                                        <div className="px-1 py-1 space-y-0.5">
                                          <div className="flex items-center justify-between">
                                            <div className="h-[2px] rounded-full w-3/5" style={{ backgroundColor: t.text, opacity: 0.7 }} />
                                            <div
                                              className="h-2 w-3 shrink-0"
                                              style={{
                                                backgroundColor: t.priceBg,
                                                borderRadius: t.radius,
                                              }}
                                            />
                                          </div>
                                          <div className="h-[2px] rounded-full w-4/5" style={{ backgroundColor: t.muted, opacity: 0.4 }} />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Label area */}
                                <div className="px-2.5 py-2 text-center bg-white dark:bg-zinc-900">
                                  <span className={`text-[11px] font-semibold leading-none ${active ? "text-orange-600 dark:text-orange-400" : "text-[#2C2C2C] dark:text-[#FAF8F3]"}`}>
                                    {t.label}
                                  </span>
                                  <span className="block text-[9px] text-[#9B9B9B] mt-0.5 leading-none">
                                    {t.desc} · {t.font}
                                  </span>
                                </div>

                                {active && (
                                  <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center">
                                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* Layout Mode */}
                <FormField
                  control={form.control}
                  name="layout_mode"
                  render={({ field }) => {
                    const LAYOUTS = [
                      {
                        value: "grid",
                        label: "Grid",
                        desc: "3-column",
                        Icon: LayoutGrid,
                      },
                      {
                        value: "list",
                        label: "List",
                        desc: "1-column",
                        Icon: List,
                      },
                      {
                        value: "showcase",
                        label: "Showcase",
                        desc: "2-column",
                        Icon: Columns2,
                      },
                    ];
                    return (
                      <FormItem>
                        <FormLabel className="text-xs font-medium flex items-center gap-1.5">
                          <LayoutGrid className="h-3.5 w-3.5 text-orange-500" />
                          Catalog Layout
                        </FormLabel>
                        <div className="grid grid-cols-3 gap-2.5">
                          {LAYOUTS.map(({ value, label, desc, Icon }) => {
                            const active = field.value === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => field.onChange(value)}
                                className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 transition-all text-center ${
                                  active
                                    ? "border-orange-500 bg-orange-50 dark:bg-orange-950/30"
                                    : "border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700 bg-white dark:bg-zinc-800/50"
                                }`}
                              >
                                <Icon
                                  className={`h-5 w-5 ${active ? "text-orange-500" : "text-zinc-400 dark:text-zinc-500"}`}
                                />
                                <span
                                  className={`text-xs font-semibold ${active ? "text-orange-600 dark:text-orange-400" : "text-[#2C2C2C] dark:text-[#FAF8F3]"}`}
                                >
                                  {label}
                                </span>
                                <span className="text-[11px] text-[#9B9B9B]">
                                  {desc}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />
              </div>
            </SectionCard>

            {/* ── Submit ── */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-4 px-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900">
              <p className="text-xs text-[#9B9B9B] dark:text-[#666] text-center sm:text-left">
                {shop
                  ? "Changes take effect after you save"
                  : "Fill in the required fields (*) to create your shop"}
              </p>
              <Button
                type="submit"
                disabled={isLoading}
                isLoading={isLoading}
                size="default"
                className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg transition-all rounded-xl px-6"
              >
                {!isLoading &&
                  (shop ? (
                    <>
                      <CheckCircle2 className="mr-2 h-4 w-4" />
                      Update Shop
                    </>
                  ) : (
                    <>
                      <Store className="mr-2 h-4 w-4" />
                      Create Shop
                    </>
                  ))}
                {isLoading && "Saving..."}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </>
  );
}
