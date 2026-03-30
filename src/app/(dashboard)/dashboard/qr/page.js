"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { createClient } from "@/lib/supabase/client";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Loader2,
  Printer,
  QrCode,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function QRCodePage() {
  const router = useRouter();
  const [shop, setShop] = useState(null);
  const [qrData, setQrData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const supabase = createClient();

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

      const { data: shopData, error } = await supabase
        .from("shops")
        .select("id, name, slug, image_url")
        .eq("owner_id", user.id)
        .single();

      if (error || !shopData) {
        toast.error("Please create a shop first");
        router.push("/dashboard/shop");
        return;
      }

      setShop(shopData);
      generateQRCode(shopData.id);
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const generateQRCode = async (shopId) => {
    setGenerating(true);
    try {
      const response = await fetch(`/api/qr/${shopId}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate QR code");
      }

      setQrData(data.qrCode);
    } catch (error) {
      console.error("Error generating QR code:", error);
      toast.error(error.message || "Failed to generate QR code");
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = async () => {
    if (!qrData?.dataUrl) return;

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const size = 800;
      const padding = 60;
      const framePadding = 40;
      const qrSize = size - padding * 2 - framePadding * 2;

      canvas.width = size;
      canvas.height = size + 100;

      // Background
      const gradient = ctx.createLinearGradient(0, 0, size, size);
      gradient.addColorStop(0, "#FFF8F0");
      gradient.addColorStop(1, "#FED7AA");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, size, size + 100);

      // Outer frame
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(0, 0, 0, 0.1)";
      ctx.shadowBlur = 20;
      ctx.fillRect(
        padding,
        padding,
        size - padding * 2,
        size - padding * 2 + 60,
      );
      ctx.shadowBlur = 0;

      // Inner frame
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(
        padding + framePadding,
        padding + framePadding,
        qrSize,
        qrSize,
      );

      // Load and draw QR
      const qrImage = new Image();
      qrImage.crossOrigin = "anonymous";
      qrImage.src = qrData.dataUrl;

      await new Promise((resolve) => {
        qrImage.onload = () => {
          ctx.drawImage(
            qrImage,
            padding + framePadding,
            padding + framePadding,
            qrSize,
            qrSize,
          );

          if (shop?.image_url) {
            const logoImage = new Image();
            logoImage.crossOrigin = "anonymous";
            logoImage.src = shop.image_url;
            logoImage.onload = () => {
              const logoSize = 80;
              const logoX = size / 2 - logoSize / 2;
              const logoY = size / 2 - logoSize / 2;

              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(logoX - 8, logoY - 8, logoSize + 16, logoSize + 16);
              ctx.strokeStyle = "#FED7AA";
              ctx.lineWidth = 4;
              ctx.strokeRect(
                logoX - 8,
                logoY - 8,
                logoSize + 16,
                logoSize + 16,
              );

              ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
              resolve();
            };
            logoImage.onerror = () => resolve();
          } else {
            resolve();
          }
        };
        qrImage.onerror = () => resolve();
      });

      // Text
      ctx.fillStyle = "#EA580C";
      ctx.font =
        'bold 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("pexelplate", size / 2, size - 20);

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.download = `${shop?.slug || "menu"}-qr-code.png`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("QR code downloaded!");
      }, "image/png");
    } catch (error) {
      console.error("Error creating styled QR code:", error);
      const link = document.createElement("a");
      link.download = `${shop?.slug || "menu"}-qr-code.png`;
      link.href = qrData.dataUrl;
      link.click();
      toast.success("QR code downloaded!");
    }
  };

  const handlePrint = () => {
    if (!qrData?.dataUrl) return;

    const printWindow = window.open("", "_blank");
    const logoHtml = shop?.image_url
      ? `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 8px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 2px solid #FED7AA; z-index: 10;">
          <img src="${shop.image_url}" alt="${shop?.name}" style="width: 64px; height: 64px; border-radius: 8px; object-fit: cover; display: block;" />
        </div>`
      : "";

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR Code - ${shop?.name || "Menu"}</title>
          <meta charset="utf-8">
          <style>
            * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            @page { size: A4; margin: 15mm; }
            @media print { body { margin: 0; padding: 0; background: white !important; } .container { page-break-inside: avoid; margin: 0 auto; } }
            body { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; font-family: sans-serif; background: #FAF8F3; }
            .container { background: linear-gradient(135deg, #FFF8F0 0%, #FED7AA 100%); padding: 40px; border-radius: 24px; border: 4px solid #FED7AA; width: 100%; max-width: 500px; text-align: center; }
            .qr-frame { background: white; padding: 24px; border-radius: 16px; position: relative; display: inline-block; margin: 0 auto; }
            h1 { margin: 0 0 30px 0; color: #2C2C2C; font-size: 28px; font-weight: bold; text-align: center; }
            .qr-code img { width: 100%; max-width: 400px; height: auto; border-radius: 12px; display: block; }
            .brand { margin-top: 20px; padding: 8px 16px; background: white; border-radius: 20px; border: 2px solid #FED7AA; display: inline-block; }
            .brand-text { color: #EA580C; font-size: 12px; font-weight: 600; margin: 0; }
            p { margin-top: 16px; color: #4A4A4A; font-size: 14px; text-align: center; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>${shop?.name || "Menu"}</h1>
            <div class="qr-frame">
              <div style="position: relative;">
                <img src="${qrData.dataUrl}" alt="QR Code" />
                ${logoHtml}
              </div>
            </div>
            <div class="brand"><p class="brand-text">pexelplate</p></div>
            <p>Scan to view menu</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
      }, 250);
    };
  };

  const handleCopyLink = async () => {
    if (!qrData?.url) return;
    try {
      await navigator.clipboard.writeText(qrData.url);
      setCopied(true);
      toast.success("Link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error("Failed to copy link");
    }
  };

  if (loading) {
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
    return null; // Handled by redirect usually
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            QR Code
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Generate and share your shop's QR code.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Display */}
        <Card className="p-8 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
            {shop.name}
          </h2>

          {generating ? (
            <div className="flex flex-col items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500 mb-4" />
              <p className="text-sm text-zinc-500">Generating...</p>
            </div>
          ) : qrData ? (
            <div className="relative group">
              <div className="bg-linear-to-br from-orange-100 to-orange-50 dark:from-orange-900/30 dark:to-zinc-900 p-6 rounded-3xl shadow-xl border-4 border-white dark:border-zinc-800">
                <div className="bg-white p-4 rounded-xl shadow-inner">
                  <div className="relative">
                    <img
                      src={qrData.dataUrl}
                      alt="QR Code"
                      className="w-64 h-64 rounded-lg"
                    />
                    {shop.image_url && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-white dark:bg-zinc-900 p-2 rounded-xl shadow-lg border border-zinc-100 dark:border-zinc-800">
                          <img
                            src={shop.image_url}
                            alt={shop.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white dark:bg-zinc-900 px-4 py-1 rounded-full shadow-md border border-zinc-100 dark:border-zinc-800 text-xs font-bold text-orange-600 tracking-wide">
                pexelplate
              </div>
            </div>
          ) : (
            <Button onClick={() => generateQRCode(shop.id)}>Generate QR</Button>
          )}

          <p className="text-sm text-zinc-500 mt-8 flex items-center gap-2">
            <QrCode className="h-4 w-4" />
            Scan to view public menu
          </p>
        </Card>

        {/* Actions */}
        <div className="space-y-6">
          <Card className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">
              Download & Share
            </h3>
            <div className="grid gap-3">
              <Button
                className="w-full justify-between bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                onClick={handleDownload}
                disabled={!qrData}
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4 w-4" /> Download Image
                </span>
                <span className="text-xs opacity-70">PNG</span>
              </Button>
              <Button
                variant="outline"
                className="w-full justify-between border-zinc-200 dark:border-zinc-800"
                onClick={handlePrint}
                disabled={!qrData}
              >
                <span className="flex items-center gap-2">
                  <Printer className="h-4 w-4" /> Print Design
                </span>
                <span className="text-xs opacity-70">PDF</span>
              </Button>
            </div>
          </Card>

          <Card className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
            <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">
              Public Link
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <div className="p-2 bg-white dark:bg-zinc-800 rounded-md shadow-sm">
                  <ExternalLink className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-zinc-500 mb-0.5">Menu URL</p>
                  <p className="text-sm font-mono truncate text-zinc-900 dark:text-white">
                    {qrData?.url || "..."}
                  </p>
                </div>
                <CopyButton text={qrData?.url} />
              </div>

              <Button
                variant="outline"
                className="w-full border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300"
                onClick={() => window.open(qrData?.url, "_blank")}
                disabled={!qrData?.url}
              >
                Open in New Tab <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>

          <Card className="p-6 bg-orange-50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/20">
            <h4 className="font-medium text-orange-900 dark:text-orange-100 mb-2">
              Pro Tip
            </h4>
            <p className="text-sm text-orange-700 dark:text-orange-300">
              Place this QR code on every table. Customers are 30% more likely
              to order when they can see visual menus instantly.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
