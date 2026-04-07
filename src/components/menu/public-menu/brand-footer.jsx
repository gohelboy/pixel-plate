import { BrandLogo } from "@/components/brand/brand-logo";
import Link from "next/link";

export function PublicMenuBrandFooter() {
  return (
    <footer className="mt-20 py-8 text-center relative z-10">
      <div className="container mx-auto px-4 text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
          <BrandLogo size={32} />
          <span className="font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
            Digithela
          </span>
        </Link>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="hover:text-orange-500 transition-colors">
            Digithela
          </Link>
          . All rights reserved{" "}
          <a
            href="https://dwarkesh.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-500 transition-colors font-bold"
          >
            @gohelboy
          </a>
        </p>
      </div>
    </footer>
  );
}
