"use client";

import { ArrowLeft, Home, Search } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] relative overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-orange-400/20 blur-[100px] dark:bg-orange-900/20"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-orange-100 transition-transform group-hover:scale-110 dark:bg-zinc-900 dark:ring-orange-900/40">
              <BrandLogo size={48} className="rounded-lg" priority />
            </span>
            <span className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Digithela
            </span>
          </Link>
        </div>

        {/* 404 Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-8xl sm:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 leading-none select-none">
              404
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Page Not Found
            </h2>
            <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-md mx-auto">
              Oops! The page you're looking for doesn't exist. It might have
              been moved or deleted.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-md hover:shadow-lg group"
              >
                <Home className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Go Home
              </Button>
            </Link>
            <Link href="/shops">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-[#2C2C2C] dark:border-[#FAF8F3] text-[#2C2C2C] dark:text-[#FAF8F3] hover:bg-[#2C2C2C] hover:text-[#FAF8F3] dark:hover:bg-[#FAF8F3] dark:hover:text-[#2C2C2C] bg-transparent"
              >
                <Search className="mr-2 h-4 w-4" />
                Browse Shops
              </Button>
            </Link>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => window.history.back()}
              className="w-full sm:w-auto text-[#4A4A4A] dark:text-[#D4D4D4] hover:text-orange-600 dark:hover:text-orange-500"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Go Back
            </Button>
          </div>

          {/* Helpful Links */}
          <div className="pt-8 border-t border-orange-200/50 dark:border-orange-900/30">
            <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] mb-4">
              You might be looking for:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/"
                className="text-sm text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/shops"
                className="text-sm text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
              >
                Browse Shops
              </Link>
              <Link
                href="/login"
                className="text-sm text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="text-sm text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
