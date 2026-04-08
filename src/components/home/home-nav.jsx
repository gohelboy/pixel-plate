import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HomeNav({ user, isLoading }) {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-5xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-orange-100 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-none transition-all duration-300 hover:shadow-lg hover:bg-white/90 dark:hover:bg-zinc-900/90">
        <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center group">
            <BrandLogo size={36} className="rounded-full" priority />
            <span className="text-lg font-bold tracking-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
              Digithela
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B6B6B] dark:text-[#A3A3A3]">
            <Link
              href="#how-it-works"
              className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
              How it Works
            </Link>
            <Link
              href="#features"
              className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/shops"
              className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
            >
              Browse Shops
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {!isLoading &&
              (user ? (
                <Link href="/dashboard">
                  <Button
                    size="sm"
                    className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md px-6 font-medium transition-all hover:scale-105"
                  >
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login" className="hidden sm:inline-block">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-[#2C2C2C] dark:text-[#FAF8F3] hover:text-orange-600 font-medium rounded-full px-5"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button
                      size="sm"
                      className="rounded-full bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-lg px-6 font-medium transition-all hover:scale-105"
                    >
                      Get Started
                    </Button>
                  </Link>
                </>
              ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
