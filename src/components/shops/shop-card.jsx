"use client";

import { Card } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import { ClipboardList, Instagram, MapPin, Phone, Store } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function ShopCard({ shop, index }) {
  const [ref, isVisible] = useIntersectionObserver();
  const router = useRouter();
  const accentColor = shop.theme_color || "#f97316";

  const openShop = () => router.push(`/menu/${shop.slug}`);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <Card
        role="button"
        tabIndex={0}
        aria-label={`Open ${shop.name} public catalog`}
        className="group overflow-hidden bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm p-0 border border-[color-mix(in_srgb,var(--shop-card-accent)_18%,white)] dark:border-white/10 hover:border-[color-mix(in_srgb,var(--shop-card-accent)_34%,white)] dark:hover:border-[color-mix(in_srgb,var(--shop-card-accent)_45%,#27272a)] hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col transform hover:-translate-y-1"
        style={{ "--shop-card-accent": accentColor }}
        onClick={openShop}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openShop();
          }
        }}
      >
        {/* Image Section - Modern Hero Image Style */}
        <div
          className="relative w-full h-48 sm:h-56 overflow-hidden"
          style={{
            background:
              "linear-gradient(to bottom right, color-mix(in srgb, var(--shop-card-accent) 12%, white), color-mix(in srgb, var(--shop-card-accent) 22%, white))",
          }}
        >
          {shop.banner_url ? (
            <>
              <Image
                src={shop.banner_url}
                alt={`${shop.name} banner`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
            </>
          ) : shop.image_url ? (
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="relative rounded-2xl overflow-hidden border-4 border-white dark:border-zinc-900 shadow-2xl w-32 h-32 sm:w-40 sm:h-40 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={shop.image_url}
                  alt={shop.name}
                  fill
                  sizes="(min-width: 640px) 160px, 128px"
                  className="object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Store
                className="h-20 w-20"
                style={{ color: "var(--shop-card-accent)" }}
              />
            </div>
          )}

          {/* Logo Badge - Floating on Image */}
          {shop.image_url && shop.banner_url && (
            <div className="absolute bottom-4 left-4">
              <div
                className="relative rounded-full overflow-hidden border-[3px] border-white dark:border-zinc-900 shadow-xl w-16 h-16 sm:w-20 sm:h-20 ring-2"
                style={{
                  "--tw-ring-color":
                    "color-mix(in srgb, var(--shop-card-accent) 28%, transparent)",
                }}
              >
                <Image
                  src={shop.image_url}
                  alt={shop.name}
                  fill
                  sizes="(min-width: 640px) 80px, 64px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Items Count Badge */}
          {shop.items_count > 0 && (
            <div
              className="absolute top-3 right-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg border"
              style={{
                borderColor:
                  "color-mix(in srgb, var(--shop-card-accent) 24%, white)",
              }}
            >
              <div className="flex items-center gap-1.5">
                <ClipboardList
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--shop-card-accent)" }}
                />
                <span className="text-xs font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  {shop.items_count}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Content Section - Clean & Spacious */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col">
          {/* Shop Name - Prominent */}
          <h3 className="text-xl sm:text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-2 group-hover:text-(--shop-card-accent) transition-colors line-clamp-1">
            {shop.name}
          </h3>

          {/* Description - Subtle */}
          {shop.description && (
            <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] line-clamp-2 mb-4 flex-1 leading-relaxed">
              {shop.description}
            </p>
          )}

          {/* Info Pills - Modern Badge Style */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {shop.address && (
              <a
                href={mapsSearchUrl(shop.address)}
                target="_blank"
                rel="noopener noreferrer"
                title="Open address in Maps"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors max-w-[min(100%,14rem)]"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--shop-card-accent) 8%, white)",
                  borderColor:
                    "color-mix(in srgb, var(--shop-card-accent) 20%, white)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <MapPin
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--shop-card-accent)" }}
                />
                <span className="text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] truncate">
                  {shop.address}
                </span>
              </a>
            )}
            {shop.phone && (
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--shop-card-accent) 8%, white)",
                  borderColor:
                    "color-mix(in srgb, var(--shop-card-accent) 20%, white)",
                }}
              >
                <Phone
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--shop-card-accent)" }}
                />
                <span className="text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4]">
                  {shop.phone}
                </span>
              </div>
            )}
            {shop.instagram_handle && (
              <a
                href={instagramProfileUrl(shop.instagram_handle)}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Instagram profile"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-colors max-w-[min(100%,12rem)]"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--shop-card-accent) 8%, white)",
                  borderColor:
                    "color-mix(in srgb, var(--shop-card-accent) 20%, white)",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Instagram
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: "var(--shop-card-accent)" }}
                />
                <span className="text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] truncate">
                  @{shop.instagram_handle}
                </span>
              </a>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
