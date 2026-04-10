import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function PublicMenuHeroBanner({ shopName, bannerUrl, accentColor }) {
  const fallbackStyle = accentColor
    ? {
        background: `linear-gradient(135deg, color-mix(in srgb, ${accentColor} 20%, white) 0%, color-mix(in srgb, ${accentColor} 40%, white) 100%)`,
      }
    : undefined;

  return (
    <div className="relative h-[300px] sm:h-[400px] w-full overflow-hidden z-10">
      {bannerUrl ? (
        <Image
          src={bannerUrl}
          alt={`${shopName} banner`}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      ) : (
        <div
          className="w-full h-full dark:bg-linear-to-br dark:from-zinc-800 dark:to-zinc-900"
          style={fallbackStyle}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-[#FAF8F3] dark:from-[#0A0A0A] via-transparent to-transparent opacity-90" />

      <Link
        href="/shops"
        aria-label="Back to shops"
        className="absolute top-6 left-6 z-20"
      >
        <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-transform hover:scale-105 shadow-lg">
          <ChevronLeft className="h-6 w-6" />
        </div>
      </Link>
    </div>
  );
}
