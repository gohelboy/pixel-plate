"use client";

import {
  Bell,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  QrCode,
  Search,
  Store,
  Upload,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { createClient } from "@/lib/supabase/client";

export default function DashboardLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Load sidebar state from localStorage
  useEffect(() => {
    const savedState = localStorage.getItem("sidebarCollapsed");
    if (savedState !== null) {
      setIsSidebarCollapsed(JSON.parse(savedState));
    }
  }, []);

  // Save sidebar state to localStorage
  const toggleSidebar = () => {
    const newState = !isSidebarCollapsed;
    setIsSidebarCollapsed(newState);
    localStorage.setItem("sidebarCollapsed", JSON.stringify(newState));
  };

  useEffect(() => {
    async function checkUser() {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      } else {
        setUser(user);
        setLoading(false);
      }
    }
    checkUser();
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent"></div>
      </div>
    );
  }

  const NavItem = ({ href, icon: Icon, label, active, isCollapsed }) => (
    <Link href={href} className="block">
      <div
        className={`
        relative flex items-center ${isCollapsed ? "justify-center px-2" : "gap-3 px-3"} py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group
        ${
          active
            ? "bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
            : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-100"
        }
      `}
      >
        {active && (
          <div
            className={`absolute left-0 h-5 w-1 bg-orange-500 rounded-r-full ${isCollapsed ? "left-0" : "left-0"}`}
          />
        )}
        <Icon
          className={`h-5 w-5 shrink-0 ${active ? "text-orange-600 dark:text-orange-400" : "text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300"}`}
        />
        <span
          className={`truncate transition-all duration-300 ${isCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"}`}
        >
          {label}
        </span>
      </div>
    </Link>
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black flex">
      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-all duration-300 ease-in-out
          ${isSidebarCollapsed ? "w-[80px]" : "w-72"}
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Toggle Button - Absolute Positioned */}
        <button
          type="button"
          onClick={toggleSidebar}
          className="absolute -right-3 top-8 z-50 hidden lg:flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 shadow-sm hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 transition-colors"
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="h-3 w-3" />
          ) : (
            <ChevronLeft className="h-3 w-3" />
          )}
        </button>

        <div className="flex flex-col h-full overflow-hidden">
          {/* Sidebar Header */}
          <div
            className={`h-16 flex items-center border-b border-zinc-100 dark:border-zinc-800 ${isSidebarCollapsed ? "justify-center px-0" : "px-6"}`}
          >
            <Link
              href="/dashboard"
              className="flex items-center gap-2 overflow-hidden"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-orange-100 dark:bg-zinc-900 dark:ring-orange-900/40">
                <BrandLogo size={32} className="rounded-lg" priority />
              </span>
              <span
                className={`text-lg font-bold text-zinc-900 dark:text-white tracking-tight whitespace-nowrap transition-all duration-300 ${isSidebarCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"}`}
              >
                Digithela
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-3 space-y-6">
            <div>
              <div
                className={`px-3 mb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${isSidebarCollapsed ? "opacity-0 h-0 mb-0" : "opacity-100"}`}
              >
                Platform
              </div>
              <div className="space-y-1">
                <NavItem
                  href="/dashboard"
                  icon={LayoutDashboard}
                  label="Overview"
                  active={pathname === "/dashboard"}
                  isCollapsed={isSidebarCollapsed}
                />
                <NavItem
                  href="/dashboard/shop"
                  icon={Store}
                  label="Shop"
                  active={pathname === "/dashboard/shop"}
                  isCollapsed={isSidebarCollapsed}
                />
                <NavItem
                  href="/dashboard/billing"
                  icon={CreditCard}
                  label="Billing"
                  active={pathname === "/dashboard/billing"}
                  isCollapsed={isSidebarCollapsed}
                />
                <NavItem
                  href="/dashboard/menu"
                  icon={MenuIcon}
                  label="Menu"
                  active={
                    pathname.startsWith("/dashboard/menu") &&
                    pathname !== "/dashboard/menu/upload"
                  }
                  isCollapsed={isSidebarCollapsed}
                />
              </div>
            </div>

            <div>
              <div
                className={`px-3 mb-2 text-xs font-semibold text-zinc-400 uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${isSidebarCollapsed ? "opacity-0 h-0 mb-0" : "opacity-100"}`}
              >
                Tools
              </div>
              <div className="space-y-1">
                <NavItem
                  href="/dashboard/menu/upload"
                  icon={Upload}
                  label="Upload Menu"
                  active={pathname === "/dashboard/menu/upload"}
                  isCollapsed={isSidebarCollapsed}
                />
                <NavItem
                  href="/dashboard/qr"
                  icon={QrCode}
                  label="Get QR Code"
                  active={pathname === "/dashboard/qr"}
                  isCollapsed={isSidebarCollapsed}
                />
              </div>
            </div>
          </div>

          {/* User Footer */}
          <div className="p-4 border-t border-zinc-100 dark:border-zinc-800">
            <div
              className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-3"}`}
            >
              <div className="h-9 w-9 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-200 dark:border-zinc-700">
                <User className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
              </div>
              <div
                className={`flex-1 min-w-0 overflow-hidden transition-all duration-300 ${isSidebarCollapsed ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"}`}
              >
                <p className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                  {user?.email?.split("@")[0] || "User"}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                  {user?.email}
                </p>
              </div>
              <form
                action="/api/auth/logout"
                method="post"
                className={`${isSidebarCollapsed ? "hidden" : "block"}`}
              >
                <button
                  type="submit"
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-md text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            </div>
            {isSidebarCollapsed && (
              <form
                action="/api/auth/logout"
                method="post"
                className="mt-4 flex justify-center"
              >
                <button
                  type="submit"
                  className="p-2 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-md text-zinc-400 hover:text-red-500 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 h-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-orange-100 dark:bg-zinc-900 dark:ring-orange-900/40">
            <BrandLogo size={32} className="rounded-lg" priority />
          </span>
          <span className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight">
            Digithela
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          {isMobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <MenuIcon className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <button
          type="button"
          aria-label="Close mobile menu"
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Wrapper — min-w-0 lets the column shrink inside flex so wide pages don’t overflow */}
      <div className="flex min-h-screen min-w-0 flex-1 flex-col pt-16 transition-all duration-300 lg:pt-0">
        {/* Desktop Header */}
        <header className="hidden lg:flex h-16 border-b border-zinc-200 dark:border-zinc-800 items-center justify-between px-6 bg-white dark:bg-zinc-900 sticky top-0 z-30">
          <div className="flex items-center gap-4 text-sm font-medium text-zinc-500">
            <span className="text-zinc-900 dark:text-white">Dashboard</span>
            {pathname !== "/dashboard" && (
              <>
                <span className="text-zinc-300 dark:text-zinc-600">/</span>
                <span className="capitalize text-zinc-600 dark:text-zinc-400">
                  {pathname.split("/").pop()}
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search..."
                className="h-9 w-64 rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 pl-9 pr-4 text-sm outline-none focus:ring-2 focus:ring-orange-500/20 transition-all placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-100"
              />
              <div className="absolute right-2 top-2 flex items-center gap-1">
                <kbd className="text-[10px] font-medium text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded px-1.5 py-0.5 bg-white dark:bg-zinc-900">
                  ⌘K
                </kbd>
              </div>
            </div>
            <div className="h-4 w-[1px] bg-zinc-200 dark:bg-zinc-800 mx-1"></div>
            <button
              type="button"
              className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors relative rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-orange-500 rounded-full border-2 border-white dark:border-zinc-900"></span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl min-w-0">{children}</div>
        </main>
      </div>
    </div>
  );
}
