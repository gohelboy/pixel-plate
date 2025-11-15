import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { analyzeMenuImage } from '@/lib/ai/gemini-vision'
import { uploadFile } from '@/lib/storage'

export async function POST(request) {
  try {
    const supabase = await createClient()
    
    // Check authentication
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
      .select('id, owner_id')
      .eq('id', shopId)
      .eq('owner_id', user.id)
      .single()

    if (shopError || !shop) {
      return NextResponse.json(
        { error: 'Shop not found or access denied' },
        { status: 403 }
      )
    }

    // Upload menu image to storage
    const fileBuffer = await file.arrayBuffer()
    const fileExtension = file.name.split('.').pop() || 'jpg'
    const fileName = `${shopId}/${Date.now()}.${fileExtension}`
    
    const { path: imagePath, url: imageUrl } = await uploadFile(
      'menu-images',
      fileName,
      Buffer.from(fileBuffer)
    )

    // Convert image to base64 for AI analysis
    const imageBase64 = Buffer.from(fileBuffer).toString('base64')
    const mimeType = file.type || `image/${fileExtension}`

    // Analyze menu with AI
    let menuItems = []
    try {
      menuItems = await analyzeMenuImage(imageBase64, mimeType)
    } catch (aiError) {
      // If AI analysis fails, still create the menu record but mark as failed
      const { data: menu, error: menuError } = await supabase
        .from('menus')
        .insert({
          shop_id: shopId,
          original_image_url: imageUrl,
          status: 'failed',
        })
        .select()
        .single()

      if (menuError) {
        console.error('Error creating menu:', menuError)
      }

      // Return error but with helpful message
      const errorMessage = aiError.message?.includes('quota') || aiError.message?.includes('429')
        ? 'Google AI API quota exceeded. Please wait a few minutes and try again, or check your API usage at https://ai.dev/usage'
        : aiError.message || 'Failed to analyze menu with AI'

      return NextResponse.json(
        { error: errorMessage, menuId: menu?.id },
        { status: 429 }
      )
    }

    // Create menu record
    const { data: menu, error: menuError } = await supabase
      .from('menus')
      .insert({
        shop_id: shopId,
        original_image_url: imageUrl,
        status: 'processing',
      })
      .select()
      .single()

    if (menuError) {
      console.error('Error creating menu:', menuError)
      return NextResponse.json(
        { error: 'Failed to create menu record' },
        { status: 500 }
      )
    }

    // Insert menu items
    if (menuItems && menuItems.length > 0) {
      const itemsToInsert = menuItems.map((item, index) => ({
        menu_id: menu.id,
        name: item.name || 'Unnamed Item',
        description: item.description || '',
        price: item.price ? parseFloat(item.price) : null,
        display_order: index,
        is_active: true,
      }))

      const { error: itemsError } = await supabase
        .from('menu_items')
        .insert(itemsToInsert)

      if (itemsError) {
        console.error('Error inserting menu items:', itemsError)
        // Continue anyway - menu is created, items can be added later
      }
    }

    // Update menu status to completed
    await supabase
      .from('menus')
      .update({ status: 'completed' })
      .eq('id', menu.id)

    return NextResponse.json({
      success: true,
      menu: {
        id: menu.id,
        shop_id: menu.shop_id,
        status: 'completed',
        itemsCount: menuItems?.length || 0,
      },
    })
  } catch (error) {
    console.error('Error in menu analyze:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to analyze menu' },
      { status: 500 }
    )
  }
}

