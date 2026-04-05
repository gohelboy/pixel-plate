import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function ShopsNav({ user, isLoading }) {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div className="w-full max-w-3xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-orange-100 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-none transition-all duration-300 hover:shadow-lg hover:bg-white/90 dark:hover:bg-zinc-900/90">
        <div className="px-4 py-2.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <BrandLogo size={32} className="rounded-full" priority />
            <span className="text-base font-bold tracking-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
              Digithela
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {!isLoading &&
              (user ? (
                <Link href="/dashboard">
                  <Button
                    size="sm"
                    className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md px-4"
                  >
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="rounded-full text-zinc-600 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-500"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button
                      size="sm"
                      className="rounded-full bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-lg px-4"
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
