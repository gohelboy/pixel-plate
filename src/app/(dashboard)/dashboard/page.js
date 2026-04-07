import {
  ArrowRight,
  ExternalLink,
  Globe,
  Plus,
  QrCode,
  Settings,
  Store,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";
import { createClient } from "@/lib/supabase/server";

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
                View public catalog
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

      {!shop
        ? /* Empty State for New Users */
          <Card className="relative overflow-hidden bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-sm">
            <div className="absolute top-0 right-0 p-16 bg-gradient-to-bl from-orange-100/50 to-transparent dark:from-orange-900/20 rounded-bl-full opacity-50 pointer-events-none" />
            <div className="p-8 sm:p-12 text-center max-w-lg mx-auto relative z-10">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                <Store className="h-8 w-8 text-orange-600 dark:text-orange-500" />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
                Set up your shop
              </h2>
              <p className="text-zinc-500 dark:text-zinc-400 mb-8 leading-relaxed">
                Create your shop profile to start building visual catalogs. It
                only takes a minute to get started with our AI-powered tools.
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
        : <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {/* Quick Actions Grid */}
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                    Quick Actions
                  </h3>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ActionCard
                    href="/dashboard/menu/upload"
                    icon={Upload}
                    title="Upload new catalog"
                    description="Extract items from catalog photos automatically."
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
                    Customers can view your public catalog at the link below.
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
            </div>
          </div>}
    </div>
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
