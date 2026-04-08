import { useCallback, useState } from "react";
import { toast } from "sonner";
import { validateShopImageFile } from "@/lib/shop/media";

const IMAGE_INPUT_ID = "shop-image-input";
const BANNER_INPUT_ID = "shop-banner-input";

/**
 * Logo + banner preview, upload, and remove (deduplicates repeated handlers).
 * @param {(opts: { title: string; description?: string; confirmLabel?: string; cancelLabel?: string; destructive?: boolean }) => Promise<boolean>} confirm - from useConfirm()
 */
export function useShopMedia(shop, setShop, supabase, confirm) {
  const [imagePreview, setImagePreview] = useState(null);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);
  const [hasNewImage, setHasNewImage] = useState(false);
  const [hasNewBanner, setHasNewBanner] = useState(false);

  const syncFromShop = useCallback((row) => {
    if (!row) {
      setImagePreview(null);
      setBannerPreview(null);
      setHasNewImage(false);
      setHasNewBanner(false);
      return;
    }
    setImagePreview(row.image_url || null);
    setBannerPreview(row.banner_url || null);
    setHasNewImage(false);
    setHasNewBanner(false);
  }, []);

  const previewFile = useCallback((file, setPreview, setHasNew) => {
    const msg = validateShopImageFile(file);
    if (msg) {
      toast.error(msg);
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      setHasNew(true);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleImageChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      previewFile(file, setImagePreview, setHasNewImage);
    },
    [previewFile],
  );

  const handleBannerChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      previewFile(file, setBannerPreview, setHasNewBanner);
    },
    [previewFile],
  );

  const uploadViaApi = useCallback(
    async (inputId, endpoint, urlField, successLabel) => {
      const fileInput = document.getElementById(inputId);
      const file = fileInput?.files?.[0];

      if (!file || !shop) {
        toast.error("Please select an image");
        return;
      }

      const msg = validateShopImageFile(file);
      if (msg) {
        toast.error(msg);
        return;
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("shopId", shop.id);

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Upload failed");
      }

      const url = data.imageUrl;
      if (urlField === "image_url") {
        setImagePreview(url);
        setShop((s) => (s ? { ...s, image_url: url } : s));
        setHasNewImage(false);
      } else {
        setBannerPreview(url);
        setShop((s) => (s ? { ...s, banner_url: url } : s));
        setHasNewBanner(false);
      }

      if (fileInput) fileInput.value = "";
      toast.success(successLabel);
    },
    [shop, setShop],
  );

  const handleImageUpload = useCallback(async () => {
    setIsUploadingImage(true);
    try {
      await uploadViaApi(
        IMAGE_INPUT_ID,
        "/api/shop/upload-image",
        "image_url",
        "Shop image uploaded successfully!",
      );
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error(error.message || "Failed to upload image");
    } finally {
      setIsUploadingImage(false);
    }
  }, [uploadViaApi]);

  const handleBannerUpload = useCallback(async () => {
    setIsUploadingBanner(true);
    try {
      await uploadViaApi(
        BANNER_INPUT_ID,
        "/api/shop/upload-banner",
        "banner_url",
        "Shop banner uploaded successfully!",
      );
    } catch (error) {
      console.error("Error uploading banner:", error);
      toast.error(error.message || "Failed to upload banner");
    } finally {
      setIsUploadingBanner(false);
    }
  }, [uploadViaApi]);

  const handleRemoveImage = useCallback(async () => {
    if (!shop?.image_url) return;
    const ok = await confirm({
      title: "Remove shop logo?",
      description: "This will remove the logo from your public catalog and shop cards.",
      confirmLabel: "Remove",
      cancelLabel: "Keep",
      destructive: true,
    });
    if (!ok) return;

    try {
      const { error } = await supabase
        .from("shops")
        .update({ image_url: null })
        .eq("id", shop.id);

      if (error) throw error;

      setImagePreview(null);
      setShop((s) => (s ? { ...s, image_url: null } : s));
      setHasNewImage(false);
      toast.success("Shop logo removed successfully!");

      const fileInput = document.getElementById(IMAGE_INPUT_ID);
      if (fileInput) fileInput.value = "";
    } catch (error) {
      console.error("Error removing logo:", error);
      toast.error("Failed to remove logo");
    }
  }, [shop, setShop, supabase, confirm]);

  const handleRemoveBanner = useCallback(async () => {
    if (!shop?.banner_url) return;
    const ok = await confirm({
      title: "Remove shop banner?",
      description: "This will remove the banner from the top of your public catalog.",
      confirmLabel: "Remove",
      cancelLabel: "Keep",
      destructive: true,
    });
    if (!ok) return;

    try {
      const { error } = await supabase
        .from("shops")
        .update({ banner_url: null })
        .eq("id", shop.id);

      if (error) throw error;

      setBannerPreview(null);
      setShop((s) => (s ? { ...s, banner_url: null } : s));
      setHasNewBanner(false);
      toast.success("Shop banner removed successfully!");

      const fileInput = document.getElementById(BANNER_INPUT_ID);
      if (fileInput) fileInput.value = "";
    } catch (error) {
      console.error("Error removing banner:", error);
      toast.error("Failed to remove banner");
    }
  }, [shop, setShop, supabase, confirm]);

  return {
    imagePreview,
    bannerPreview,
    hasNewImage,
    hasNewBanner,
    isUploadingImage,
    isUploadingBanner,
    handleImageChange,
    handleBannerChange,
    handleImageUpload,
    handleBannerUpload,
    handleRemoveImage,
    handleRemoveBanner,
    syncFromShop,
    imageInputId: IMAGE_INPUT_ID,
    bannerInputId: BANNER_INPUT_ID,
  };
}
