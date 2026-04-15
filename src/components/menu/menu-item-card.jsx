"use client";

import { buildUpiPayUrl } from "@/lib/upi";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { formatPrice } from "@/lib/currency";
import { Loader2, ClipboardList, Heart } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function MenuItemCard({
  item,
  index,
  currency,
  paymentConfig,
  isWishlisted = false,
  onItemClick,
  onItemPayClick,
  onToggleWishlist,
}) {
  const [ref, isVisible] = useIntersectionObserver();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const numericPrice = Number(item.price);
  const canShowItemPayCta =
    Boolean(paymentConfig?.upiId) &&
    paymentConfig?.currency === "INR" &&
    Number.isFinite(numericPrice) &&
    numericPrice > 0;
  const itemUpiPayLink = canShowItemPayCta
    ? buildUpiPayUrl({
        upiId: paymentConfig.upiId,
        payeeName: paymentConfig.payeeName,
        amount: numericPrice,
        currency: "INR",
        note: `Payment for ${item.name}`,
      })
    : null;

  const handleItemPayClick = (event) => {
    event.stopPropagation();
    onItemPayClick?.(item);
  };

  const handleWishlistClick = (event) => {
    event.stopPropagation();
    onToggleWishlist?.(item);
  };

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <div
        className="group overflow-hidden backdrop-blur-sm border transition-all duration-300 h-full flex flex-col transform hover:-translate-y-1 cursor-pointer"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
          borderRadius: "var(--radius-card)",
          boxShadow: "var(--shadow-card)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = "var(--card-bg-hover)";
          e.currentTarget.style.borderColor = "var(--card-border-hover)";
          e.currentTarget.style.boxShadow = "var(--shadow-card-hover)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = "var(--card-bg)";
          e.currentTarget.style.borderColor = "var(--card-border)";
          e.currentTarget.style.boxShadow = "var(--shadow-card)";
        }}
        onClick={() => onItemClick?.(item, index)}
      >
        <div className="relative w-full h-48 sm:h-72 overflow-hidden" style={{ backgroundColor: "var(--card-border)" }}>
          {item.image_url && !imageError ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "var(--card-border)" }}>
                  <Loader2 className="h-8 w-8 animate-spin" style={{ color: "var(--text-muted)" }} />
                </div>
              )}
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`object-contain transition-transform duration-500 group-hover:scale-105 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            </>
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, var(--card-bg), var(--card-border))` }}
            >
              <ClipboardList
                className="h-14 w-14"
                style={{ color: "var(--text-muted)" }}
                aria-hidden="true"
              />
            </div>
          )}

          <div
            className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
            style={{ background: "var(--image-overlay)" }}
          />

          <button
            type="button"
            aria-label={isWishlisted ? `Remove ${item.name} from saved items` : `Save ${item.name}`}
            aria-pressed={isWishlisted}
            title={isWishlisted ? "Remove from saved items" : "Save item"}
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 z-10 inline-flex size-9 items-center justify-center border backdrop-blur-md transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              borderRadius: "var(--radius-badge)",
              backgroundColor: "var(--surface-glass)",
              borderColor: "var(--surface-glass-border)",
              color: isWishlisted ? "var(--shop-accent)" : "var(--text-secondary)",
            }}
          >
            <Heart
              className="size-4"
              fill={isWishlisted ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>

          {item.price && (
            <div
              className="absolute top-3 left-3 backdrop-blur-md px-3 py-1.5 shadow-lg"
              style={{
                borderRadius: "var(--radius-badge)",
                backgroundColor: "var(--price-bg)",
              }}
            >
              <span className="text-base font-bold" style={{ color: "var(--price-text)" }}>
                {formatPrice(item.price, currency)}
              </span>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          <h3
            className="text-base sm:text-lg font-semibold mb-1.5 transition-colors duration-200 line-clamp-2"
            style={{ color: "var(--text-primary)" }}
          >
            {item.name}
          </h3>
          {item.description && (
            <p
              className="text-sm leading-relaxed line-clamp-2 flex-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {item.description}
            </p>
          )}
          {itemUpiPayLink ? (
            <a
              href={itemUpiPayLink}
              onClick={handleItemPayClick}
              className="mt-3 inline-flex w-full items-center justify-center border px-3 py-2 text-sm font-semibold transition-all duration-200 hover:opacity-90 outline-none focus-visible:ring-2"
              style={{
                borderRadius: "var(--radius-badge)",
                backgroundColor: "color-mix(in srgb, var(--shop-accent) 10%, var(--card-bg))",
                borderColor: "color-mix(in srgb, var(--shop-accent) 25%, var(--card-border))",
                color: "var(--shop-accent)",
              }}
            >
              Pay via UPI
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
