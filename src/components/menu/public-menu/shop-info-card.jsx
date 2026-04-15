import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import {
  ChevronDown,
  Instagram,
  MapPin,
  Phone,
  QrCode,
  Store,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function PublicMenuShopInfoCard({ shop, onTrackEvent }) {
  const [isUpiOpen, setIsUpiOpen] = useState(false);
  const hasPaymentInfo = Boolean(shop.upi_qr_url || shop.upi_id);
  const upiPayLink = shop.upi_id
    ? `upi://pay?pa=${encodeURIComponent(shop.upi_id)}&pn=${encodeURIComponent(shop.name)}`
    : null;
  const description =
    shop.description ||
    "Welcome to our digital catalog. Browse items and details below.";

  const toggleUpi = (placement) => {
    setIsUpiOpen((current) => {
      const next = !current;
      if (next) {
        onTrackEvent?.({
          eventType: "upi_expand",
          metadata: { placement },
        });
      }
      return next;
    });
  };

  return (
    <div className="relative bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl p-4 sm:p-8 border border-white/20 dark:border-zinc-700/30 shadow-2xl max-w-4xl mx-auto mb-4 sm:mb-8">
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
                  className="h-8 w-8 sm:h-10 sm:w-10"
                  style={{ color: "var(--shop-accent)" }}
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0 pt-1 sm:pt-2">
          <div className="flex items-start justify-between gap-3 mb-1 sm:mb-2">
            <h1 className="min-w-0 flex-1 text-xl sm:text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] tracking-tight line-clamp-2 sm:line-clamp-1">
              {shop.name}
            </h1>
            {hasPaymentInfo && (
              <button
                type="button"
                onClick={() => toggleUpi("desktop_header")}
                aria-label={
                  isUpiOpen ? "Collapse UPI QR code" : "Expand UPI QR code"
                }
                aria-expanded={isUpiOpen}
                className="hidden sm:inline-flex shrink-0 z-10  items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors hover:opacity-90 active:scale-[0.98] bg-[color-mix(in_srgb,var(--shop-accent)_12%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_20%,#18181b)] border-[color-mix(in_srgb,var(--shop-accent)_35%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_40%,#27272a)]"
                style={{ color: "var(--shop-accent)" }}
              >
                <span>Pay</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${isUpiOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 mb-2 sm:mb-4 leading-relaxed max-w-2xl text-sm sm:text-base line-clamp-2">
            {description}
          </p>

          {/* Desktop chips */}
          <div className="hidden sm:flex flex-wrap items-center justify-start gap-3">
            {shop.address && (
              <a
                href={mapsSearchUrl(shop.address)}
                onClick={() =>
                  onTrackEvent?.({
                    eventType: "contact_maps_click",
                    metadata: { placement: "desktop" },
                  })}
                target="_blank"
                rel="noopener noreferrer"
                title="Open address in Maps"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-sm hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] dark:hover:bg-[color-mix(in_srgb,var(--shop-accent)_25%,#18181b)] transition-colors"
                style={{ color: "var(--shop-accent)" }}
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{shop.address}</span>
              </a>
            )}
            {shop.phone && (
              <a
                href={`tel:${shop.phone}`}
                onClick={() =>
                  onTrackEvent?.({
                    eventType: "contact_phone_click",
                    metadata: { placement: "desktop" },
                  })}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
              >
                <Phone className="h-4 w-4" />
                <span>{shop.phone}</span>
              </a>
            )}
            {shop.instagram_handle && (
              <a
                href={instagramProfileUrl(shop.instagram_handle)}
                onClick={() =>
                  onTrackEvent?.({
                    eventType: "contact_instagram_click",
                    metadata: { placement: "desktop" },
                  })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-sm hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] dark:hover:bg-[color-mix(in_srgb,var(--shop-accent)_25%,#18181b)] transition-colors"
                style={{ color: "var(--shop-accent)" }}
              >
                <Instagram className="h-4 w-4 shrink-0" />
                <span>@{shop.instagram_handle}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Mobile chips */}
      <div className="flex sm:hidden  items-center justify-between gap-2 mt-4">
        {shop.phone && (
          <a
            href={`tel:${shop.phone}`}
            onClick={() =>
              onTrackEvent?.({
                eventType: "contact_phone_click",
                metadata: { placement: "mobile" },
              })}
            className="w-full size-8 flex items-center justify-center  gap-1.5 px-2.5 py-1 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-xs max-w-full min-w-0 hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] transition-colors"
            style={{ color: "var(--shop-accent)" }}
          >
            <Phone className="size-4 shrink-0" />
          </a>
        )}

        {shop.address && (
          <a
            href={mapsSearchUrl(shop.address)}
            onClick={() =>
              onTrackEvent?.({
                eventType: "contact_maps_click",
                metadata: { placement: "mobile" },
              })}
            target="_blank"
            rel="noopener noreferrer"
            title="Open address in Maps"
            className="w-full size-8 flex items-center justify-center  gap-1.5 px-2.5 py-1 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-xs max-w-full min-w-0 hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] transition-colors"
            style={{ color: "var(--shop-accent)" }}
          >
            <MapPin className="size-4 shrink-0" />
          </a>
        )}

        {shop.instagram_handle && (
          <a
            href={instagramProfileUrl(shop.instagram_handle)}
            onClick={() =>
              onTrackEvent?.({
                eventType: "contact_instagram_click",
                metadata: { placement: "mobile" },
              })}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full size-8 flex items-center justify-center  gap-1.5 px-2.5 py-1 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-xs max-w-full min-w-0 hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] transition-colors"
            style={{ color: "var(--shop-accent)" }}
          >
            <Instagram className="size-4 shrink-0" />
          </a>
        )}

        {hasPaymentInfo && (
          <button
            type="button"
            onClick={() => toggleUpi("mobile_header")}
            aria-label={
              isUpiOpen ? "Collapse UPI QR code" : "Expand UPI QR code"
            }
            aria-expanded={isUpiOpen}
            className="w-full size-8 flex items-center justify-center  gap-1.5 px-2.5 py-1 rounded-full bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] border border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)] text-xs max-w-full min-w-0 hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] transition-colors"
            style={{ color: "var(--shop-accent)" }}
          >
            <span>Pay</span>
            <ChevronDown
              className={`size-4 shrink-0 transition-transform ${isUpiOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {hasPaymentInfo && (
        <Collapsible
          open={isUpiOpen}
          onOpenChange={setIsUpiOpen}
          className="mt-4 sm:mt-6"
        >
          <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
            <div
              className="rounded-2xl border bg-[color-mix(in_srgb,var(--shop-accent)_5%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_10%,#09090b)] p-3 sm:p-4"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--shop-accent) 30%, transparent)",
              }}
            >
              <div className="flex items-center gap-2 px-1 py-1">
                <QrCode
                  className="h-4 w-4"
                  style={{ color: "var(--shop-accent)" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--shop-accent)" }}
                >
                  Pay via UPI
                </span>
              </div>
              <div className="mt-3 flex flex-col items-center text-center gap-3 sm:gap-4 sm:flex-row sm:items-start sm:text-left">
                {shop.upi_qr_url && (
                  <div
                    className="relative size-60 sm:size-72 overflow-hidden rounded-xl border bg-white shadow-xs shrink-0"
                    style={{
                      borderColor:
                        "color-mix(in srgb, var(--shop-accent) 30%, transparent)",
                    }}
                  >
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
                    <p
                      className="text-sm break-all"
                      style={{
                        color:
                          "color-mix(in srgb, var(--shop-accent) 80%, black)",
                      }}
                    >
                      UPI ID:{" "}
                      {upiPayLink ? (
                        <a
                          href={upiPayLink}
                          onClick={() =>
                            onTrackEvent?.({
                              eventType: "upi_pay_click",
                              metadata: {
                                placement: "upi_panel",
                                target: "upi_id",
                              },
                            })}
                          className="font-semibold underline underline-offset-2"
                          style={{ color: "var(--shop-accent)" }}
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
                        onClick={() =>
                          onTrackEvent?.({
                            eventType: "upi_pay_click",
                            metadata: {
                              placement: "upi_panel",
                              target: "button",
                            },
                          })}
                        className="inline-flex w-fit items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:opacity-90"
                        style={{ backgroundColor: "var(--shop-accent)" }}
                      >
                        Click to Pay
                      </a>
                    )}
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
