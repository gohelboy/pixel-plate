'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { formatPrice } from '@/lib/currency'
import { createClient } from '@/lib/supabase/client'
import { EmptyState } from '@/components/ui/empty-state'
import {
  Edit,
  Image as ImageIcon,
  Loader2,
  Save,
  Trash2,
  X
} from 'lucide-react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

export default function MenuDetailPage() {
  const router = useRouter()
  const params = useParams()
  const menuId = params.menuId
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', description: '', price: '' })
  const [shopCurrency, setShopCurrency] = useState('USD')
  const supabase = createClient()

  useEffect(() => {
    if (menuId) {
      loadMenuItems()
    }
  }, [menuId])

  const loadMenuItems = async () => {
    try {
      // First, get the menu to find the shop
      const { data: menuData, error: menuError } = await supabase
        .from('menus')
        .select('shop_id')
        .eq('id', menuId)
        .single()

      if (menuError) {
        console.error('Error loading menu:', menuError)
      } else if (menuData) {
        // Get shop currency
        const { data: shopData } = await supabase
          .from('shops')
          .select('currency')
          .eq('id', menuData.shop_id)
          .single()

        if (shopData?.currency) {
          setShopCurrency(shopData.currency)
        }
      }

      // Load menu items
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .eq('menu_id', menuId)
        .order('display_order', { ascending: true })

      if (error) {
        console.error('Error loading menu items:', error)
        toast.error('Failed to load menu items')
        return
      }

      setMenuItems(data || [])
    } catch (error) {
      console.error('Error:', error)
      toast.error('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (item) => {
    setEditingId(item.id)
    setEditForm({
      name: item.name,
      description: item.description || '',
      price: item.price ? item.price.toString() : '',
    })
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditForm({ name: '', description: '', price: '' })
  }

  const handleSaveEdit = async (itemId) => {
    setIsSaving(true)
    try {
      const updateData = {
        name: editForm.name,
        description: editForm.description || null,
        price: editForm.price ? parseFloat(editForm.price) : null,
      }

      const { error } = await supabase
        .from('menu_items')
        .update(updateData)
        .eq('id', itemId)

      if (error) throw error

      toast.success('Menu item updated successfully')
      setEditingId(null)
      loadMenuItems()
    } catch (error) {
      console.error('Error updating item:', error)
      toast.error('Failed to update menu item')
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (itemId) => {
    if (!confirm('Are you sure you want to delete this menu item?')) {
      return
    }

    setDeletingId(itemId)
    try {
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', itemId)

      if (error) throw error

      toast.success('Menu item deleted successfully')
      loadMenuItems()
    } catch (error) {
      console.error('Error deleting item:', error)
      toast.error('Failed to delete menu item')
    } finally {
      setDeletingId(null)
    }
  }

  const handleToggleActive = async (itemId, currentStatus) => {
    try {
      const { error } = await supabase
        .from('menu_items')
        .update({ is_active: !currentStatus })
        .eq('id', itemId)

      if (error) throw error

      toast.success(`Item ${!currentStatus ? 'activated' : 'deactivated'}`)
      loadMenuItems()
    } catch (error) {
      console.error('Error toggling item:', error)
      toast.error('Failed to update item status')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    )
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link href="/dashboard/menu" className="text-sm text-orange-600 dark:text-orange-500 hover:underline mb-2 inline-block">
            ← Back to Menus
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Menu Items</h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mt-2">
            Manage your menu items - edit, activate, or delete them
          </p>
        </div>
      </div>

      {menuItems.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No Menu Items"
          description="This menu doesn't have any items yet."
          iconClassName="text-orange-500"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {menuItems.map((item) => (
            <Card 
              key={item.id} 
              className={`p-4 sm:p-6 bg-white dark:bg-zinc-900 border ${
                item.is_active 
                  ? 'border-orange-200/50 dark:border-orange-900/30' 
                  : 'border-zinc-200 dark:border-zinc-800 opacity-60'
              }`}
            >
              {editingId === item.id ? (
                <div className="space-y-4">
                  <div>
                    <Label className="text-xs sm:text-sm">Name *</Label>
                    <Input
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="mt-1 text-[#2C2C2C] dark:text-[#FAF8F3]"
                    />
                  </div>
                  <div>
                    <Label className="text-xs sm:text-sm">Description</Label>
                    <Textarea
                      value={editForm.description}
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      rows={2}
                      className="mt-1 text-[#2C2C2C] dark:text-[#FAF8F3]"
                    />
                  </div>
                  <div>
                    <Label className="text-xs sm:text-sm">Price</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={editForm.price}
                      onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                      placeholder="0.00"
                      className="mt-1 text-[#2C2C2C] dark:text-[#FAF8F3]"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleSaveEdit(item.id)}
                      className="flex-1 bg-orange-500 hover:bg-orange-600"
                      isLoading={isSaving}
                    >
                      <Save className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="border-orange-300 dark:border-orange-700"
                      disabled={isSaving}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-base sm:text-lg text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">
                        {item.name}
                      </h3>
                      {item.description && (
                        <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] line-clamp-2">
                          {item.description}
                        </p>
                      )}
                      {item.price && (
                        <p className="text-sm sm:text-base font-semibold text-orange-600 dark:text-orange-500 mt-2">
                          {formatPrice(item.price, shopCurrency)}
                        </p>
                      )}
                    </div>
                    {item.image_url && (
                      <div className="ml-3 shrink-0">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-orange-200/50 dark:border-orange-900/30">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={item.is_active}
                        onCheckedChange={() => handleToggleActive(item.id, item.is_active)}
                      />
                      <Label className="text-xs text-[#4A4A4A] dark:text-[#D4D4D4]">
                        {item.is_active ? 'Active' : 'Inactive'}
                      </Label>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleEdit(item)}
                        className="h-8 w-8 p-0"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(item.id)}
                        className="h-8 w-8 p-0 text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                        isLoading={deletingId === item.id}
                      >
                        {!deletingId && <Trash2 className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

