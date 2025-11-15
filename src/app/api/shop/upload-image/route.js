import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { uploadFile, deleteFile } from '@/lib/storage'

export async function POST(request) {
  try {
    const supabase = await createClient()

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file')
    const shopId = formData.get('shopId')

    if (!file || !shopId) {
      return NextResponse.json(
        { error: 'Missing file or shopId' },
        { status: 400 }
      )
    }

    // Verify shop ownership
    const { data: shop, error: shopError } = await supabase
      .from('shops')
      .select('id, owner_id, image_url')
      .eq('id', shopId)
      .eq('owner_id', user.id)
      .single()

    if (shopError || !shop) {
      return NextResponse.json(
        { error: 'Shop not found or access denied' },
        { status: 403 }
      )
    }

    // Delete old image if exists
    if (shop.image_url) {
      try {
        const url = new URL(shop.image_url)
        const pathParts = url.pathname.split('/')
        const publicIndex = pathParts.findIndex(part => part === 'public')
        
        if (publicIndex !== -1 && pathParts[publicIndex + 2]) {
          const filePath = pathParts.slice(publicIndex + 2).join('/')
          await deleteFile('menu-images', filePath)
        }
      } catch (deleteError) {
        console.warn('Error deleting old shop image:', deleteError)
        // Continue with upload even if delete fails
      }
    }

    // Upload new image
    const fileBuffer = await file.arrayBuffer()
    const fileExtension = file.name.split('.').pop() || 'jpg'
    const fileName = `shops/${shopId}/${Date.now()}.${fileExtension}`

    const { path: imagePath, url: imageUrl } = await uploadFile(
      'menu-images',
      fileName,
      Buffer.from(fileBuffer)
    )

    // Update shop with new image URL
    const { error: updateError } = await supabase
      .from('shops')
      .update({ image_url: imageUrl })
      .eq('id', shopId)

    if (updateError) {
      console.error('Error updating shop:', updateError)
      return NextResponse.json(
        { error: 'Failed to update shop image' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      imageUrl,
    })
  } catch (error) {
    console.error('Error in shop image upload:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to upload image' },
      { status: 500 }
    )
  }
}

