import { AnimatedSection } from "@/components/home/animated-section";
import { HomeTrustedLogos } from "@/components/home/home-trusted-logos";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  LayoutGrid,
  QrCode,
  Sparkles,
  Store,
  Zap,
} from "lucide-react";
import Link from "next/link";

/**
 * Landing hero: headline, CTAs, and a static “catalog preview” mock for visual credibility.
 * Layout stacks on small screens; two columns from lg.
 */
export function HomeHero({ user, isLoading }) {
  return (
    <section
      className="relative pt-24 pb-14 sm:pt-36 sm:pb-24 lg:pb-28 overflow-x-clip overflow-y-visible"
      aria-labelledby="hero-heading"
    >
      {/* Soft ambient blobs — visible on mobile too, scaled down */}
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[min(100vw,28rem)] h-64 sm:h-80 bg-orange-400/15 dark:bg-orange-500/10 rounded-full blur-3xl -z-10 motion-reduce:blur-none motion-reduce:opacity-30"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-20 w-72 h-72 sm:w-96 sm:h-96 bg-amber-300/10 dark:bg-amber-500/5 rounded-full blur-3xl -z-10 hidden sm:block motion-reduce:opacity-20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-56 h-56 sm:w-64 sm:h-64 bg-orange-300/10 rounded-full blur-3xl -z-10 hidden lg:block"
        aria-hidden
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 lg:items-center max-w-6xl mx-auto min-w-0">
          {/* Copy column */}
          <div className="text-center lg:text-left min-w-0">
            <AnimatedSection delay={0}>
              <p className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md border border-orange-200/50 dark:border-orange-500/25 text-orange-700 dark:text-orange-400 text-xs sm:text-sm font-medium shadow-sm mb-5 sm:mb-6 motion-reduce:animate-none">
                <Sparkles
                  className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 motion-reduce:animate-none animate-pulse"
                  aria-hidden
                />
                <span>Digital catalogs for any business</span>
              </p>

              <h1
                id="hero-heading"
                className="text-[1.65rem] min-[380px]:text-3xl sm:text-5xl md:text-6xl lg:text-[3.5rem] xl:text-7xl font-bold tracking-tight leading-[1.12] sm:leading-[1.08] text-zinc-900 dark:text-zinc-50 mb-5 sm:mb-6 text-balance px-0.5 sm:px-0"
              >
                Turn your list into a{" "}
                <span className="bg-clip-text text-transparent bg-linear-to-r from-orange-500 via-orange-600 to-amber-500 animate-gradient">
                  beautiful storefront
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={120}>
              <p className="text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Upload a menu or price list, add AI-powered visuals, and share
                one link customers can open on any phone—restaurants, clinics,
                retail, and more.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={240}>
              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start items-stretch sm:items-center max-w-lg mx-auto lg:max-w-none lg:mx-0">
                {!isLoading &&
                  (user ? (
                    <>
                      <Link href="/dashboard" className="w-full sm:w-auto min-h-[48px]">
                        <Button
                          size="lg"
                          className="h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-xl w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all"
                        >
                          Go to Dashboard
                          <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                        </Button>
                      </Link>
                      <Link href="/shops" className="w-full sm:w-auto min-h-[48px]">
                        <Button
                          size="lg"
                          variant="outline"
                          className="h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-xl w-full sm:w-auto border-2 border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900"
                        >
                          <Store className="mr-2 h-5 w-5" aria-hidden />
                          Browse shops
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link href="/signup" className="w-full sm:w-auto min-h-[48px]">
                        <Button
                          size="lg"
                          className="h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-xl w-full sm:w-auto bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-orange-600 dark:hover:bg-orange-100 shadow-xl transition-all"
                        >
                          Start for free
                          <ArrowRight className="ml-2 h-5 w-5" aria-hidden />
                        </Button>
                      </Link>
                      <Link href="/shops" className="w-full sm:w-auto min-h-[48px]">
                        <Button
                          size="lg"
                          variant="outline"
                          className="h-12 sm:h-14 px-6 sm:px-8 text-base sm:text-lg rounded-xl w-full sm:w-auto border-2 border-zinc-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-sm"
                        >
                          <Store className="mr-2 h-5 w-5" aria-hidden />
                          Browse shops
                        </Button>
                      </Link>
                      <div className="grid grid-cols-2 gap-2 w-full sm:contents sm:gap-0">
                        <Link
                          href="#how-it-works"
                          className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[48px] px-2 sm:px-4 text-sm sm:text-base font-semibold text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 underline-offset-4 hover:underline rounded-lg active:bg-zinc-100/80 dark:active:bg-zinc-800/80"
                        >
                          How it works
                        </Link>
                        <Link
                          href="/pricing"
                          className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[48px] px-2 sm:px-4 text-sm sm:text-base font-semibold text-zinc-600 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 underline-offset-4 hover:underline rounded-lg active:bg-zinc-100/80 dark:active:bg-zinc-800/80"
                        >
                          View pricing
                        </Link>
                      </div>
                    </>
                  ))}
              </div>
              <p className="mt-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-500 text-center lg:text-left max-w-md mx-auto lg:mx-0 lg:max-w-none leading-relaxed">
                Free tier includes a public link and directory listing. Pro adds
                AI, themes, and analytics.
              </p>
            </AnimatedSection>
          </div>

          {/* Preview column — decorative mock, not interactive content */}
          <AnimatedSection
            delay={180}
            className="relative mx-auto w-full max-w-md lg:max-w-none min-w-0"
          >
            <div
              className="relative rounded-2xl sm:rounded-3xl border border-zinc-200/80 dark:border-zinc-700/80 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-[0_24px_80px_-12px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_80px_-12px_rgba(0,0,0,0.5)] p-3.5 sm:p-5"
              aria-hidden
            >
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-linear-to-br from-orange-400 to-amber-500 shrink-0" />
                  <div className="min-w-0">
                    <div className="h-2.5 w-24 sm:w-28 rounded-full bg-zinc-200 dark:bg-zinc-700" />
                    <div className="h-2 w-16 sm:w-20 rounded-full bg-zinc-100 dark:bg-zinc-800 mt-1.5" />
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 text-green-700 dark:text-green-400 text-[10px] sm:text-xs font-semibold px-2 py-1 shrink-0">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  Live
                </span>
              </div>

              <div className="space-y-2.5 sm:space-y-3">
                {[
                  { w: "75%", price: "₹249" },
                  { w: "60%", price: "₹180" },
                  { w: "85%", price: "₹320" },
                ].map((row) => (
                  <div
                    key={row.w}
                    className="flex items-center gap-3 rounded-xl bg-zinc-50/80 dark:bg-zinc-800/50 p-2.5 sm:p-3 border border-zinc-100/80 dark:border-zinc-700/50"
                  >
                    <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-lg bg-linear-to-br from-zinc-200 to-zinc-100 dark:from-zinc-700 dark:to-zinc-600 shrink-0" />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div
                        className="h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-600"
                        style={{ width: row.w }}
                      />
                      <div className="h-2 w-2/3 max-w-32 rounded-full bg-zinc-100 dark:bg-zinc-700" />
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-orange-600 dark:text-orange-400 tabular-nums shrink-0">
                      {row.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 sm:mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-3 sm:gap-y-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                  <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                  Grid · List · Showcase
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                  <QrCode className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                  QR-ready
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                  <Zap className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                  Fast on mobile
                </span>
              </div>

              {/* Mobile-only Pro hint (floating card is hidden below sm) */}
              <p className="sm:hidden mt-3 pt-3 border-t border-orange-100/80 dark:border-orange-900/30 text-center text-[11px] font-medium text-orange-700 dark:text-orange-400">
                Pro: AI extraction &amp; premium themes
              </p>
            </div>

            {/* Floating accent card — desktop / tablet */}
            <div className="absolute -bottom-3 -right-2 sm:-right-4 max-w-44 sm:max-w-52 rounded-xl border border-orange-200/60 dark:border-orange-900/40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md shadow-lg px-3 py-2.5 sm:px-4 sm:py-3 hidden sm:block">
              <p className="text-[10px] sm:text-xs font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                Pro
              </p>
              <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                AI extraction &amp; premium themes
              </p>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={400}>
          <div className="mt-12 sm:mt-20 lg:mt-24 max-w-4xl mx-auto w-full min-w-0 px-0">
            <HomeTrustedLogos />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
