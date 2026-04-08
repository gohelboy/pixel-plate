"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { buttonVariants } from "@/components/ui/button";
import { FOOTER_COLUMNS } from "@/lib/home/footer-links";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Copy, Sparkles } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

function getSiteUrl() {
  if (typeof window !== "undefined") return window.location.origin;
  return process.env.NEXT_PUBLIC_APP_URL || "https://digithela.vercel.app";
}

export function HomeFooter() {
  const copySiteUrl = () => {
    const url = getSiteUrl();
    navigator.clipboard.writeText(url).then(
      () => toast.success("Link copied to clipboard"),
      () => toast.error("Could not copy"),
    );
  };

  return (
    <footer
      className="relative border-t border-orange-200/30 bg-linear-to-b from-[#FFFDF9] via-white to-zinc-50/80 dark:border-orange-900/15 dark:from-zinc-950 dark:via-zinc-950 dark:to-[#0A0A0A]"
      role="contentinfo"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-orange-400/25 to-transparent dark:via-orange-500/20"
        aria-hidden
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Brand + CTAs */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF9] dark:focus-visible:ring-offset-zinc-950"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-orange-100 to-orange-50 shadow-sm ring-1 ring-orange-200/60 transition-transform group-hover:scale-[1.02] dark:from-orange-950/50 dark:to-zinc-900 dark:ring-orange-900/40">
                <BrandLogo size={40} className="rounded-xl" />
              </span>
              <span className="text-2xl font-bold tracking-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
                Digithela
              </span>
            </Link>

            <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              AI-powered visual catalogs for modern businesses. Publish a
              polished storefront you can share in one link—built for retail,
              hospitality, and services.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 rounded-full border-0 bg-orange-500 px-6 text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600 hover:shadow-lg",
                )}
              >
                <span className="inline-flex items-center gap-1.5">
                  Get started
                  <ArrowUpRight className="h-4 w-4 opacity-90" aria-hidden />
                </span>
              </Link>
              <Link
                href="/pricing"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 rounded-full border-zinc-200 bg-white/80 text-[#2C2C2C] backdrop-blur-sm hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-[#FAF8F3] dark:hover:bg-zinc-800",
                )}
              >
                View pricing
              </Link>
            </div>

            <div className="mt-10 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-700 dark:text-orange-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                Share your catalog
              </span>
              <button
                type="button"
                onClick={copySiteUrl}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-600 shadow-sm transition hover:border-orange-200 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-orange-900/50 dark:hover:text-orange-400"
                aria-label="Copy site URL to clipboard"
              >
                <Copy className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
                Copy site link
              </button>
            </div>
          </div>

          {/* Link columns */}
          <nav
            className="grid grid-cols-2 gap-10 sm:gap-12 lg:col-span-7 lg:grid-cols-2 lg:justify-end"
            aria-label="Footer"
          >
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
                  {col.title}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center text-[15px] font-medium text-zinc-600 transition-colors hover:text-orange-600 dark:text-zinc-400 dark:hover:text-orange-400"
                      >
                        <span className="border-b border-transparent pb-0.5 transition-[border-color] group-hover:border-orange-500/40">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-6 border-t border-zinc-200/80 py-8 dark:border-zinc-800/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-sm text-zinc-500 dark:text-zinc-500 sm:text-left">
            &copy; {new Date().getFullYear()}{" "}
            <Link
              href="/"
              className="font-medium text-zinc-700 transition-colors hover:text-orange-600 dark:text-zinc-300 dark:hover:text-orange-400"
            >
              Digithela
            </Link>
            . All rights reserved.
          </p>

          <a
            href="https://dwarkesh.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center text-sm font-medium text-zinc-600 transition-colors hover:text-orange-600 sm:text-right dark:text-zinc-400 dark:hover:text-orange-400"
          >
            @gohelboy
          </a>
        </div>
      </div>
    </footer>
  );
}
