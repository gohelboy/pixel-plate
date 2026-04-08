"use client";

import { AlertCircle, Home, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({ error, reset }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-orange-200/50 bg-white/90 p-8 text-center shadow-lg dark:border-orange-900/30 dark:bg-zinc-900/80">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400">
          <AlertCircle className="h-6 w-6" aria-hidden />
        </div>
        <h1 className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
          We hit an unexpected error. Please retry, or return to the home page.
        </p>
        {process.env.NODE_ENV === "development" && error?.message ? (
          <p className="mt-4 rounded-lg bg-zinc-100 px-3 py-2 text-left text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {error.message}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={reset} className="bg-orange-500 hover:bg-orange-600 text-white">
            <RefreshCcw className="mr-2 h-4 w-4" aria-hidden />
            Try again
          </Button>
          <Link href="/">
            <Button variant="outline">
              <Home className="mr-2 h-4 w-4" aria-hidden />
              Go home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
