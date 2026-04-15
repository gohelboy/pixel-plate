import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import { buildUpiPayUrl } from "@/lib/upi";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  Instagram,
  MapPin,
  Phone,
  QrCode,
  Share2,
  Store,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";

const ACCENT_TEXT_STYLE = { color: "var(--shop-accent)" };
const ACCENT_PANEL_BORDER_STYLE = {
  borderColor: "color-mix(in srgb, var(--shop-accent) 30%, transparent)",
};
const ACCENT_TEXT_STRONG_STYLE = {
  color: "color-mix(in srgb, var(--shop-accent) 80%, black)",
};

const actionBaseClass =
  "inline-flex items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:pointer-events-none disabled:opacity-60 dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-950";
const accentActionSurfaceClass =
  "bg-[color-mix(in_srgb,var(--shop-accent)_8%,white)] border-[color-mix(in_srgb,var(--shop-accent)_25%,white)] hover:bg-[color-mix(in_srgb,var(--shop-accent)_15%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_15%,#18181b)] dark:border-[color-mix(in_srgb,var(--shop-accent)_25%,#27272a)]";
const desktopChipClass = cn(
  actionBaseClass,
  accentActionSurfaceClass,
  "gap-1.5 px-3 py-1.5 text-sm",
);
const desktopIconButtonClass = cn(
  actionBaseClass,
  accentActionSurfaceClass,
  "size-8 shrink-0",
);
const mobileIconButtonClass = cn(
  actionBaseClass,
  accentActionSurfaceClass,
  "size-8 w-full min-w-0 max-w-full",
);
const desktopPayButtonClass =
  "inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors hover:opacity-90 active:scale-[0.98] outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-950 bg-[color-mix(in_srgb,var(--shop-accent)_12%,white)] dark:bg-[color-mix(in_srgb,var(--shop-accent)_20%,#18181b)] border-[color-mix(in_srgb,var(--shop-accent)_35%,white)] dark:border-[color-mix(in_srgb,var(--shop-accent)_40%,#27272a)]";
const mobilePayButtonClass = cn(
  mobileIconButtonClass,
  "gap-1.5 px-2.5 py-1 text-xs font-medium",
);
const payCtaClass =
  "inline-flex w-fit items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-zinc-600 dark:focus-visible:ring-offset-zinc-950";

