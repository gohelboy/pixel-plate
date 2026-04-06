import { BrandLogo } from "@/components/brand/brand-logo";
import { FOOTER_COLUMNS } from "@/lib/home/footer-links";
import { Share2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const SOCIAL_PLACEHOLDER_COUNT = 1;

export function HomeFooter() {
  return (
    <footer className="bg-white dark:bg-zinc-950 pt-20 pb-10 border-t border-zinc-100 dark:border-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center mb-6">
              <BrandLogo size={46} />
              <span className="text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                Digithela
              </span>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mb-6">
              The world&apos;s first AI-powered visual menu platform. We help
              restaurants sell more by showing food at its best.
            </p>
            <div className="flex gap-4">
              {Array.from({ length: SOCIAL_PLACEHOLDER_COUNT }, (_, i) => (
                <div
                  key={`social-${i}`}
                  className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-orange-100 dark:hover:bg-orange-900/30 hover:text-orange-600 transition-colors cursor-pointer"
                >
                  <Share2
                    className="w-4 h-4"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        "https://digithela.vercel.app",
                      );
                      toast.success("Copied to clipboard");
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-bold mb-6 dark:text-white">{col.title}</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400">
                {col.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="hover:text-orange-500 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-zinc-100 dark:border-zinc-900 pt-8 text-center text-zinc-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            <Link href="/" className="hover:text-orange-500 transition-colors">
              Digithela
            </Link>
            . All rights reserved{" "}
            <a
              href="https://dwarkesh.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-orange-500 transition-colors"
            >
              @gohelboy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
