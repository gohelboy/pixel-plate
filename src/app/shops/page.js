'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Loader2, Search, Utensils, MapPin, Phone, X, Store, Menu } from 'lucide-react'

// Intersection Observer hook for animations
function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (prefersReducedMotion) {
      setIsIntersecting(true)
      setHasIntersected(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true)
            setHasIntersected(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options,
      }
    )

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return [ref, isIntersecting || hasIntersected]
}

// Shop Card Component - Modern UX Design
function ShopCard({ shop, index }) {
  const [ref, isVisible] = useIntersectionObserver()
  const router = useRouter()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <Card
        className="group overflow-hidden bg-white dark:bg-zinc-900 p-0 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-400 dark:hover:border-orange-600 hover:shadow-2xl transition-all duration-300 cursor-pointer h-full flex flex-col transform hover:-translate-y-1"
        onClick={() => router.push(`/menu/${shop.slug}`)}
      >
        {/* Image Section - Modern Hero Image Style */}
        <div className="relative w-full h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30">
          {shop.banner_url ? (
            <>
              <img
                src={shop.banner_url}
                alt={`${shop.name} banner`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </>
          ) : shop.image_url ? (
            <div className="w-full h-full flex items-center justify-center p-8">
              <div className="relative rounded-2xl overflow-hidden border-4 border-white dark:border-zinc-900 shadow-2xl w-32 h-32 sm:w-40 sm:h-40 transition-transform duration-300 group-hover:scale-105">
                <img
                  src={shop.image_url}
                  alt={shop.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Store className="h-20 w-20 text-orange-400 dark:text-orange-500" />
            </div>
          )}
          
          {/* Logo Badge - Floating on Image */}
          {shop.image_url && shop.banner_url && (
            <div className="absolute bottom-4 left-4">
              <div className="relative rounded-full overflow-hidden border-[3px] border-white dark:border-zinc-900 shadow-xl w-16 h-16 sm:w-20 sm:h-20 ring-2 ring-orange-200/50 dark:ring-orange-900/50">
                <img
                  src={shop.image_url}
                  alt={shop.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          )}

          {/* Items Count Badge */}
          {shop.items_count > 0 && (
            <div className="absolute top-3 right-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg border border-orange-200/50 dark:border-orange-900/50">
              <div className="flex items-center gap-1.5">
                <Utensils className="h-3.5 w-3.5 text-orange-600 dark:text-orange-500" />
                <span className="text-xs font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  {shop.items_count}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Content Section - Clean & Spacious */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col">
          {/* Shop Name - Prominent */}
          <h3 className="text-xl sm:text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors line-clamp-1">
            {shop.name}
          </h3>
          
          {/* Description - Subtle */}
          {shop.description && (
            <p className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] line-clamp-2 mb-4 flex-1 leading-relaxed">
              {shop.description}
            </p>
          )}
          
          {/* Info Pills - Modern Badge Style */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {shop.address && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 dark:bg-orange-950/30 rounded-full border border-orange-200/50 dark:border-orange-900/50">
                <MapPin className="h-3.5 w-3.5 text-orange-600 dark:text-orange-500 shrink-0" />
                <span className="text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4] truncate max-w-[140px]">
                  {shop.address}
                </span>
              </div>
            )}
            {shop.phone && (
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 dark:bg-orange-950/30 rounded-full border border-orange-200/50 dark:border-orange-900/50">
                <Phone className="h-3.5 w-3.5 text-orange-600 dark:text-orange-500 shrink-0" />
                <span className="text-xs font-medium text-[#4A4A4A] dark:text-[#D4D4D4]">
                  {shop.phone}
                </span>
              </div>
            )}
          </div>

          {/* CTA Button - Modern & Clear */}
          <div className="mt-auto pt-4 border-t border-orange-200/50 dark:border-orange-900/30">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-500 group-hover:text-orange-700 dark:group-hover:text-orange-400 transition-colors">
                View Menu
              </span>
              <div className="w-8 h-8 rounded-full bg-orange-100 dark:bg-orange-950/30 flex items-center justify-center group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50 transition-colors">
                <svg
                  className="w-4 h-4 text-orange-600 dark:text-orange-500 transform group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default function ShopsPage() {
  const [shops, setShops] = useState([])
  const [filteredShops, setFilteredShops] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const supabase = createClient()

  useEffect(() => {
    loadShops()
  }, [])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredShops(shops)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = shops.filter(
        (shop) =>
          shop.name.toLowerCase().includes(query) ||
          shop.description?.toLowerCase().includes(query) ||
          shop.address?.toLowerCase().includes(query)
      )
      setFilteredShops(filtered)
    }
  }, [searchQuery, shops])

  const loadShops = async () => {
    try {
      // Fetch shops
      const { data: shopsData, error } = await supabase
        .from('shops')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading shops:', error)
        setLoading(false)
        return
      }

      if (!shopsData || shopsData.length === 0) {
        setShops([])
        setFilteredShops([])
        setLoading(false)
        return
      }

      // Fetch item counts efficiently
      // We need to get all menus for these shops, then all items for those menus
      const shopIds = shopsData.map(s => s.id)
      
      // 1. Get completed menus for all shops
      const { data: menus } = await supabase
        .from('menus')
        .select('id, shop_id')
        .in('shop_id', shopIds)
        .eq('status', 'completed')

      let shopsWithCounts = shopsData

      if (menus && menus.length > 0) {
        const menuIds = menus.map(m => m.id)
        
        // 2. Get active items count grouped by menu_id
        // Since Supabase JS client doesn't support complex GROUP BY with count easily in one go without RPC,
        // we fetch the items with just menu_id to count them in JS (efficient enough for < 10k items)
        // Alternatively, we could use a .rpc() call if we had a SQL function
        
        const { data: items } = await supabase
          .from('menu_items')
          .select('menu_id')
          .in('menu_id', menuIds)
          .eq('is_active', true)

        // 3. Aggregate counts
        const menuCounts = {} // menu_id -> count
        items?.forEach(item => {
          menuCounts[item.menu_id] = (menuCounts[item.menu_id] || 0) + 1
        })

        const shopCounts = {} // shop_id -> total count
        menus.forEach(menu => {
          const count = menuCounts[menu.id] || 0
          shopCounts[menu.shop_id] = (shopCounts[menu.shop_id] || 0) + count
        })

        // 4. Merge counts into shops
        shopsWithCounts = shopsData.map(shop => ({
          ...shop,
          items_count: shopCounts[shop.id] || 0
        }))
      } else {
        shopsWithCounts = shopsData.map(shop => ({ ...shop, items_count: 0 }))
      }

      setShops(shopsWithCounts)
      setFilteredShops(shopsWithCounts)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FAF8F3] to-[#FFF8F0] dark:from-[#1A1A1A] dark:via-[#2C2C2C] dark:to-[#1A1A1A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4] text-lg">Loading shops...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FAF8F3] to-[#FFF8F0] dark:from-[#1A1A1A] dark:via-[#2C2C2C] dark:to-[#1A1A1A]">
      {/* Navigation Bar with Branding */}
      <nav className="border-b border-orange-200/50 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-md">
                <Menu className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">pexelplate</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/login">
                <button className="hidden sm:inline-flex text-sm text-[#2C2C2C] dark:text-[#FAF8F3] hover:text-orange-600 dark:hover:text-orange-500 px-3 py-1.5 rounded-md hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/signup">
                <button className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-1.5 rounded-md shadow-md transition-colors">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header - Optimized Layout */}
      <div className="border-b border-orange-200/50 dark:border-orange-900/30 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm sticky top-[57px] sm:top-[65px] z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Title Section - Left Side */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shrink-0">
                <Store className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] leading-tight truncate">
                  Explore Restaurants
                </h1>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-0.5 hidden sm:block">
                  Find your next favorite meal
                </p>
              </div>
            </div>

            {/* Search Bar - Right Side */}
            <div className="flex-1 lg:max-w-md xl:max-w-lg">
              <div className="relative">
                <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-[#6B6B6B] dark:text-[#A3A3A3]" />
                <Input
                  type="text"
                  placeholder="Search restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 sm:pl-12 pr-10 sm:pr-12 h-11 sm:h-12 text-sm text-[#2C2C2C] dark:text-[#FAF8F3] bg-white dark:bg-zinc-900 border-2 border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500 shadow-sm hover:shadow-md transition-shadow rounded-xl"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 p-1.5 hover:bg-orange-50 dark:hover:bg-orange-950/30 rounded-lg transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#4A4A4A] dark:text-[#D4D4D4]" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1.5 ml-1">
                  {filteredShops.length} {filteredShops.length === 1 ? 'result' : 'results'} found
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Shops Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {filteredShops.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
            {searchQuery ? (
              <>
                <Search className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No shops found</h3>
                <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-4">
                  Try a different search term
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-sm text-orange-600 dark:text-orange-500 hover:underline"
                >
                  Clear search
                </button>
              </>
            ) : (
              <>
                <Store className="h-16 w-16 mx-auto mb-4 text-orange-500" />
                <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Shops Available</h2>
                <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
                  No restaurants have been added yet.
                </p>
              </>
            )}
          </Card>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
                {searchQuery ? (
                  <>
                    {filteredShops.length} {filteredShops.length === 1 ? 'shop' : 'shops'} found
                  </>
                ) : (
                  <>
                    {shops.length} {shops.length === 1 ? 'shop' : 'shops'} available
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredShops.map((shop, index) => (
                <ShopCard key={shop.id} shop={shop} index={index} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 sm:mt-20 py-8 sm:py-12 border-t border-orange-200/50 dark:border-orange-900/30 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Brand Section */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-md">
                <Menu className="h-4 w-4 text-white" />
              </div>
              <div className="text-left">
                <div className="text-base font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">pexelplate</div>
                <div className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Visual Menu Platform</div>
              </div>
            </Link>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
              <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                Home
              </Link>
              <Link href="/shops" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                Restaurants
              </Link>
              <Link href="/signup" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">
                Get Started
              </Link>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-orange-200/50 dark:border-orange-900/30 text-center">
            <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">
              © {new Date().getFullYear()} pexelplate. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