function buildShareUrl() {
  if (typeof window === "undefined") {
    return "";
  }

  const url = new URL(window.location.href);
  url.search = "";
  url.hash = "";
  url.searchParams.set("ref", "share");
  return url.toString();
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function ShopActionLink({
  href,
  onClick,
  title,
  label,
  icon: Icon,
  mobile = false,
  external = false,
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      title={title}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={mobile ? mobileIconButtonClass : desktopChipClass}
      style={ACCENT_TEXT_STYLE}
    >
      <Icon className={mobile ? "size-4 shrink-0" : "h-4 w-4 shrink-0"} />
      {!mobile ? <span className="min-w-0 truncate">{label}</span> : null}
    </a>
  );
}

export function PublicMenuShopInfoCard({ shop, onTrackEvent }) {
  const [isUpiOpen, setIsUpiOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const hasPaymentInfo = Boolean(shop.upi_qr_url || shop.upi_id);
  const upiPayLink = buildUpiPayUrl({
    upiId: shop.upi_id,
    payeeName: shop.name,
  });
  const description =
    shop.description ||
    "Welcome to our digital catalog. Browse items and details below.";
  const contactActions = [
    shop.phone
      ? {
          key: "phone",
          href: `tel:${shop.phone}`,
          label: shop.phone,
          title: `Call ${shop.name}`,
          icon: Phone,
          eventType: "contact_phone_click",
          external: false,
        }
      : null,
    shop.address
      ? {
          key: "maps",
          href: mapsSearchUrl(shop.address),
          label: shop.address,
          title: "Open address in Maps",
          icon: MapPin,
          eventType: "contact_maps_click",
          external: true,
        }
      : null,
    shop.instagram_handle
      ? {
          key: "instagram",
          href: instagramProfileUrl(shop.instagram_handle),
          label: `@${shop.instagram_handle}`,
          title: `Open @${shop.instagram_handle} on Instagram`,
          icon: Instagram,
          eventType: "contact_instagram_click",
          external: true,
        }
      : null,
  ].filter(Boolean);

  const trackPlacementEvent = (eventType, placement, metadata = {}) => {
    onTrackEvent?.({
      eventType,
      metadata: {
        placement,
        ...metadata,
      },
    });
  };

  const toggleUpi = (placement) => {
    setIsUpiOpen((current) => {
      const next = !current;
      if (next) {
        trackPlacementEvent("upi_expand", placement);
      }
      return next;
    });
  };

  const copyShareLink = async (url) => {
    await copyText(url);
    toast.success("Catalog link copied!");
  };

  const handleShare = async () => {
    const url = buildShareUrl();
    if (!url) {
      toast.error("Failed to share catalog");
      return;
    }

    const shareData = {
      title: `${shop.name} | Digithela`,
      text: `Check out ${shop.name}'s catalog`,
      url,
    };

    if (!navigator.share) {
      try {
        await copyShareLink(url);
      } catch (copyError) {
        console.error("Copy fallback failed:", copyError);
        toast.error("Failed to share catalog");
      }
      return;
    }

    try {
      setIsSharing(true);
      await navigator.share(shareData);
    } catch (error) {
      if (error?.name === "AbortError") {
        return;
      }

      console.error("Share failed:", error);
      try {
        await copyShareLink(url);
      } catch (copyError) {
        console.error("Copy fallback failed:", copyError);
        toast.error("Failed to share catalog");
      }
    } finally {
      setIsSharing(false);
    }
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
                className="object-cover rounded-2xl"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Store
                  className="h-8 w-8 sm:h-10 sm:w-10"
                  style={ACCENT_TEXT_STYLE}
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
            <div className="hidden sm:flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share catalog"
                title="Share catalog"
                disabled={isSharing}
                className={desktopIconButtonClass}
                style={ACCENT_TEXT_STYLE}
              >
                <Share2 className="size-4" aria-hidden="true" />
              </button>
              {hasPaymentInfo && (
                <button
                  type="button"
                  onClick={() => toggleUpi("desktop_header")}
                  aria-label={
                    isUpiOpen ? "Collapse UPI QR code" : "Expand UPI QR code"
                  }
                  aria-expanded={isUpiOpen}
                  className={desktopPayButtonClass}
                  style={ACCENT_TEXT_STYLE}
                >
                  <span>Pay</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${isUpiOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              )}
            </div>
          </div>
          <p className="text-zinc-600 dark:text-zinc-400 mb-2 sm:mb-4 leading-relaxed max-w-2xl text-sm sm:text-base line-clamp-2">
            {description}
          </p>

          {/* Desktop chips */}
          <div className="hidden sm:flex flex-wrap items-center justify-start gap-3">
            {contactActions.map((action) => (
              <ShopActionLink
                key={action.key}
                href={action.href}
                label={action.label}
                title={action.title}
                icon={action.icon}
                external={action.external}
                onClick={() => trackPlacementEvent(action.eventType, "desktop")}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile chips */}
      <div className="mt-4 grid grid-flow-col auto-cols-fr gap-2 sm:hidden">
        {contactActions.map((action) => (
          <ShopActionLink
            key={action.key}
            href={action.href}
            title={action.title}
            label={action.label}
            icon={action.icon}
            external={action.external}
            mobile
            onClick={() => trackPlacementEvent(action.eventType, "mobile")}
          />
        ))}

        <button
          type="button"
          onClick={handleShare}
          aria-label="Share catalog"
          title="Share catalog"
          disabled={isSharing}
          className={mobileIconButtonClass}
          style={ACCENT_TEXT_STYLE}
        >
          <Share2 className="size-4 shrink-0" aria-hidden="true" />
        </button>
        {hasPaymentInfo && (
          <button
            type="button"
            onClick={() => toggleUpi("mobile_header")}
            aria-label={
              isUpiOpen ? "Collapse UPI QR code" : "Expand UPI QR code"
            }
            aria-expanded={isUpiOpen}
            className={mobilePayButtonClass}
            style={ACCENT_TEXT_STYLE}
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
              style={ACCENT_PANEL_BORDER_STYLE}
            >
              <div className="flex items-center gap-2 px-1 py-1">
                <QrCode className="h-4 w-4" style={ACCENT_TEXT_STYLE} />
                <span className="text-sm font-medium" style={ACCENT_TEXT_STYLE}>
                  Pay via UPI
                </span>
              </div>
              <div className="mt-3 flex flex-col items-center text-center gap-3 sm:gap-4 sm:flex-row sm:items-start sm:text-left">
                {shop.upi_qr_url && (
                  <div
                    className="relative size-60 sm:size-72 overflow-hidden rounded-xl border bg-white shadow-xs shrink-0"
                    style={ACCENT_PANEL_BORDER_STYLE}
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
                      style={ACCENT_TEXT_STRONG_STYLE}
                    >
                      UPI ID:{" "}
                      {upiPayLink ? (
                        <a
                          href={upiPayLink}
                          onClick={() =>
                            trackPlacementEvent("upi_pay_click", "upi_panel", {
                              target: "upi_id",
                            })
                          }
                          className="font-semibold underline underline-offset-2"
                          style={ACCENT_TEXT_STYLE}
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
                          trackPlacementEvent("upi_pay_click", "upi_panel", {
                            target: "button",
                          })
                        }
                        className={payCtaClass}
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
