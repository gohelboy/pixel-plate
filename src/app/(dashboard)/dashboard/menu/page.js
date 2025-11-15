'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Upload, 
  Image as ImageIcon, 
  Loader2, 
  Plus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ExternalLink,
  Menu as MenuIcon,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  Utensils,
  Calendar,
  Globe,
  MoreVertical
} from 'lucide-react'
import { toast } from 'sonner'

export default function MenuPage() {
  const router = useRouter()
  const [menus, setMenus] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)
  const [shop, setShop] = useState(null)
  const supabase = createClient()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      // Get shop
      const { data: shopData } = await supabase
        .from('shops')
        .select('id, name, slug')
        .eq('owner_id', user.id)
        .single()

      if (!shopData) {
        toast.error('Please create a shop first')
        router.push('/dashboard/shop')
        return
      }

      setShop(shopData)

      // Get menus
      const { data: menusData, error } = await supabase
        .from('menus')
        .select('*')
        .eq('shop_id', shopData.id)
        .order('created_at', { ascending: false })

      // Get item counts for each menu
      if (menusData && menusData.length > 0) {
        const menuIds = menusData.map(m => m.id)
        const { data: countsData } = await supabase
          .from('menu_items')
          .select('menu_id')
          .in('menu_id', menuIds)

        const countsMap = {}
        countsData?.forEach(item => {
          countsMap[item.menu_id] = (countsMap[item.menu_id] || 0) + 1
        })

        menusData.forEach(menu => {
          menu.itemsCount = countsMap[menu.id] || 0
        })
      }

      if (error) {
        console.error('Error loading menus:', error)
        toast.error('Failed to load menus')
        return
      }

      setMenus(menusData || [])
    } catch (error) {
      console.error('Error:', error)
      toast.error('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteMenu = async (menuId) => {
    if (!confirm('Are you sure you want to delete this menu? This will also delete all menu items and associated images.')) {
      return
    }

    setDeletingId(menuId)

    try {
      // First, get the menu to find the image URL
      const { data: menu, error: fetchError } = await supabase
        .from('menus')
        .select('original_image_url')
        .eq('id', menuId)
        .single()

      if (fetchError) throw fetchError

      // Delete the menu (this will cascade delete menu_items due to ON DELETE CASCADE)
      const { error: deleteError } = await supabase
        .from('menus')
        .delete()
        .eq('id', menuId)

      if (deleteError) throw deleteError

      // Delete the original image from storage if it exists
      if (menu?.original_image_url) {
        try {
          // Extract the path from the Supabase storage URL
          // URL format: https://[project].supabase.co/storage/v1/object/public/menu-images/[path]
          const url = new URL(menu.original_image_url)
          const pathParts = url.pathname.split('/')
          const publicIndex = pathParts.findIndex(part => part === 'public')
          
          if (publicIndex !== -1 && pathParts[publicIndex + 2]) {
            // Path is after 'public' and bucket name
            const filePath = pathParts.slice(publicIndex + 2).join('/')
            const { error: storageError } = await supabase.storage
              .from('menu-images')
              .remove([filePath])

            if (storageError) {
              console.warn('Failed to delete storage file:', storageError)
              // Don't throw - menu is already deleted, storage cleanup is optional
            }
          }
        } catch (storageErr) {
          console.warn('Error deleting storage file:', storageErr)
          // Don't throw - menu is already deleted
        }
      }

      toast.success('Menu deleted successfully')
      loadData()
    } catch (error) {
      console.error('Error deleting menu:', error)
      toast.error(error.message || 'Failed to delete menu')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">Loading menus...</p>
        </div>
      </div>
    )
  }

  if (!shop) {
    return (
      <Card className="p-6 sm:p-8 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
        <MenuIcon className="h-12 w-12 mx-auto mb-4 text-orange-500" />
        <h2 className="text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Shop Found</h2>
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-6">
          Please create a shop first before managing menus
        </p>
        <Button 
          onClick={() => router.push('/dashboard/shop')}
          className="bg-orange-500 hover:bg-orange-600"
        >
          Create Shop
        </Button>
      </Card>
    )
  }

  const totalItems = menus.reduce((sum, menu) => sum + (menu.itemsCount || 0), 0)
  const completedMenus = menus.filter(m => m.status === 'completed').length
  const appUrl = typeof window !== 'undefined' ? window.location.origin : ''
  const publicMenuUrl = shop ? `${appUrl}/menu/${shop.slug}` : ''

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
              <MenuIcon className="h-5 w-5 text-orange-600 dark:text-orange-500" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Menus
            </h1>
          </div>
          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] ml-11">
            Manage your menus and menu items. Upload menu images and let AI extract items automatically.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          {publicMenuUrl && (
            <a
              href={publicMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 border border-orange-300 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors"
            >
              <Globe className="h-4 w-4" />
              View Public Menu
            </a>
          )}
          <Link href="/dashboard/menu/upload">
            <Button className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all">
              <Plus className="mr-2 h-4 w-4" />
              Upload New Menu
            </Button>
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      {menus.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-4 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/20 dark:to-orange-900/10 border border-orange-200/50 dark:border-orange-900/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-950/30">
                <FileText className="h-5 w-5 text-orange-600 dark:text-orange-500" />
              </div>
              <div>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Total Menus</p>
                <p className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{menus.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-green-50 to-green-100/50 dark:from-green-950/20 dark:to-green-900/10 border border-green-200/50 dark:border-green-900/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-950/30">
                <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-500" />
              </div>
              <div>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Completed</p>
                <p className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{completedMenus}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/20 dark:to-blue-900/10 border border-blue-200/50 dark:border-blue-900/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-950/30">
                <Utensils className="h-5 w-5 text-blue-600 dark:text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3]">Total Items</p>
                <p className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">{totalItems}</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {menus.length === 0 ? (
        <Card className="p-8 sm:p-12 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center">
              <ImageIcon className="h-10 w-10 text-orange-500 dark:text-orange-400" />
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Menus Yet</h2>
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-6">
              Upload your first menu to get started. Our AI will automatically extract all items from your menu image.
            </p>
            <Link href="/dashboard/menu/upload">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl transition-all">
                <Upload className="mr-2 h-4 w-4" />
                Upload Your First Menu
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        <div className="space-y-4">
          {menus.map((menu, index) => {
            const statusConfig = {
              completed: {
                icon: CheckCircle2,
                bg: 'bg-green-100 dark:bg-green-900/30',
                text: 'text-green-700 dark:text-green-400',
                border: 'border-green-200 dark:border-green-800',
                label: 'Completed'
              },
              processing: {
                icon: Clock,
                bg: 'bg-yellow-100 dark:bg-yellow-900/30',
                text: 'text-yellow-700 dark:text-yellow-400',
                border: 'border-yellow-200 dark:border-yellow-800',
                label: 'Processing'
              },
              failed: {
                icon: AlertCircle,
                bg: 'bg-red-100 dark:bg-red-900/30',
                text: 'text-red-700 dark:text-red-400',
                border: 'border-red-200 dark:border-red-800',
                label: 'Failed'
              }
            }
            const status = statusConfig[menu.status] || statusConfig.processing
            const StatusIcon = status.icon

            return (
              <Card 
                key={menu.id} 
                className="p-4 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-300 dark:hover:border-orange-700 hover:shadow-lg transition-all"
              >
                <div className="flex flex-col lg:flex-row gap-4 lg:items-center">
                  {/* Menu Image Preview */}
                  {menu.original_image_url && (
                    <div className="lg:w-32 lg:h-32 w-full h-48 rounded-xl overflow-hidden border border-orange-200/50 dark:border-orange-900/30 shrink-0">
                      <img
                        src={menu.original_image_url}
                        alt={`Menu ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  {/* Menu Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-lg sm:text-xl font-semibold text-[#2C2C2C] dark:text-[#FAF8F3]">
                            Menu #{index + 1}
                          </h3>
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${status.bg} ${status.text} ${status.border}`}>
                            <StatusIcon className="h-3.5 w-3.5" />
                            {status.label}
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                          <div className="flex items-center gap-1.5">
                            <Utensils className="h-4 w-4" />
                            <span className="font-medium">{menu.itemsCount || 0}</span>
                            <span>items</span>
                          </div>
                          <span>•</span>
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(menu.created_at).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/dashboard/menu/${menu.id}`}>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Manage Items
                        </Button>
                      </Link>
                      {menu.status === 'completed' && (
                        <Link href={`/menu/${shop.slug}`} target="_blank" rel="noopener noreferrer">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-orange-300 dark:border-orange-700 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                          >
                            <ExternalLink className="mr-2 h-4 w-4" />
                            View Public
                          </Button>
                        </Link>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteMenu(menu.id)}
                        disabled={deletingId === menu.id}
                        className="border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50"
                      >
                        {deletingId === menu.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

