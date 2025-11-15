import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/**
 * Test API route to verify Supabase connection
 * Visit: http://localhost:3000/api/test-connection
 */
export async function GET() {
  try {
    const supabase = await createClient()
    
    // Test basic connection
    const { data, error } = await supabase
      .from('shops')
      .select('count')
      .limit(1)

    if (error && error.code !== 'PGRST116') {
      // PGRST116 means table doesn't exist yet, which is okay
      return NextResponse.json({
        success: false,
        error: error.message,
        message: 'Supabase connection failed. Check your environment variables.',
      }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: 'Supabase connection successful!',
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
      message: 'Failed to connect to Supabase.',
    }, { status: 500 })
  }
}

