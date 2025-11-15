'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, Home, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FAF8F3] via-orange-50/30 to-[#FAF8F3] dark:from-[#1A1A1A] dark:via-orange-950/10 dark:to-[#1A1A1A] flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
              <Menu className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Pixel Plate</span>
          </Link>
        </div>

        {/* 404 Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-8xl sm:text-9xl font-bold text-orange-500 dark:text-orange-600 leading-none">
              404
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Page Not Found
            </h2>
            <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-md mx-auto">
              Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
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
                className="w-full sm:w-auto border-2 border-[#2C2C2C] dark:border-[#FAF8F3] text-[#2C2C2C] dark:text-[#FAF8F3] hover:bg-[#2C2C2C] hover:text-[#FAF8F3] dark:hover:bg-[#FAF8F3] dark:hover:text-[#2C2C2C]"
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
  )
}

