"use client";

import { AddressAutocompleteInput } from "@/components/address/address-autocomplete-input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { shopFormSchema } from "@/lib/shop/schema";
import { generateSlug } from "@/lib/slug";
import { createClient } from "@/lib/supabase/client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  DollarSign,
  FileText,
  Globe,
  Image as ImageIcon,
  Instagram,
  Loader2,
  MapPin,
  Phone,
  QrCode,
  Store,
  Upload,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ShopPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingShop, setIsLoadingShop] = useState(true);
  const [shop, setShop] = useState(null);
  const supabase = createClient();
  const { confirm, confirmDialog } = useConfirm();

  const form = useForm({
    resolver: zodResolver(shopFormSchema),
    defaultValues: {
      name: "",
      slug: "",
      address: "",
      phone: "",
      instagram_handle: "",
      description: "",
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

  const loadShop = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("shops")
        .select("*")
        .eq("owner_id", user.id)
        .single();

      if (error && error.code !== "PGRST116") {
        console.error("Error loading shop:", error);
      }

      if (data) {
        setShop(data);
        syncFromShop(data);
        reset({
          name: data.name,
          slug: data.slug,
          address: data.address || "",
          phone: data.phone || "",
          instagram_handle: data.instagram_handle || "",
          description: data.description || "",
          upi_id: data.upi_id || "",
          currency: data.currency || "USD",
        });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoadingShop(false);
    }
  }, [reset, router, supabase, syncFromShop]);

  useEffect(() => {
    loadShop();
  }, [loadShop]);

  const handleNameChange = (e) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (!shop) {
      form.setValue("slug", generateSlug(name));
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        toast.error("You must be logged in");
        return;
      }

      const ig = normalizeInstagramHandle(data.instagram_handle);

      if (shop) {
        const { error } = await supabase
          .from("shops")
          .update({
            name: data.name,
            slug: data.slug,
            address: data.address || null,
            phone: data.phone || null,
            instagram_handle: ig || null,
            description: data.description || null,
            upi_id: data.upi_id?.trim() || null,
            currency: data.currency || "USD",
          })
          .eq("id", shop.id);

        if (error) {
          if (error.code === "23505") {
            toast.error("This slug is already taken. Please choose another.");
            return;
          }
          toast.error(error.message);
          return;
        }

        toast.success("Shop updated successfully!");
        router.refresh();
      } else {
        const { error } = await supabase.from("shops").insert({
          owner_id: user.id,
          name: data.name,
          slug: data.slug,
          address: data.address || null,
          phone: data.phone || null,
          instagram_handle: ig || null,
          description: data.description || null,
          upi_id: data.upi_id?.trim() || null,
          currency: data.currency || "USD",
        });

        if (error) {
          if (error.code === "23505") {
            toast.error("This slug is already taken. Please choose another.");
            return;
          }
          toast.error(error.message);
          return;
        }

        toast.success("Shop created successfully!");
        router.refresh();
        loadShop();
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.error("Error:", error);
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
      <div className="space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
                <Store className="h-5 w-5 text-orange-600 dark:text-orange-500" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                Shop Settings
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] ml-11">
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
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 border border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors"
            >
              <Globe className="h-4 w-4" />
              View public catalog
            </a>
          )}
        </div>

        {/* Main Form Card */}
        <Card className="p-4 sm:p-6 lg:p-8 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Visual Branding Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-orange-200/50 dark:border-orange-900/30">
                  <ImageIcon className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                  <h2 className="text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                    Visual Branding
                  </h2>
                </div>

                {/* Shop Logo Upload */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]">
                      Shop Logo / Icon
                    </Label>
                    <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                      (Optional)
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {imagePreview ? (
                      <div className="relative group shrink-0">
                        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-xl overflow-hidden border-2 border-orange-200 dark:border-orange-900/50 shadow-sm">
                          <img
                            src={imagePreview}
                            alt="Shop logo preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute -top-2 -right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove logo"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-32 h-32 sm:w-40 sm:h-40 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl flex items-center justify-center bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 shrink-0">
                        <div className="text-center">
                          <ImageIcon className="h-8 w-8 text-orange-400 dark:text-orange-500 mx-auto mb-1" />
                          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                            No logo
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Label
                          htmlFor={imageInputId}
                          className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400 dark:hover:border-orange-600 transition-all text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]"
                        >
                          <Upload className="h-4 w-4" />
                          {imagePreview ? "Change Logo" : "Upload Logo"}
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
                            onClick={handleImageUpload}
                            disabled={isUploadingImage}
                            isLoading={isUploadingImage}
                            className="bg-orange-500 hover:bg-orange-600 text-white"
                          >
                            {!isUploadingImage && (
                              <>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Save Logo
                              </>
                            )}
                            {isUploadingImage && "Uploading..."}
                          </Button>
                        )}
                      </div>
                      <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-[#6B6B6B] dark:text-[#A3A3A3] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                          Recommended: Square image (1:1 ratio), max 5MB. JPG,
                          PNG, or WebP. This appears on your public catalog and
                          shop cards.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Shop Banner Upload */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]">
                      Shop Banner
                    </Label>
                    <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                      (Optional)
                    </span>
                  </div>
                  <div className="space-y-3">
                    {bannerPreview ? (
                      <div className="relative group w-full rounded-xl overflow-hidden border-2 border-orange-200 dark:border-orange-900/50 shadow-sm">
                        <img
                          src={bannerPreview}
                          alt="Shop banner preview"
                          className="w-full h-48 sm:h-64 object-cover"
                        />
                        <button
                          type="button"
                          onClick={handleRemoveBanner}
                          className="absolute top-3 right-3 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove banner"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-full h-48 sm:h-64 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl flex items-center justify-center bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10">
                        <div className="text-center">
                          <ImageIcon className="h-12 w-12 text-orange-400 dark:text-orange-500 mx-auto mb-2" />
                          <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
                            No banner image
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Label
                        htmlFor={bannerInputId}
                        className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400 dark:hover:border-orange-600 transition-all text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]"
                      >
                        <Upload className="h-4 w-4" />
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
                          onClick={handleBannerUpload}
                          disabled={isUploadingBanner}
                          isLoading={isUploadingBanner}
                          className="bg-orange-500 hover:bg-orange-600 text-white"
                        >
                          {!isUploadingBanner && (
                            <>
                              <CheckCircle2 className="mr-2 h-4 w-4" />
                              Save Banner
                            </>
                          )}
                          {isUploadingBanner && "Uploading..."}
                        </Button>
                      )}
                    </div>
                    <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                      <AlertCircle className="h-4 w-4 text-[#6B6B6B] dark:text-[#A3A3A3] shrink-0 mt-0.5" />
                      <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                        Recommended: Wide image (16:9 or 21:9 ratio), max 5MB.
                        JPG, PNG, or WebP. This appears at the top of your
                        public catalog page.
                      </p>
                    </div>
                  </div>
                </div>

                {/* UPI QR Upload */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]">
                      UPI QR Code
                    </Label>
                    <span className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                      (Optional)
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    {upiQrPreview ? (
                      <div className="relative group shrink-0">
                        <div className="relative w-40 h-40 rounded-xl overflow-hidden border-2 border-orange-200 dark:border-orange-900/50 shadow-sm bg-white">
                          <img
                            src={upiQrPreview}
                            alt="UPI QR code preview"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={handleRemoveUpiQr}
                          className="absolute -top-2 -right-2 p-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Remove UPI QR"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="w-40 h-40 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl flex items-center justify-center bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 shrink-0">
                        <div className="text-center">
                          <QrCode className="h-8 w-8 text-orange-400 dark:text-orange-500 mx-auto mb-1" />
                          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                            No UPI QR
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex-1 space-y-3 min-w-0">
                      <div className="flex flex-col sm:flex-row gap-2">
                        <Label
                          htmlFor={upiQrInputId}
                          className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400 dark:hover:border-orange-600 transition-all text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]"
                        >
                          <Upload className="h-4 w-4" />
                          {upiQrPreview ? "Change UPI QR" : "Upload UPI QR"}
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
                            onClick={handleUpiQrUpload}
                            disabled={isUploadingUpiQr}
                            isLoading={isUploadingUpiQr}
                            className="bg-orange-500 hover:bg-orange-600 text-white"
                          >
                            {!isUploadingUpiQr && (
                              <>
                                <CheckCircle2 className="mr-2 h-4 w-4" />
                                Save UPI QR
                              </>
                            )}
                            {isUploadingUpiQr && "Uploading..."}
                          </Button>
                        )}
                      </div>
                      <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-[#6B6B6B] dark:text-[#A3A3A3] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                          Upload a clear square UPI QR image (max 5MB).
                          Customers can scan this on your public catalog to pay
                          you quickly.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Basic Information Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-orange-200/50 dark:border-orange-900/30">
                  <FileText className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                  <h2 className="text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                    Basic Information
                  </h2>
                </div>

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Store className="h-4 w-4 text-orange-600 dark:text-orange-500" />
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
                        className="text-[#2C2C2C] dark:text-[#FAF8F3]"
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
                      <FormLabel className="flex items-center gap-2">
                        <Globe className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                        URL Slug *
                      </FormLabel>
                      <Input
                        placeholder="the-burger-shack"
                        {...field}
                        disabled={isLoading || !!shop}
                        className="text-[#2C2C2C] dark:text-[#FAF8F3] font-mono text-sm"
                      />
                      <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-[#6B6B6B] dark:text-[#A3A3A3] shrink-0 mt-0.5" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mb-2">
                            Your public catalog will be available at:
                            {shop && " (Cannot be changed after creation)"}
                          </p>
                          <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 px-2 py-1 rounded border border-orange-200/50 dark:border-orange-900/30">
                            <code className="text-xs text-orange-600 dark:text-orange-500 font-mono break-all flex-1 min-w-0">
                              {appUrl}/menu/{field.value || "your-slug"}
                            </code>
                            {field.value && (
                              <CopyButton
                                text={`${appUrl}/menu/${field.value}`}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                          Address
                        </FormLabel>
                        <AddressAutocompleteInput
                          field={field}
                          disabled={isLoading}
                          placeholder="Start typing to search for an address"
                          className="text-[#2C2C2C] dark:text-[#FAF8F3]"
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
                        <FormLabel className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                          Phone
                        </FormLabel>
                        <Input
                          placeholder="+1 (555) 123-4567"
                          {...field}
                          disabled={isLoading}
                          className="text-[#2C2C2C] dark:text-[#FAF8F3]"
                        />
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="instagram_handle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Instagram className="h-4 w-4 text-orange-600 dark:text-orange-500" />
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
                          className="min-w-0 flex-1 rounded-l-none text-[#2C2C2C] dark:text-[#FAF8F3]"
                          autoComplete="off"
                        />
                      </div>
                      <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                        Optional. Shown on your public catalog and shop listing.
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <Textarea
                        placeholder="Tell customers about your shop, your specialties, and what makes you unique..."
                        {...field}
                        disabled={isLoading}
                        rows={4}
                        className="text-[#2C2C2C] dark:text-[#FAF8F3] resize-none"
                      />
                      <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                        A brief description helps customers understand what your
                        shop offers
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="upi_id"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <QrCode className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                        UPI ID
                      </FormLabel>
                      <Input
                        placeholder="yourname@bank"
                        {...field}
                        disabled={isLoading}
                        autoComplete="off"
                        className="text-[#2C2C2C] dark:text-[#FAF8F3]"
                      />
                      <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                        Optional. Shown in the payment section on your public
                        catalog.
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Business Settings Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-orange-200/50 dark:border-orange-900/30">
                  <DollarSign className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                  <h2 className="text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                    Business Settings
                  </h2>
                </div>

                <FormField
                  control={form.control}
                  name="currency"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Currency *</FormLabel>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isLoading}
                      >
                        <SelectTrigger className="w-full sm:w-[300px] text-[#2C2C2C] dark:text-[#FAF8F3]">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          {SHOP_CURRENCIES.map((currency) => (
                            <SelectItem
                              key={currency.code}
                              value={currency.code}
                            >
                              <span className="flex items-center gap-2">
                                <span className="font-medium">
                                  {currency.symbol}
                                </span>
                                <span>{currency.code}</span>
                                <span className="text-[#6B6B6B] dark:text-[#A3A3A3] text-xs">
                                  ({currency.name})
                                </span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <div className="flex items-start gap-2 p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-[#6B6B6B] dark:text-[#A3A3A3] shrink-0 mt-0.5" />
                        <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                          All item prices will be displayed in this currency on
                          your public catalog
                        </p>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-orange-200/50 dark:border-orange-900/30">
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] text-center sm:text-left">
                  {shop
                    ? 'Changes are saved automatically when you click "Update Shop"'
                    : "Fill in the required fields to create your shop"}
                </p>
                <Button
                  type="submit"
                  disabled={isLoading}
                  isLoading={isLoading}
                  size="lg"
                  className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all"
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
            </form>
          </Form>
        </Card>
      </div>
    </>
  );
}
