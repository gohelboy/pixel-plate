import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Store,
  Upload,
  QrCode,
  Menu as MenuIcon,
  Utensils,
  Settings,
  Globe,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Plus,
  ExternalLink,
  Clock,
} from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get user's shop
  const { data: shop } = await supabase
    .from("shops")
    .select("id, name, slug, created_at, description, address")
    .eq("owner_id", user.id)
    .single();

  // Get menu count
  const { count: menuCount } = await supabase
    .from("menus")
    .select("*", { count: "exact", head: true })
    .eq("shop_id", shop?.id || "");

  // Get menu items count
  const { count: itemsCount } = await supabase
    .from("menu_items")
    .select("*", { count: "exact", head: true })
    .in("menu_id", shop ? [shop.id] : []);

  // Get completed menus count
  const { count: completedMenusCount } = await supabase
    .from("menus")
    .select("*", { count: "exact", head: true })
    .eq("shop_id", shop?.id || "")
    .eq("status", "completed");

  const appUrl = typeof window !== "undefined" ? window.location.origin : "";
  const publicMenuUrl = shop ? `${appUrl}/menu/${shop.slug}` : "";

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
            Overview
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">
            Welcome back to your control center.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {shop && (
            <Link
              href={publicMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                className="hidden sm:flex border-zinc-200 dark:border-zinc-800"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Live Menu
              </Button>
            </Link>
          )}
          <Link href="/dashboard/menu/upload">
            <Button className="bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 dark:text-zinc-900 shadow-sm">
              <Plus className="mr-2 h-4 w-4" />
              New Upload
            </Button>
          </Link>
        </div>
      </div>

      {!shop ? (
        /* Empty State for New Users */
        <Card className="relative overflow-hidden bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
          <div className="absolute top-0 right-0 p-16 bg-gradient-to-bl from-orange-100/50 to-transparent dark:from-orange-900/20 rounded-bl-full opacity-50 pointer-events-none" />
          <div className="p-8 sm:p-12 text-center max-w-lg mx-auto relative z-10">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
              <Store className="h-8 w-8 text-orange-600 dark:text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
              Setup your Restaurant
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
              Create your shop profile to start digitizing your menus. It only
              takes a minute to get started with our AI-powered tools.
            </p>
            <Link href="/dashboard/shop">
              <Button
                size="lg"
                className="bg-orange-600 hover:bg-orange-700 text-white shadow-md hover:shadow-lg transition-all"
              >
                Create Shop Profile
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Total Menus"
              value={menuCount || 0}
              icon={MenuIcon}
              trend="+2 this week"
              trendUp={true}
            />
            <StatsCard
              title="Menu Items"
              value={itemsCount || 0}
              icon={Utensils}
              trend="Active items"
              trendUp={true}
            />
            <StatsCard
              title="Completion Rate"
              value={
                menuCount
                  ? Math.round((completedMenusCount / menuCount) * 100) + "%"
                  : "0%"
              }
              icon={CheckCircle2}
              trend="Processing status"
              trendUp={true}
            />
            <StatsCard
              title="Views"
              value="1.2k"
              icon={TrendingUp}
              trend="+12% vs last week"
              trendUp={true}
              isMock={true}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-8">
              {/* Quick Actions Grid */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Quick Actions
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <ActionCard
                    href="/dashboard/menu/upload"
                    icon={Upload}
                    title="Upload New Menu"
                    description="Extract items from menu photos automatically."
                    color="orange"
                  />
                  <ActionCard
                    href="/dashboard/menu"
                    icon={Settings}
                    title="Manage Items"
                    description="Edit prices, descriptions, and visibility."
                    color="blue"
                  />
                  <ActionCard
                    href="/dashboard/qr"
                    icon={QrCode}
                    title="Get QR Code"
                    description="Download print-ready QR codes."
                    color="zinc"
                  />
                  <ActionCard
                    href="/dashboard/shop"
                    icon={Store}
                    title="Shop Settings"
                    description="Update branding and contact info."
                    color="zinc"
                  />
                </div>
              </section>

              {/* Recent Activity (Mock) */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Recent Activity
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  >
                    View All
                  </Button>
                </div>
                <Card className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm divide-y divide-zinc-100 dark:divide-zinc-800">
                  {[1, 2, 3].map((_, i) => (
                    <div
                      key={i}
                      className="p-4 flex items-center gap-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                        <Clock className="h-4 w-4 text-zinc-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-zinc-900 dark:text-white">
                          Menu updated
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          Lunch menu items modified
                        </p>
                      </div>
                      <span className="text-xs text-zinc-400">2h ago</span>
                    </div>
                  ))}
                </Card>
              </section>
            </div>

            {/* Sidebar/Secondary Column */}
            <div className="space-y-6">
              {/* Live Status Card */}
              <Card className="p-6 bg-gradient-to-br from-zinc-900 to-zinc-800 text-white border-none shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 bg-white/5 rounded-full blur-2xl -mr-6 -mt-6 pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-medium text-zinc-300">
                      System Status
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Your shop is live</h3>
                  <p className="text-sm text-zinc-400 mb-6">
                    Customers can view your menu at the public link below.
                  </p>

                  <div className="bg-white/10 rounded-lg p-3 backdrop-blur-sm mb-4">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300 break-all">
                      <Globe className="h-3 w-3 shrink-0" />
                      <span className="truncate">
                        {publicMenuUrl
                          .replace("https://", "")
                          .replace("http://", "")}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link
                      href={publicMenuUrl}
                      target="_blank"
                      className="flex-1"
                    >
                      <Button
                        variant="secondary"
                        size="sm"
                        className="w-full bg-white text-zinc-900 hover:bg-zinc-100"
                      >
                        Open
                      </Button>
                    </Link>
                    <CopyButton
                      text={publicMenuUrl}
                      className="bg-white/10 hover:bg-white/20 text-white border-0"
                    />
                  </div>
                </div>
              </Card>

              {/* Help Card */}
              <Card className="p-6 bg-orange-50 dark:bg-orange-900/10 border-orange-100 dark:border-orange-900/20">
                <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-2">
                  Need help?
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-300 mb-4">
                  Check out our documentation for tips on how to take the best
                  menu photos.
                </p>
                <Button
                  variant="link"
                  className="p-0 h-auto text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300"
                >
                  Read Guide <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, trend, trendUp, isMock }) {
  return (
    <Card className="p-6 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800">
          <Icon className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
        </div>
        {isMock && (
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
            DEMO
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {title}
        </p>
        <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
          {value}
        </h3>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span
          className={`text-xs font-medium ${trendUp ? "text-green-600 dark:text-green-400" : "text-zinc-500"}`}
        >
          {trend}
        </span>
      </div>
    </Card>
  );
}

function ActionCard({ href, icon: Icon, title, description, color }) {
  const colors = {
    orange:
      "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    zinc: "bg-zinc-50 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400",
  };

  return (
    <Link href={href}>
      <Card className="h-full p-5 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all group">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-colors ${colors[color]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-semibold text-zinc-900 dark:text-white mb-1 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {description}
        </p>
      </Card>
    </Link>
  );
}
