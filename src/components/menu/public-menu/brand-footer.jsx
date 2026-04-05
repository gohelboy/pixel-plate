import { BrandLogo } from "@/components/brand/brand-logo";
import Link from "next/link";

export function PublicMenuBrandFooter() {
  return (
    <footer className="mt-20 py-8 text-center relative z-10">
      <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full px-3 py-2 text-xs text-zinc-500 transition-opacity hover:opacity-100 dark:text-zinc-400 opacity-80">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold text-[#2C2C2C] dark:text-[#FAF8F3] hover:underline"
        >
          <BrandLogo size={28} className="rounded-md" />
          Digithela
        </Link>
        <span className="text-zinc-500 dark:text-zinc-400">created by</span>
        <a
          href="https://dwarkesh.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-600 dark:text-orange-400 hover:underline"
        >
          @gohelboy
        </a>
      </div>
    </footer>
  );
}
