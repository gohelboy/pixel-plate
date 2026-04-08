import { Instagram, MapPin, Phone, Store } from "lucide-react";
import { instagramProfileUrl } from "@/lib/instagram";
import { mapsSearchUrl } from "@/lib/maps-links";
import Image from "next/image";

export function PublicMenuShopInfoCard({ shop }) {
  const description =
    shop.description ||
    "Welcome to our digital catalog. Browse items and details below.";

  return (
    <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl p-4 sm:p-8 border border-white/20 dark:border-zinc-700/30 shadow-2xl max-w-4xl mx-auto mb-4 sm:mb-8">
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
    </div>
  );
}
