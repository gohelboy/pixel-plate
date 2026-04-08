"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { fetchHomeTrustedShopLogos } from "@/lib/shops/fetch-home-trusted-logos";
import { createClient } from "@/lib/supabase/client";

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
    <div className="pt-16 transition-all duration-500">
      <p className="text-sm font-medium text-[#6B6B6B] dark:text-[#A3A3A3] mb-6 uppercase tracking-wider">
        Trusted by forward-thinking businesses
      </p>
      <div className="flex flex-wrap justify-center gap-6 sm:gap-10 items-center">
        {shops === null
          ? SKELETON_KEYS.map((key) => (
              <div
                key={key}
                className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl bg-black/10 dark:bg-white/10 animate-pulse"
                aria-hidden
              />
            ))
          : shops.map((shop) => (
              <Link
                key={shop.id}
                href={`/menu/${shop.slug}`}
                title={shop.name}
                className="group relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl border border-zinc-200/80 bg-white shadow-sm ring-1 ring-black/5 transition hover:scale-105 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:ring-white/10"
              >
                <Image
                  src={shop.image_url}
                  alt={shop.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </Link>
            ))}
      </div>
    </div>
  );
}
