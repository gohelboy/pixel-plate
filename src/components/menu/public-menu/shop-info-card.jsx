import {
  ChevronDown,
  Instagram,
  MapPin,
  Phone,
  QrCode,
  Store,
} from "lucide-react";
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import Image from "next/image";
import { useState } from "react";

export function PublicMenuShopInfoCard({ shop }) {
  const [isUpiOpen, setIsUpiOpen] = useState(false);
  const hasPaymentInfo = Boolean(shop.upi_qr_url || shop.upi_id);
  const upiPayLink = shop.upi_id
    ? `upi://pay?pa=${encodeURIComponent(shop.upi_id)}&pn=${encodeURIComponent(shop.name)}`
    : null;
  const description =
    shop.description ||
    "Welcome to our digital catalog. Browse items and details below.";

  return (
    <div className="relative bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl p-4 sm:p-8 border border-white/20 dark:border-zinc-700/30 shadow-2xl max-w-4xl mx-auto mb-4 sm:mb-8">
      {hasPaymentInfo && (
        <button
          type="button"
          onClick={() => setIsUpiOpen((v) => !v)}
          aria-label={isUpiOpen ? "Collapse UPI QR code" : "Expand UPI QR code"}
          aria-expanded={isUpiOpen}
          className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-orange-600 hover:bg-orange-100/70 dark:text-orange-400 dark:hover:bg-orange-900/25 transition-colors"
        >
          <span>Pay</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isUpiOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      )}
      <div className="flex flex-row items-start gap-4 text-left">
        <div className="relative shrink-0">
          <div className="w-20 h-20 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-white dark:border-zinc-800 shadow-lg bg-white dark:bg-zinc-950">
            {shop.image_url ? (
              <Image
                src={shop.image_url}
                alt={shop.name}
                fill
                sizes="(min-width: 640px) 128px, 80px"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Store
                  className="h-8 w-8 sm:h-10 sm:w-10 text-orange-500"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0 pt-1 sm:pt-2">
          <h1 className="text-2xl sm:text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-1 sm:mb-2 tracking-tight line-clamp-1">
            {shop.name}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400 mb-2 sm:mb-4 leading-relaxed max-w-2xl text-sm sm:text-base line-clamp-2">
            {description}
          </p>

          <div className="hidden sm:flex flex-wrap items-center justify-start gap-3">
            {shop.address && (
              <a
                href={mapsSearchUrl(shop.address)}
                target="_blank"
                rel="noopener noreferrer"
                title="Open address in Maps"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-sm text-orange-700 dark:text-orange-400 hover:bg-orange-100/80 dark:hover:bg-orange-900/35 transition-colors"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{shop.address}</span>
              </a>
            )}
            {shop.phone && (
              <a
                href={`tel:${shop.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{shop.phone}</span>
              </a>
            )}
            {shop.instagram_handle && (
              <a
                href={instagramProfileUrl(shop.instagram_handle)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-sm text-orange-700 dark:text-orange-400 hover:bg-orange-100/80 dark:hover:bg-orange-900/35 transition-colors"
              >
                <Instagram className="h-4 w-4 shrink-0" />
                <span>@{shop.instagram_handle}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex sm:hidden flex-wrap items-center gap-2 mt-4">
        {shop.address && (
          <a
            href={mapsSearchUrl(shop.address)}
            target="_blank"
            rel="noopener noreferrer"
            title="Open address in Maps"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-xs text-orange-700 dark:text-orange-400 max-w-full min-w-0 hover:bg-orange-100/80 dark:hover:bg-orange-900/35 transition-colors"
          >
            <MapPin className="h-3 w-3 shrink-0" />
            <span className="truncate">{shop.address}</span>
          </a>
        )}
        {shop.phone && (
          <a
            href={`tel:${shop.phone}`}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-700 dark:text-zinc-300"
          >
            <Phone className="h-3 w-3 shrink-0" />
            <span>{shop.phone}</span>
          </a>
        )}
        {shop.instagram_handle && (
          <a
            href={instagramProfileUrl(shop.instagram_handle)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/50 text-xs text-orange-700 dark:text-orange-400 max-w-full min-w-0 hover:bg-orange-100/80 dark:hover:bg-orange-900/35 transition-colors"
          >
            <Instagram className="h-3 w-3 shrink-0" />
            <span className="truncate">@{shop.instagram_handle}</span>
          </a>
        )}
      </div>
      {hasPaymentInfo && (
        <Collapsible
          open={isUpiOpen}
          onOpenChange={setIsUpiOpen}
          className="mt-4 sm:mt-6"
        >
          <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div className="rounded-2xl border border-orange-200/70 dark:border-orange-900/40 bg-orange-50/60 dark:bg-orange-950/20 p-3 sm:p-4">
              <div className="flex items-center gap-2 px-1 py-1">
                <QrCode className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-sm font-medium text-orange-700 dark:text-orange-300">
                  Pay via UPI
                </span>
              </div>
              <div className="mt-3 flex flex-col items-center text-center gap-3 sm:gap-4 sm:flex-row sm:items-start sm:text-left">
                {shop.upi_qr_url && (
                  <div className="relative size-60 sm:size-72 overflow-hidden rounded-xl border border-orange-200 dark:border-orange-900/50 bg-white shadow-xs shrink-0">
                    <Image
                      src={shop.upi_qr_url}
                      alt={`${shop.name} UPI QR code`}
                      fill
                      sizes="176px"
                      className="object-contain"
                    />
                  </div>
                )}
                {shop.upi_id && (
                  <div className="flex min-w-0 flex-col items-center text-center gap-2 pt-1 sm:items-start sm:text-left">
                    <p className="text-sm text-orange-800 dark:text-orange-200 break-all">
                      UPI ID:{" "}
                      {upiPayLink ? (
                        <a
                          href={upiPayLink}
                          className="font-semibold underline underline-offset-2 hover:text-orange-700 dark:hover:text-orange-100"
                        >
                          {shop.upi_id}
                        </a>
                      ) : (
                        <span className="font-semibold">{shop.upi_id}</span>
                      )}
                    </p>
                    {upiPayLink && (
                      <a
                        href={upiPayLink}
                        className="inline-flex w-fit items-center justify-center rounded-full bg-orange-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors"
                      >
                        Click to Pay
                      </a>
                    )}
                    <p className="text-xs text-orange-700/80 dark:text-orange-300/80">
                      Opens supported UPI apps on your device.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
