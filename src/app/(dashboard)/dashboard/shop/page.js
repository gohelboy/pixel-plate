"use client";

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
  Store,
  Upload,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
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
import { normalizeInstagramHandle } from "@/lib/instagram";
import { generateSlug } from "@/lib/slug";
import { createClient } from "@/lib/supabase/client";

const shopSchema = z.object({
  name: z.string().min(1, "Shop name is required"),
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Invalid slug format"),
  address: z.string().optional(),
  phone: z.string().optional(),
  instagram_handle: z
    .string()
    .optional()
    .refine(
      (val) => {
        const n = normalizeInstagramHandle(val ?? "");
        return n === "" || /^[a-zA-Z0-9._]{1,30}$/.test(n);
      },
      {
        message:
          "Use a valid Instagram username (letters, numbers, . and _, max 30)",
      },
    ),
  description: z.string().optional(),
  currency: z.string().min(1, "Currency is required"),
});

// Common currencies with their symbols
const CURRENCIES = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "AUD", symbol: "A$", name: "Australian Dollar" },
  { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
  { code: "CHF", symbol: "CHF", name: "Swiss Franc" },
  { code: "CNY", symbol: "¥", name: "Chinese Yuan" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "SGD", symbol: "S$", name: "Singapore Dollar" },
  { code: "HKD", symbol: "HK$", name: "Hong Kong Dollar" },
  { code: "NZD", symbol: "NZ$", name: "New Zealand Dollar" },
  { code: "MXN", symbol: "MX$", name: "Mexican Peso" },
  { code: "BRL", symbol: "R$", name: "Brazilian Real" },
  { code: "ZAR", symbol: "R", name: "South African Rand" },
  { code: "KRW", symbol: "₩", name: "South Korean Won" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal" },
  { code: "THB", symbol: "฿", name: "Thai Baht" },
  { code: "MYR", symbol: "RM", name: "Malaysian Ringgit" },
];

export default function ShopPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingShop, setIsLoadingShop] = useState(true);
  const [shop, setShop] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);
  const [hasNewImage, setHasNewImage] = useState(false);
  const [hasNewBanner, setHasNewBanner] = useState(false);
  const fileInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const supabase = createClient();

  const form = useForm({
    resolver: zodResolver(shopSchema),
    defaultValues: {
      name: "",
      slug: "",
      address: "",
      phone: "",
      instagram_handle: "",
      description: "",
      currency: "USD",
    },
  });

  useEffect(() => {
    loadShop();
  }, []);

  const loadShop = async () => {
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
        setImagePreview(data.image_url || null);
        setBannerPreview(data.banner_url || null);
        form.reset({
          name: data.name,
          slug: data.slug,
          address: data.address || "",
          phone: data.phone || "",
          instagram_handle: data.instagram_handle || "",
          description: data.description || "",
          currency: data.currency || "USD",
        });
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoadingShop(false);
    }
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    form.setValue("name", name);
    if (!shop) {
      form.setValue("slug", generateSlug(name));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
      setHasNewImage(true);
    };
    reader.readAsDataURL(file);
  };

  const handleImageUpload = async () => {
    const fileInput = document.getElementById("shop-image-input");
    const file = fileInput?.files?.[0];

    if (!file || !shop) {
      toast.error("Please select an image");
      return;
    }

    setIsUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("shopId", shop.id);

      const response = await fetch("/api/shop/upload-image", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to upload image");
      }

      setImagePreview(data.imageUrl);
      setShop({ ...shop, image_url: data.imageUrl });
      setHasNewImage(false);
      toast.success("Shop image uploaded successfully!");

      // Reset file input
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error(error.message || "Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleBannerChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setBannerPreview(reader.result);
      setHasNewBanner(true);
    };
    reader.readAsDataURL(file);
  };

  const handleBannerUpload = async () => {
    const fileInput = document.getElementById("shop-banner-input");
    const file = fileInput?.files?.[0];

    if (!file || !shop) {
      toast.error("Please select an image");
      return;
    }

    setIsUploadingBanner(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("shopId", shop.id);

      const response = await fetch("/api/shop/upload-banner", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to upload banner");
      }

      setBannerPreview(data.imageUrl);
      setShop({ ...shop, banner_url: data.imageUrl });
      setHasNewBanner(false);
      toast.success("Shop banner uploaded successfully!");

      // Reset file input
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error uploading banner:", error);
      toast.error(error.message || "Failed to upload banner");
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const handleRemoveImage = async () => {
    if (!shop || !shop.image_url) return;

    if (!confirm("Are you sure you want to remove the shop logo?")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("shops")
        .update({ image_url: null })
        .eq("id", shop.id);

      if (error) throw error;

      setImagePreview(null);
      setShop({ ...shop, image_url: null });
      setHasNewImage(false);
      toast.success("Shop logo removed successfully!");

      // Reset file input
      const fileInput = document.getElementById("shop-image-input");
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error removing logo:", error);
      toast.error("Failed to remove logo");
    }
  };

  const handleRemoveBanner = async () => {
    if (!shop || !shop.banner_url) return;

    if (!confirm("Are you sure you want to remove the shop banner?")) {
      return;
    }

    try {
      const { error } = await supabase
        .from("shops")
        .update({ banner_url: null })
        .eq("id", shop.id);

      if (error) throw error;

      setBannerPreview(null);
      setShop({ ...shop, banner_url: null });
      setHasNewBanner(false);
      toast.success("Shop banner removed successfully!");

      // Reset file input
      const fileInput = document.getElementById("shop-banner-input");
      if (fileInput) {
        fileInput.value = "";
      }
    } catch (error) {
      console.error("Error removing banner:", error);
      toast.error("Failed to remove banner");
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
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">
            Loading shop settings...
          </p>
        </div>
      </div>
    );
  }

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const menuUrl = shop ? `${appUrl}/menu/${shop.slug}` : "";

  return (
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

      {/* Preview Section - Show how shop looks */}
      {shop && (
        <Card className="p-4 sm:p-6 bg-linear-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 border border-orange-200/50 dark:border-orange-900/30">
          <div className="flex items-start gap-3 mb-4">
            <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">
                Shop Preview
              </h3>
              <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                This is how customers will see your shop
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-4 border border-orange-200/50 dark:border-orange-900/30">
            <div className="flex items-center gap-3">
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt={shop.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-zinc-900 shadow-sm"
                />
              )}
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] truncate">
                  {shop.name || "Your Shop Name"}
                </h4>
                {shop.description && (
                  <p className="text-xs text-[#4A4A4A] dark:text-[#D4D4D4] line-clamp-1 mt-0.5">
                    {shop.description}
                  </p>
                )}
              </div>
            </div>
            {menuUrl && (
              <div className="mt-3 pt-3 border-t border-orange-200/50 dark:border-orange-900/30">
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mb-1">
                  Public catalog URL:
                </p>
                <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded border border-orange-200/50 dark:border-orange-900/30">
                  <code className="text-xs text-orange-600 dark:text-orange-500 break-all flex-1 min-w-0 font-mono">
                    {menuUrl}
                  </code>
                  <CopyButton text={menuUrl} />
                </div>
              </div>
            )}
          </div>
        </Card>
      )}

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
                  {imagePreview
                    ? <div className="relative group shrink-0">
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
                    : <div className="w-32 h-32 sm:w-40 sm:h-40 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 shrink-0">
                        <div className="text-center">
                          <ImageIcon className="h-8 w-8 text-orange-400 dark:text-orange-500 mx-auto mb-1" />
                          <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
                            No logo
                          </p>
                        </div>
                      </div>}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Label
                        htmlFor="shop-image-input"
                        className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400 dark:hover:border-orange-600 transition-all text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]"
                      >
                        <Upload className="h-4 w-4" />
                        {imagePreview ? "Change Logo" : "Upload Logo"}
                      </Label>
                      <input
                        id="shop-image-input"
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
                        PNG, or WebP. This appears on your public catalog and shop
                        cards.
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
                  {bannerPreview
                    ? <div className="relative group w-full rounded-xl overflow-hidden border-2 border-orange-200 dark:border-orange-900/50 shadow-sm">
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
                    : <div className="w-full h-48 sm:h-64 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10">
                        <div className="text-center">
                          <ImageIcon className="h-12 w-12 text-orange-400 dark:text-orange-500 mx-auto mb-2" />
                          <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
                            No banner image
                          </p>
                        </div>
                      </div>}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Label
                      htmlFor="shop-banner-input"
                      className="cursor-pointer flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 hover:border-orange-400 dark:hover:border-orange-600 transition-all text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3]"
                    >
                      <Upload className="h-4 w-4" />
                      {bannerPreview ? "Change Banner" : "Upload Banner"}
                    </Label>
                    <input
                      id="shop-banner-input"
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
                      JPG, PNG, or WebP. This appears at the top of your public
                      catalog page.
                    </p>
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
                        {CURRENCIES.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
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
                  (shop
                    ? <>
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Update Shop
                      </>
                    : <>
                        <Store className="mr-2 h-4 w-4" />
                        Create Shop
                      </>)}
                {isLoading && "Saving..."}
              </Button>
            </div>
          </form>
        </Form>
      </Card>
    </div>
  );
}
