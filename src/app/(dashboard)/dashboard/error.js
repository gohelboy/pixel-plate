"use client";

import { AlertTriangle, LayoutDashboard, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardError({ error, reset }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl border border-orange-200/50 bg-white p-7 text-center shadow-md dark:border-orange-900/30 dark:bg-zinc-900">
        <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400">
          <AlertTriangle className="h-5 w-5" aria-hidden />
        </div>
        <h2 className="text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
          Dashboard failed to load
        </h2>
        <p className="mt-2 text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
          Please retry this page. If it continues, return to your dashboard home.
        </p>
        {process.env.NODE_ENV === "development" && error?.message ? (
          <p className="mt-4 rounded-lg bg-zinc-100 px-3 py-2 text-left text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            {error.message}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={reset} className="bg-orange-500 hover:bg-orange-600 text-white">
            <RefreshCcw className="mr-2 h-4 w-4" aria-hidden />
            Retry
          </Button>
          <Link href="/dashboard">
            <Button variant="outline">
              <LayoutDashboard className="mr-2 h-4 w-4" aria-hidden />
              Dashboard home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
