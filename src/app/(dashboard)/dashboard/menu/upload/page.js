"use client";

import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  Upload,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { startProSubscriptionCheckout } from "@/lib/billing/start-pro-checkout";
import { createClient } from "@/lib/supabase/client";

export default function MenuUploadPage() {
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [shop, setShop] = useState(null);
  const [loadingShop, setLoadingShop] = useState(true);
  const [hasProAccess, setHasProAccess] = useState(false);
  const [loadingBilling, setLoadingBilling] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const fileInputRef = useRef(null);
  const supabase = createClient();

  // Load user's shop
  useEffect(() => {
    async function loadShop() {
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
          .select("id, name")
          .eq("owner_id", user.id)
          .single();

        if (error && error.code !== "PGRST116") {
          console.error("Error loading shop:", error);
          toast.error("Failed to load shop.");
          return;
        }

        if (!data) {
          toast.error("Please create a shop first");
          router.push("/dashboard/shop");
          return;
        }

        setShop(data);
      } catch (error) {
        console.error("Error:", error);
        toast.error("An error occurred");
      } finally {
        setLoadingShop(false);
      }
    }
    loadShop();
  }, [router, supabase]);

  useEffect(() => {
    async function loadBilling() {
      try {
        const res = await fetch("/api/billing/status", { cache: "no-store" });
        const data = await res.json();
        if (res.ok) {
          setHasProAccess(Boolean(data.hasAccess));
        }
      } catch {
        setHasProAccess(false);
      } finally {
        setLoadingBilling(false);
      }
    }
    loadBilling();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    if (!selectedFile.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error("File size must be less than 10MB");
      return;
    }

    setFile(selectedFile);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleUpload = async () => {
    if (!hasProAccess) {
      toast.error("Pro subscription required to analyze catalogs.");
      return;
    }
    if (!file || !shop) {
      toast.error("Please select a file and ensure you have a shop");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("shopId", shop.id);

      const response = await fetch("/api/menu/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        // Handle quota errors with helpful message
        if (response.status === 429 || data.error?.includes("quota")) {
          toast.error(
            "Google AI API quota exceeded. Please wait a few minutes and try again.",
            { duration: 8000 },
          );
        } else {
          toast.error(data.error || "Failed to upload catalog");
        }
        return;
      }

      toast.success(`Success! ${data.menu.itemsCount} items extracted.`);
      router.push("/dashboard/menu");
      router.refresh();
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(
        error.message || "Failed to upload catalog. Please try again.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      const fakeEvent = {
        target: { files: [droppedFile] },
      };
      handleFileChange(fakeEvent);
    }
  };

  const handleUpgrade = async () => {
    setCheckingOut(true);
    try {
      await startProSubscriptionCheckout({
        onPaymentSuccess: () => {
          toast.success("Payment authorized. You can upload shortly.");
          setHasProAccess(true);
        },
        onPaymentFailure: () => {
          toast.error("Payment could not be completed.");
        },
      });
    } catch (error) {
      toast.error(error.message || "Unable to start checkout");
    } finally {
      setCheckingOut(false);
    }
  };

  if (loadingShop || loadingBilling) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-zinc-500 dark:text-zinc-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!shop) {
    return null; // Router will redirect
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Upload catalog
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Let our AI analyze your catalog image and extract items
            automatically.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Section */}
        <div className="lg:col-span-2">
          {!hasProAccess && (
            <Card className="mb-6 p-6 border-orange-200 dark:border-orange-800 bg-orange-50/40 dark:bg-orange-900/10">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                Pro plan required
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
                Catalog analysis is available on Pro at INR 199/month.
              </p>
              <Button
                className="bg-orange-600 hover:bg-orange-700 text-white"
                onClick={handleUpgrade}
                isLoading={checkingOut}
              >
                Upgrade to Pro
              </Button>
            </Card>
          )}
          <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-zinc-100 dark:border-zinc-800">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white mb-4">
                Catalog image
              </h2>

              <label
                htmlFor="catalog-upload-input"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`
                  relative border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer
                  ${
                    preview
                      ? "border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900"
                      : "border-zinc-300 dark:border-zinc-700 hover:border-orange-500 dark:hover:border-orange-500 hover:bg-orange-50/50 dark:hover:bg-orange-900/10"
                  }
                `}
              >
                <input
                  id="catalog-upload-input"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {preview
                  ? <div className="space-y-6">
                      <div className="relative rounded-lg overflow-hidden shadow-md max-h-[400px] inline-block">
                        <img
                          src={preview}
                          alt="Catalog preview"
                          className="max-w-full h-auto object-contain mx-auto"
                        />
                      </div>
                      <div className="flex items-center justify-center gap-4">
                        <Button
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFile(null);
                            setPreview(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          className="border-zinc-200 dark:border-zinc-700"
                        >
                          Remove & Select Different
                        </Button>
                      </div>
                    </div>
                  : <div className="py-8 space-y-4">
                      <div className="mx-auto h-16 w-16 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mb-4">
                        <Upload className="h-8 w-8 text-orange-600 dark:text-orange-500" />
                      </div>
                      <div>
                        <p className="text-lg font-medium text-zinc-900 dark:text-white mb-1">
                          Drag & drop your catalog here
                        </p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          PNG or JPG, up to 10MB
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          className="mt-3 border-zinc-200 dark:border-zinc-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                        >
                          Browse files
                        </Button>
                      </div>
                    </div>}
              </label>
            </div>

            <div className="p-6 sm:p-8 bg-zinc-50/50 dark:bg-zinc-900/50 flex justify-end">
              <Button
                onClick={handleUpload}
                disabled={!file || isUploading || !hasProAccess}
                className="w-full sm:w-auto bg-orange-600 hover:bg-orange-700 text-white shadow-sm h-12 px-8 text-base"
              >
                {isUploading
                  ? <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing catalog...
                    </>
                  : <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Analyze & Extract Items
                    </>}
              </Button>
            </div>
          </Card>
        </div>

        {/* Instructions / Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">
              How it works
            </h3>
            <div className="space-y-6 relative">
              {/* Connecting Line */}
              <div className="absolute left-[15px] top-8 bottom-8 w-0.5 bg-zinc-100 dark:bg-zinc-800" />

              <div className="relative flex gap-4">
                <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 z-10 border border-white dark:border-zinc-900 ring-4 ring-white dark:ring-zinc-900">
                  <span className="text-sm font-bold text-zinc-600 dark:text-zinc-400">
                    1
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-zinc-900 dark:text-white">
                    Upload Photo
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Take a clear photo of your price list or catalog, or upload
                    an image.
                  </p>
                </div>
              </div>

              <div className="relative flex gap-4">
                <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0 z-10 border border-white dark:border-zinc-900 ring-4 ring-white dark:ring-zinc-900">
                  <Sparkles className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-zinc-900 dark:text-white">
                    AI Processing
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Our AI reads the text, identifies items, prices, and
                    descriptions.
                  </p>
                </div>
              </div>

              <div className="relative flex gap-4">
                <div className="h-8 w-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 z-10 border border-white dark:border-zinc-900 ring-4 ring-white dark:ring-zinc-900">
                  <CheckCircle2 className="h-4 w-4 text-zinc-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-zinc-900 dark:text-white">
                    Review Results
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    Review extracted items and publish your digital catalog.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/20 shadow-sm">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                  Best Practices
                </h4>
                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                  Ensure good lighting and avoid glare. Make sure all text is
                  readable. Cropping tightly to the catalog helps.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
