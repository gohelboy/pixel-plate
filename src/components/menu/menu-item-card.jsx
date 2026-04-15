"use client";

import { Card } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { formatPrice } from "@/lib/currency";
import { Loader2, ClipboardList } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function MenuItemCard({ item, index, currency, onItemClick }) {
  const [ref, isVisible] = useIntersectionObserver();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <Card
        className="group overflow-hidden bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm border border-orange-100 dark:border-white/10 hover:border-orange-300 dark:hover:border-orange-500/50 hover:shadow-xl transition-transform duration-300 h-full flex flex-col transform hover:-translate-y-1"
        onClick={() => onItemClick?.(item, index)}
      >
        <div className="relative w-full h-48 sm:h-72 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          {item.image_url && !imageError ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                  <Loader2 className="h-8 w-8 animate-spin text-orange-400" />
                </div>
              )}
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`object-contain transition-transform duration-500 group-hover:scale-110 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            </>
          ) : (
            <div className="w-full h-full bg-linear-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center">
              <ClipboardList
                className="h-16 w-16 text-orange-400 dark:text-orange-500"
                aria-hidden="true"
              />
            </div>
          )}
          {item.price && (
            <div className="absolute top-3 right-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
              <span className="text-lg font-bold text-orange-600 dark:text-orange-500">
                {formatPrice(item.price, currency)}
              </span>
            </div>
          )}
        </div>
        <div className="p-4 pt-0! sm:p-6 flex-1 flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] line-clamp-3 flex-1">
              {item.description}
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
