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
import {
  BILLING_PLAN_LIST_PRICE_INR,
  BILLING_PLAN_PRICE_INR,
} from "@/lib/billing/constants";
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
    <div className="min-w-0 space-y-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-balance text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
            Upload catalog
          </h1>
          <p className="mt-1 text-zinc-500 dark:text-zinc-400">
            Let our AI analyze your catalog image and extract items
            automatically.
          </p>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Upload Section */}
        <div className="min-w-0 lg:col-span-2">
          {!hasProAccess && (
            <Card className="mb-6 p-6 border-orange-200 dark:border-orange-800 bg-orange-50/40 dark:bg-orange-900/10">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">
                Pro plan required
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
                {`Catalog analysis is available on Pro — limited offer ₹${BILLING_PLAN_PRICE_INR}/mo (list ₹${BILLING_PLAN_LIST_PRICE_INR}/mo).`}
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
          <Card className="overflow-hidden border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="border-b border-zinc-100 p-4 sm:p-6 lg:p-8 dark:border-zinc-800">
              <h2
                id="catalog-upload-heading"
                className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white"
              >
                Catalog image
              </h2>

              {/* Use a section, not <label>, so buttons are not nested inside a label (invalid HTML and broken layout in some browsers). */}
              <section
                aria-labelledby="catalog-upload-heading"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={[
                  "rounded-xl border-2 border-dashed p-6 text-center transition-colors sm:p-8",
                  preview
                    ? "border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900"
                    : "cursor-pointer border-zinc-300 hover:border-orange-500 hover:bg-orange-50/50 dark:border-zinc-700 dark:hover:border-orange-500 dark:hover:bg-orange-900/10",
                ].join(" ")}
                onClick={(e) => {
                  if (preview) return;
                  const t = e.target;
                  if (t instanceof Element && t.closest("button")) return;
                  fileInputRef.current?.click();
                }}
                onKeyDown={(e) => {
                  if (preview) return;
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  const t = e.target;
                  if (t instanceof Element && t.closest("button")) return;
                  fileInputRef.current?.click();
                }}
                tabIndex={preview ? -1 : 0}
              >
                <input
                  id="catalog-upload-input"
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                  aria-labelledby="catalog-upload-heading"
                />

                {preview
                  ? <div className="space-y-6">
                      <div className="mx-auto flex max-h-[min(400px,60vh)] w-full max-w-full justify-center overflow-hidden rounded-lg shadow-md">
                        {/* biome-ignore lint/performance/noImgElement: preview is a data URL from FileReader; next/image adds little value here */}
                        <img
                          src={preview}
                          alt="Catalog preview"
                          className="h-auto max-h-[min(400px,60vh)] w-auto max-w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-4">
                        <Button
                          type="button"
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
                  : <div className="space-y-4 py-4 sm:py-6">
                      <div className="mx-auto mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-900/20">
                        <Upload
                          className="h-8 w-8 text-orange-600 dark:text-orange-500"
                          aria-hidden
                        />
                      </div>
                      <div>
                        <p className="mb-1 text-lg font-medium text-zinc-900 dark:text-white">
                          Drag & drop your catalog here
                        </p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          PNG or JPG, up to 10MB
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          className="mt-3 touch-manipulation border-zinc-200 dark:border-zinc-700"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                        >
                          Browse files
                        </Button>
                      </div>
                    </div>}
              </section>
            </div>

            <div className="flex flex-col gap-3 bg-zinc-50/50 p-4 sm:flex-row sm:items-center sm:justify-end sm:p-6 lg:p-8 dark:bg-zinc-900/50">
              <Button
                onClick={handleUpload}
                disabled={!file || isUploading || !hasProAccess}
                className="h-12 w-full touch-manipulation bg-orange-600 px-8 text-base text-white shadow-sm hover:bg-orange-700 sm:w-auto"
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
        <div className="min-w-0 space-y-6">
          <Card className="border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 font-semibold text-zinc-900 dark:text-white">
              How it works
            </h3>
            <div className="relative space-y-6">
              {/* Connecting Line — contained within the padded card */}
              <div
                className="absolute bottom-8 left-[15px] top-8 w-0.5 bg-zinc-100 dark:bg-zinc-800"
                aria-hidden
              />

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

          <Card className="border-blue-100 bg-blue-50 p-6 shadow-sm dark:border-blue-900/20 dark:bg-blue-900/10">
            <div className="flex min-w-0 gap-3">
              <AlertCircle
                className="h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400"
                aria-hidden
              />
              <div className="min-w-0">
                <h4 className="mb-1 text-sm font-semibold text-blue-900 dark:text-blue-100">
                  Best Practices
                </h4>
                <p className="text-xs leading-relaxed text-blue-700 dark:text-blue-300">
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
