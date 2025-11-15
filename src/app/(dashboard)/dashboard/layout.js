'use client'

import { useState, useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { 
  LogOut, 
  Home, 
  Store, 
  Upload, 
  Menu as MenuIcon, 
  X, 
  QrCode,
  ChevronLeft,
  ChevronRight,
  User,
  Sparkles
} from 'lucide-react'

export default function DashboardLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  // Load sidebar state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem('sidebarCollapsed')
    if (savedState !== null) {
      setIsSidebarCollapsed(JSON.parse(savedState))
    }
  }, [])

  // Save sidebar state to localStorage
  const toggleSidebar = () => {
    const newState = !isSidebarCollapsed
    setIsSidebarCollapsed(newState)
    localStorage.setItem('sidebarCollapsed', JSON.stringify(newState))
  }

  useEffect(() => {
    async function checkUser() {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      } else {
        setUser(user)
        setLoading(false)
      }
    }
    checkUser()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#FAF8F3] dark:bg-[#1A1A1A]">
        <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">Loading...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#1A1A1A]">
      {/* Mobile Header */}
      <div className="lg:hidden border-b border-orange-200/50 dark:border-orange-900/30 bg-white dark:bg-zinc-900 sticky top-0 z-50">
        <div className="flex items-center justify-between p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <MenuIcon className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Pixel Plate</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity" 
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div 
            className="w-72 h-full bg-white dark:bg-zinc-900 border-r border-orange-200/50 dark:border-orange-900/30 shadow-xl flex flex-col animate-in slide-in-from-left duration-300" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Header */}
            <div className="p-4 border-b border-orange-200/50 dark:border-orange-900/30">
              <div className="flex items-center justify-between mb-4">
                <Link href="/dashboard" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-[#2C2C2C] dark:text-[#FAF8F3] leading-tight">Pixel Plate</h1>
                    <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Menu Manager</p>
                  </div>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="h-8 w-8"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              <MobileNavLink
                href="/dashboard"
                icon={Home}
                label="Dashboard"
                isActive={pathname === '/dashboard'}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink
                href="/dashboard/shop"
                icon={Store}
                label="My Shop"
                isActive={pathname === '/dashboard/shop'}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink
                href="/dashboard/menu"
                icon={MenuIcon}
                label="Menus"
                isActive={pathname === '/dashboard/menu' || pathname.startsWith('/dashboard/menu/')}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink
                href="/dashboard/menu/upload"
                icon={Upload}
                label="Upload Menu"
                isActive={pathname === '/dashboard/menu/upload'}
                onClick={() => setIsMobileMenuOpen(false)}
              />
              <MobileNavLink
                href="/dashboard/qr"
                icon={QrCode}
                label="QR Code"
                isActive={pathname === '/dashboard/qr'}
                onClick={() => setIsMobileMenuOpen(false)}
              />
            </nav>

            {/* Mobile User Section */}
            <div className="p-3 border-t border-orange-200/50 dark:border-orange-900/30 space-y-2">
              {user && (
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-50 dark:bg-orange-950/30 mb-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3] truncate">
                      {user.email?.split('@')[0] || 'User'}
                    </p>
                    <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] truncate">
                      {user.email || ''}
                    </p>
                  </div>
                </div>
              )}
              <form action="/api/auth/logout" method="post">
                <Button
                  type="submit"
                  variant="ghost"
                  className="w-full justify-start text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-700 dark:hover:text-red-300"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className={`hidden lg:flex border-r border-orange-200/50 dark:border-orange-900/30 bg-white dark:bg-zinc-900 min-h-screen flex-col transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        }`}>
          {/* Sidebar Header */}
          <div className={`p-4 border-b border-orange-200/50 dark:border-orange-900/30 ${isSidebarCollapsed ? 'px-3' : ''}`}>
            <div className="flex items-center justify-between mb-6">
              {!isSidebarCollapsed && (
                <Link href="/dashboard" className="flex items-center gap-2 group">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-[#2C2C2C] dark:text-[#FAF8F3] leading-tight">Pixel Plate</h1>
                    <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Menu Manager</p>
                  </div>
                </Link>
              )}
              {isSidebarCollapsed && (
                <Link href="/dashboard" className="flex items-center justify-center">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center hover:scale-105 transition-transform">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                </Link>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="h-8 w-8 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            <NavLink
              href="/dashboard"
              icon={Home}
              label="Dashboard"
              isActive={pathname === '/dashboard'}
              isCollapsed={isSidebarCollapsed}
            />
            <NavLink
              href="/dashboard/shop"
              icon={Store}
              label="My Shop"
              isActive={pathname === '/dashboard/shop'}
              isCollapsed={isSidebarCollapsed}
            />
            <NavLink
              href="/dashboard/menu"
              icon={MenuIcon}
              label="Menus"
              isActive={pathname === '/dashboard/menu' || pathname.startsWith('/dashboard/menu/')}
              isCollapsed={isSidebarCollapsed}
            />
            <NavLink
              href="/dashboard/menu/upload"
              icon={Upload}
              label="Upload Menu"
              isActive={pathname === '/dashboard/menu/upload'}
              isCollapsed={isSidebarCollapsed}
            />
            <NavLink
              href="/dashboard/qr"
              icon={QrCode}
              label="QR Code"
              isActive={pathname === '/dashboard/qr'}
              isCollapsed={isSidebarCollapsed}
            />
          </nav>

          {/* User Section */}
          <div className="p-3 border-t border-orange-200/50 dark:border-orange-900/30 space-y-2">
            {user && !isSidebarCollapsed && (
              <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-50 dark:bg-orange-950/30 mb-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#2C2C2C] dark:text-[#FAF8F3] truncate">
                    {user.email?.split('@')[0] || 'User'}
                  </p>
                  <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] truncate">
                    {user.email || ''}
                  </p>
                </div>
              </div>
            )}
            {user && isSidebarCollapsed && (
              <div className="flex items-center justify-center mb-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
              </div>
            )}
            <form action="/api/auth/logout" method="post">
              <Button
                type="submit"
                variant="ghost"
                className={`w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-700 dark:hover:text-red-300 ${
                  isSidebarCollapsed ? 'justify-center px-0' : 'justify-start'
                }`}
                title={isSidebarCollapsed ? 'Sign Out' : ''}
              >
                <LogOut className={`h-4 w-4 ${isSidebarCollapsed ? '' : 'mr-2'}`} />
                {!isSidebarCollapsed && 'Sign Out'}
              </Button>
            </form>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full lg:w-auto p-4 sm:p-6 lg:p-8 transition-all duration-300">
          {children}
        </main>
      </div>
    </div>
  )
}

