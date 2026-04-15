import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function PublicMenuHeroBanner({ shopName, bannerUrl, accentColor }) {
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
          className="w-full h-full"
          style={{
            background: `linear-gradient(135deg, var(--hero-fallback-from) 0%, var(--hero-fallback-to) 100%)`,
          }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
      />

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
