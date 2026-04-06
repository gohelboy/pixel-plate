import { AnimatedSection } from "@/components/home/animated-section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Store } from "lucide-react";
import Link from "next/link";

const TRUSTED_PLACEHOLDER_COUNT = 5;

export function HomeHero({ user, isLoading }) {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <AnimatedSection delay={0}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md border border-orange-200/60 dark:border-orange-500/20 text-orange-700 dark:text-orange-400 text-sm font-medium shadow-sm mb-4 hover:scale-105 transition-transform cursor-default">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>AI imagery & branded storefronts</span>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] text-[#2C2C2C] dark:text-[#FAF8F3] mb-6">
              Text catalogs, <br className="hidden sm:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 animate-gradient">
                reborn as visuals.
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <p className="text-xl sm:text-2xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed font-light">
              Upload your list, generate on-brand AI imagery, and publish a
              polished storefront you can share in one link—built for
              hospitality, retail, services, and more.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center items-stretch sm:items-center pt-8 max-w-2xl mx-auto sm:max-w-none">
              {!isLoading &&
                (user ? (
                  <>
                    <Link href="/dashboard" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        className="h-14 px-8 text-lg rounded-full w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        Go to Dashboard
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/shops" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-2 border-[#2C2C2C]/10 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-all"
                      >
                        <Store className="mr-2 h-5 w-5" />
                        Browse shops
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/signup" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        className="h-14 px-8 text-lg rounded-full w-full sm:w-auto bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        Start for Free
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/shops" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-2 border-[#2C2C2C]/10 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-all"
                      >
                        <Store className="mr-2 h-5 w-5" />
                        Browse shops
                      </Button>
                    </Link>
                    <Link href="#how-it-works" className="w-full sm:w-auto">
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-2 border-[#2C2C2C]/10 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-all"
                      >
                        How it works
                      </Button>
                    </Link>
                  </>
                ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={600}>
            <div className="pt-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
              <p className="text-sm font-medium text-[#6B6B6B] dark:text-[#A3A3A3] mb-6 uppercase tracking-wider">
                Trusted by forward-thinking businesses
              </p>
              <div className="flex flex-wrap justify-center gap-8 sm:gap-16 items-center">
                {Array.from({ length: TRUSTED_PLACEHOLDER_COUNT }, (_, i) => (
                  <div
                    key={`trusted-${i}`}
                    className="h-8 w-24 bg-black/10 dark:bg-white/10 rounded animate-pulse"
                  />
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-64 h-64 bg-orange-300/20 rounded-full blur-3xl -z-10 animate-float-delayed hidden lg:block" />
      <div className="absolute top-1/3 right-10 -translate-y-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl -z-10 animate-float hidden lg:block" />
    </section>
  );
}
