import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Store, 
  Upload, 
  QrCode, 
  Menu as MenuIcon,
  Utensils,
  Settings,
  Globe,
  FileText,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Copy
} from 'lucide-react'
import { CopyButton } from '@/components/ui/copy-button'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Get user's shop
  const { data: shop } = await supabase
    .from('shops')
    .select('id, name, slug, created_at')
    .eq('owner_id', user.id)
    .single()

  // Get menu count
  const { count: menuCount } = await supabase
    .from('menus')
    .select('*', { count: 'exact', head: true })
    .eq('shop_id', shop?.id || '')

  // Get menu items count
  const { count: itemsCount } = await supabase
    .from('menu_items')
    .select('*', { count: 'exact', head: true })
    .in('menu_id', shop ? [shop.id] : [])

  // Get completed menus count
  const { count: completedMenusCount } = await supabase
    .from('menus')
    .select('*', { count: 'exact', head: true })
    .eq('shop_id', shop?.id || '')
    .eq('status', 'completed')

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
  const publicMenuUrl = shop ? `${appUrl}/menu/${shop.slug}` : ''

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
              <TrendingUp className="h-5 w-5 text-orange-600 dark:text-orange-500" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Dashboard
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] ml-11">
            Welcome back! Here's an overview of your shop and menus.
          </p>
        </div>
        {shop && (
          <Link href="/dashboard/shop">
            <Button variant="outline" className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30">
              <Settings className="mr-2 h-4 w-4" />
              Shop Settings
            </Button>
          </Link>
        )}
      </div>

      {!shop ? (
        <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center">
              <Store className="h-10 w-10 text-orange-500 dark:text-orange-400" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">Get Started</h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-6">
              Create your shop to start digitizing your menus with AI-powered extraction
            </p>
            <Link href="/dashboard/shop">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all">
                <Store className="mr-2 h-4 w-4" />
                Create Your Shop
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <>
          {/* Statistics Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="p-4 sm:p-6 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 border border-orange-200/50 dark:border-orange-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
                  <Store className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Shop</p>
                  <p className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] truncate">{shop.name}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10 border border-blue-200/50 dark:border-blue-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950/30">
                  <MenuIcon className="h-5 w-5 text-blue-600 dark:text-blue-500" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Total Menus</p>
                  <p className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{menuCount || 0}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6 bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/20 dark:to-green-900/10 border border-green-200/50 dark:border-green-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-950/30">
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Completed</p>
                  <p className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{completedMenusCount || 0}</p>
                </div>
              </div>
            </Card>

            <Card className="p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/20 dark:to-purple-900/10 border border-purple-200/50 dark:border-purple-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-950/30">
                  <Utensils className="h-5 w-5 text-purple-600 dark:text-purple-500" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Menu Items</p>
                  <p className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{itemsCount || 0}</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-orange-600 dark:text-orange-500" />
              <h2 className="text-lg font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="p-5 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-950/30 group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50 transition-colors">
                    <Upload className="h-6 w-6 text-orange-600 dark:text-orange-500" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#6B6B6B] dark:text-[#A3A3A3] group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors" />
                </div>
                <h3 className="font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">Upload Menu</h3>
                <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] mb-4">
                  Upload a photo of your menu and let AI automatically extract all items
                </p>
                <Link href="/dashboard/menu/upload">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    Upload Menu
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </Card>

              <Card className="p-5 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-950/30 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                    <MenuIcon className="h-6 w-6 text-blue-600 dark:text-blue-500" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#6B6B6B] dark:text-[#A3A3A3] group-hover:text-blue-600 dark:group-hover:text-blue-500 transition-colors" />
                </div>
                <h3 className="font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">Manage Menus</h3>
                <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] mb-4">
                  View, edit, and organize all your uploaded menus and menu items
                </p>
                <Link href="/dashboard/menu">
                  <Button variant="outline" className="w-full border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30">
                    Manage Menus
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </Card>

              <Card className="p-5 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-green-100 dark:bg-green-950/30 group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                    <QrCode className="h-6 w-6 text-green-600 dark:text-green-500" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#6B6B6B] dark:text-[#A3A3A3] group-hover:text-green-600 dark:group-hover:text-green-500 transition-colors" />
                </div>
                <h3 className="font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">QR Code</h3>
                <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] mb-4">
                  Generate and download your QR code for customers to scan
                </p>
                <Link href="/dashboard/qr">
                  <Button variant="outline" className="w-full border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30">
                    Get QR Code
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </Card>
            </div>
          </div>

          {/* Public Menu Preview */}
          {publicMenuUrl && (
            <Card className="p-5 sm:p-6 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 border border-orange-200/50 dark:border-orange-900/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
                    <Globe className="h-5 w-5 text-orange-600 dark:text-orange-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1 text-[#2C2C2C] dark:text-[#FAF8F3]">Public Menu</h3>
                    <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] mb-2">
                      Your menu is live and accessible to customers
                    </p>
                    <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 px-2 py-1 rounded border border-orange-200/50 dark:border-orange-900/30">
                      <code className="text-xs text-orange-600 dark:text-orange-500 font-mono break-all flex-1 min-w-0">
                        {publicMenuUrl}
                      </code>
                      <CopyButton text={publicMenuUrl} />
                    </div>
                  </div>
                </div>
                <Link href={publicMenuUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30">
                    <Globe className="mr-2 h-4 w-4" />
                    View Public Menu
                  </Button>
                </Link>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  )
}