// NavLink Component for better organization
function NavLink({ href, icon: Icon, label, isActive, isCollapsed }) {
  return (
    <Link href={href}>
      <Button
        variant="ghost"
        className={`w-full transition-all duration-200 ${
          isCollapsed ? 'justify-center px-0 h-10' : 'justify-start px-3 h-10'
        } ${
          isActive
            ? 'bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-500 font-medium shadow-sm'
            : 'text-[#4A4A4A] dark:text-[#D4D4D4] hover:bg-orange-50 dark:hover:bg-orange-950/20 hover:text-orange-600 dark:hover:text-orange-500'
        }`}
        title={isCollapsed ? label : ''}
      >
        <Icon className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
        {!isCollapsed && <span className="text-sm">{label}</span>}
      </Button>
    </Link>
  )
}

// Mobile NavLink Component
function MobileNavLink({ href, icon: Icon, label, isActive, onClick }) {
  return (
    <Link href={href} onClick={onClick}>
      <Button
        variant="ghost"
        className={`w-full justify-start px-3 h-11 transition-all duration-200 ${
          isActive
            ? 'bg-orange-100 dark:bg-orange-950/30 text-orange-600 dark:text-orange-500 font-medium shadow-sm'
            : 'text-[#4A4A4A] dark:text-[#D4D4D4] hover:bg-orange-50 dark:hover:bg-orange-950/20 hover:text-orange-600 dark:hover:text-orange-500'
        }`}
      >
        <Icon className="mr-3 h-5 w-5" />
        <span className="text-sm">{label}</span>
      </Button>
    </Link>
  )
}
