"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchHomeTrustedShopLogos } from "@/lib/shops/fetch-home-trusted-logos";
import { createClient } from "@/lib/supabase/client";
import { ArrowUpRight, Store } from "lucide-react";

const MAX_LOGOS = 5;
const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5"];

export function HomeTrustedLogos() {
  const [shops, setShops] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const supabase = createClient();

    (async () => {
      try {
        const rows = await fetchHomeTrustedShopLogos(supabase, MAX_LOGOS);
        if (!cancelled) setShops(rows);
      } catch {
        if (!cancelled) setShops([]);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (shops !== null && shops.length === 0) {
    return null;
  }

  return (
    <div className="relative w-full min-w-0 max-w-full">
      <div className="rounded-xl sm:rounded-2xl md:rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-linear-to-b from-white/90 to-zinc-50/50 dark:from-zinc-900/90 dark:to-zinc-950/80 backdrop-blur-sm px-3 py-7 sm:px-8 sm:py-10 shadow-[0_1px_0_0_rgba(0,0,0,0.04)_inset] dark:shadow-none">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-5 sm:mb-8 px-1 sm:px-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 dark:bg-orange-500/15 text-orange-700 dark:text-orange-400 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-2.5 sm:px-3 py-1 mb-2.5 sm:mb-3 max-w-full">
            <Store className="h-3 w-3 shrink-0" aria-hidden />
            <span className="truncate sm:whitespace-normal">
              Live storefronts
            </span>
          </span>
          <h2 className="text-lg min-[400px]:text-xl sm:text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight text-balance px-0.5">
            Trusted by teams who ship fast
          </h2>
          <p className="mt-2 text-[13px] sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md">
            Real shops with public catalogs — tap to explore their menu.
          </p>
        </div>

        {/* Logos: small tiles on mobile so a full row fits; larger from sm up */}
        <div
          className="flex flex-wrap justify-center items-center gap-1.5 min-[360px]:gap-2 sm:gap-3 md:gap-5 w-full min-w-0"
          role="list"
          aria-label="Featured shop logos"
        >
          {shops === null
            ? SKELETON_KEYS.map((key) => (
                <div
                  key={key}
                  className={`size-12 sm:size-full rounded-md min-[360px]:rounded-lg sm:rounded-xl md:rounded-2xl shrink-0 bg-zinc-200/80 dark:bg-zinc-700/50 animate-pulse motion-reduce:animate-none`}
                  aria-hidden
                />
              ))
            : shops.map((shop) => (
                <Link
                  key={shop.id}
                  href={`/menu/${shop.slug}`}
                  title={`Open ${shop.name} catalog`}
                  role="listitem"
                  className={`group relative size-16 sm:size-20 rounded-md min-[360px]:rounded-lg sm:rounded-xl md:rounded-2xl shrink-0 overflow-hidden border border-zinc-200/90 bg-white shadow-sm ring-1 ring-black/4 transition-all duration-300 active:scale-[0.98] hover:-translate-y-0.5 hover:shadow-lg hover:ring-orange-500/25 hover:border-orange-200/80 dark:border-zinc-700 dark:bg-zinc-900 dark:ring-white/10 dark:hover:border-orange-900/50 dark:hover:ring-orange-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] dark:focus-visible:ring-offset-zinc-950`}
                >
                  <Image
                    src={shop.image_url}
                    alt=""
                    width={128}
                    height={128}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="sr-only">{shop.name}</span>
                  <span
                    className="pointer-events-none absolute bottom-0.5 right-0.5 sm:bottom-1 sm:right-1 flex h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 items-center justify-center rounded bg-white/95 text-zinc-700 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 dark:bg-zinc-900/95 dark:text-zinc-200 sm:rounded-md md:rounded-lg"
                    aria-hidden
                  >
                    <ArrowUpRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-3.5 md:w-3.5" />
                  </span>
                </Link>
              ))}
        </div>
      </div>
    </div>
  );
}
