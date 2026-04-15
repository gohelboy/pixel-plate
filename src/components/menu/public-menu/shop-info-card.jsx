import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import { buildUpiPayUrl } from "@/lib/upi";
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

const actionBtnStyle = {
  backgroundColor: "color-mix(in srgb, var(--shop-accent) 8%, var(--surface-glass))",
  borderColor: "color-mix(in srgb, var(--shop-accent) 20%, var(--surface-glass-border))",
  color: "var(--shop-accent)",
  borderRadius: "var(--radius-badge)",
};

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
      className="inline-flex items-center justify-center border transition-all duration-200 hover:opacity-80 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 gap-1.5 px-3 py-1.5 text-sm"
      style={actionBtnStyle}
    >
      <Icon className="h-4 w-4 shrink-0" />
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
    <div
      className="relative backdrop-blur-xl border max-w-4xl mx-auto mb-4 sm:mb-8 p-4 sm:p-8"
      style={{
        backgroundColor: "var(--surface-glass)",
        borderColor: "var(--surface-glass-border)",
        borderRadius: "var(--radius-card)",
        boxShadow: "var(--shadow-card-hover)",
      }}
    >
      <div className="flex flex-row items-start gap-4 text-left">
        <div className="relative shrink-0">
          <div
            className="w-20 h-20 sm:w-28 sm:h-28 overflow-hidden border-2 shadow-lg"
            style={{
              borderRadius: "calc(var(--radius-card) * 0.75)",
              borderColor: "var(--card-border)",
              backgroundColor: "var(--card-bg)",
            }}
          >
            {shop.image_url ? (
              <Image
                src={shop.image_url}
                alt={shop.name}
                fill
                sizes="(min-width: 640px) 112px, 80px"
                className="object-cover"
                style={{ borderRadius: "calc(var(--radius-card) * 0.75)" }}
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
            <h1
              className="min-w-0 flex-1 text-xl sm:text-3xl font-bold tracking-tight line-clamp-2 sm:line-clamp-1"
              style={{ color: "var(--text-primary)" }}
            >
              {shop.name}
            </h1>
            <div className="hidden sm:flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share catalog"
                title="Share catalog"
                disabled={isSharing}
                className="inline-flex items-center justify-center size-9 border transition-all duration-200 hover:opacity-80 outline-none focus-visible:ring-2"
                style={actionBtnStyle}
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
                  className="inline-flex shrink-0 items-center gap-1 border px-3 py-1.5 text-xs font-semibold shadow-sm transition-all duration-200 hover:opacity-80 active:scale-[0.98] outline-none focus-visible:ring-2"
                  style={actionBtnStyle}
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
          <p
            className="mb-2 sm:mb-4 leading-relaxed max-w-2xl text-sm sm:text-base line-clamp-2"
            style={{ color: "var(--text-secondary)" }}
          >
            {description}
          </p>

          <div className="hidden sm:flex flex-wrap items-center justify-start gap-2">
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

      {/* Mobile action row */}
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
          className="inline-flex items-center justify-center border transition-all duration-200 hover:opacity-80 outline-none focus-visible:ring-2 w-full min-w-0 max-w-full py-1.5"
          style={actionBtnStyle}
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
            className="inline-flex items-center justify-center border transition-all duration-200 hover:opacity-80 outline-none focus-visible:ring-2 w-full min-w-0 max-w-full gap-1.5 px-2.5 py-1 text-xs font-medium"
            style={actionBtnStyle}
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
              className="border p-3 sm:p-4"
              style={{
                borderRadius: "var(--radius-card)",
                backgroundColor: "color-mix(in srgb, var(--shop-accent) 5%, var(--card-bg))",
                borderColor: "color-mix(in srgb, var(--shop-accent) 20%, var(--card-border))",
              }}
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
                    className="relative size-60 sm:size-72 overflow-hidden border bg-white shadow-xs shrink-0"
                    style={{
                      borderRadius: "var(--radius-card)",
                      borderColor: "color-mix(in srgb, var(--shop-accent) 25%, var(--card-border))",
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
                        className="inline-flex w-fit items-center justify-center px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:opacity-90 outline-none focus-visible:ring-2"
                        style={{
                          backgroundColor: "var(--shop-accent)",
                          borderRadius: "var(--radius-badge)",
                        }}
                      >
                        Click to Pay
                      </a>
                    )}
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>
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
