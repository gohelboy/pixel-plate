'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Loader2, Utensils, MapPin, Phone, Search, X } from 'lucide-react'
import { formatPrice } from '@/lib/currency'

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

// Animated menu item card
function MenuItemCard({ item, index, currency }) {
  const [ref, isVisible] = useIntersectionObserver()
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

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
      <Card className="group overflow-hidden bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-xl transition-all duration-300 cursor-pointer h-full flex flex-col">
        <div className="relative w-full h-48 sm:h-56 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          {item.image_url && !imageError ? (
            <>
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-zinc-100 dark:bg-zinc-800">
                  <Loader2 className="h-8 w-8 animate-spin text-orange-400" />
                </div>
              )}
              <img
                src={item.image_url}
                alt={item.name}
                className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                loading="lazy"
              />
            </>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center">
              <Utensils className="h-16 w-16 text-orange-400 dark:text-orange-500" />
            </div>
          )}
          {item.price && (
            <div className="absolute top-3 right-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
              <span className="text-lg font-bold text-orange-600 dark:text-orange-500">
                {formatPrice(item.price, currency)}
              </span>
            </div>
          )}
        </div>
        <div className="p-4 sm:p-6 flex-1 flex flex-col">
          <h3 className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] line-clamp-3 flex-1">
              {item.description}
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}

export default function PublicMenuPage() {
  const params = useParams()
  const slug = params.slug
  const [shop, setShop] = useState(null)
  const [menus, setMenus] = useState([])
  const [menuItems, setMenuItems] = useState([])
  const [filteredItems, setFilteredItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const supabase = createClient()

  useEffect(() => {
    if (slug) {
      loadMenuData()
    }
  }, [slug])

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredItems(menuItems)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = menuItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
      )
      setFilteredItems(filtered)
    }
  }, [searchQuery, menuItems])

  const loadMenuData = async () => {
    try {
      // Get shop by slug
      const { data: shopData, error: shopError } = await supabase
        .from('shops')
        .select('*')
        .eq('slug', slug)
        .single()

      if (shopError || !shopData) {
        setError('Shop not found')
        setLoading(false)
        return
      }

      setShop(shopData)

      // Get all completed menus for this shop
      const { data: menusData, error: menusError } = await supabase
        .from('menus')
        .select('*')
        .eq('shop_id', shopData.id)
        .eq('status', 'completed')
        .order('created_at', { ascending: false })

      if (menusError) {
        console.error('Error loading menus:', menusError)
        setError('Failed to load menu')
        setLoading(false)
        return
      }

      setMenus(menusData || [])

      // Get all active menu items from all menus
      if (menusData && menusData.length > 0) {
        const menuIds = menusData.map(m => m.id)
        const { data: itemsData, error: itemsError } = await supabase
          .from('menu_items')
          .select('*')
          .in('menu_id', menuIds)
          .eq('is_active', true)
          .order('display_order', { ascending: true })

        if (itemsError) {
          console.error('Error loading menu items:', itemsError)
        } else {
          setMenuItems(itemsData || [])
          setFilteredItems(itemsData || [])
        }
      }
    } catch (err) {
      console.error('Error:', err)
      setError('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FAF8F3] to-[#FFF8F0] dark:from-[#1A1A1A] dark:via-[#2C2C2C] dark:to-[#1A1A1A] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4] text-lg">Loading menu...</p>
        </div>
      </div>
    )
  }

  if (error || !shop) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FAF8F3] to-[#FFF8F0] dark:from-[#1A1A1A] dark:via-[#2C2C2C] dark:to-[#1A1A1A] flex items-center justify-center p-4">
        <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 max-w-md">
          <Utensils className="h-16 w-16 mx-auto mb-4 text-orange-500" />
          <h1 className="text-2xl sm:text-3xl font-bold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">Menu Not Found</h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
            {error || 'This menu is not available'}
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8F0] via-[#FAF8F3] to-[#FFF8F0] dark:from-[#1A1A1A] dark:via-[#2C2C2C] dark:to-[#1A1A1A]">
      {/* Banner */}
      {shop.banner_url && (
        <div className="w-full h-32 sm:h-40 lg:h-48 overflow-hidden relative">
          <img
            src={shop.banner_url}
            alt={`${shop.name} banner`}
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      )}

      {/* Compact Header */}
      <div className={`border-b border-orange-200/50 dark:border-orange-900/30 sticky top-0 z-10 backdrop-blur-sm bg-white/95 dark:bg-zinc-900/95 shadow-sm ${shop.banner_url ? '' : 'pt-4'}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 py-3 sm:py-4">
            {/* Logo and Name */}
            <div className="flex items-center justify-center gap-3 flex-1 min-w-0 w-full sm:w-auto">
              {shop.image_url && (
                <div className={`relative rounded-full overflow-hidden border-2 border-white dark:border-zinc-900 shadow-lg transition-transform hover:scale-105 shrink-0 self-center w-12 h-12 sm:w-14 sm:h-14`}>
                  <img
                    src={shop.image_url}
                    alt={shop.name}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1 flex flex-col justify-center">
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] truncate leading-tight">
                  {shop.name}
                </h1>
                {shop.description && (
                  <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] line-clamp-1 mt-0.5 truncate">
                    {shop.description}
                  </p>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {shop.address && (
                <div className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-950/50 transition-colors">
                  <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-500 shrink-0" />
                  <span className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] hidden sm:inline truncate max-w-[120px]">
                    {shop.address}
                  </span>
                </div>
              )}
              {shop.phone && (
                <a
                  href={`tel:${shop.phone}`}
                  className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900/50 hover:bg-orange-100 dark:hover:bg-orange-950/50 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-orange-500 shrink-0" />
                  <span className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                    {shop.phone}
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {menuItems.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 animate-fade-in-up">
            <Utensils className="h-16 w-16 mx-auto mb-4 text-orange-500" />
            <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Menu Items</h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
              Menu items will appear here once they are added.
            </p>
          </Card>
        ) : (
          <>
            {/* Search Bar and Menu Header - Combined */}
            <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">Menu</h2>
                <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                  {searchQuery ? (
                    <>
                      {filteredItems.length} {filteredItems.length === 1 ? 'result' : 'results'} found
                    </>
                  ) : (
                    <>
                      {menuItems.length} {menuItems.length === 1 ? 'item' : 'items'}
                    </>
                  )}
                </p>
              </div>
              {menuItems.length > 3 && (
                <div className="w-full sm:w-auto sm:min-w-[280px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#4A4A4A] dark:text-[#D4D4D4]" />
                    <Input
                      type="text"
                      placeholder="Search items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-9 h-10 text-sm text-[#2C2C2C] dark:text-[#FAF8F3] bg-white dark:bg-zinc-900 border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                      >
                        <X className="h-3.5 w-3.5 text-[#4A4A4A] dark:text-[#D4D4D4]" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Menu Items Grid */}
            {filteredItems.length === 0 ? (
              <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
                <Search className="h-12 w-12 mx-auto mb-4 text-orange-400" />
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No results found</h3>
                <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-4">
                  Try a different search term
                </p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-sm text-orange-600 dark:text-orange-500 hover:underline"
                >
                  Clear search
                </button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {filteredItems.map((item, index) => (
                  <MenuItemCard key={item.id} item={item} index={index} currency={shop?.currency} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 sm:mt-20 py-8 sm:py-12 border-t border-orange-200/50 dark:border-orange-900/30 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
            Powered by <span className="font-semibold text-orange-600 dark:text-orange-500">Pixel Plate</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
