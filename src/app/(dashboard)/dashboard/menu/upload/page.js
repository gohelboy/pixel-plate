'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Upload, Image as ImageIcon, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

export default function MenuUploadPage() {
  const router = useRouter()
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [isUploading, setIsUploading] = useState(false)
  const [shop, setShop] = useState(null)
  const [loadingShop, setLoadingShop] = useState(true)
  const fileInputRef = useRef(null)
  const supabase = createClient()

  // Load user's shop
  useEffect(() => {
    async function loadShop() {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          router.push('/login')
          return
        }

        const { data, error } = await supabase
          .from('shops')
          .select('id, name')
          .eq('owner_id', user.id)
          .single()

        if (error && error.code !== 'PGRST116') {
          console.error('Error loading shop:', error)
          toast.error('Failed to load shop. Please create a shop first.')
          router.push('/dashboard/shop')
          return
        }

        if (!data) {
          toast.error('Please create a shop first')
          router.push('/dashboard/shop')
          return
        }

        setShop(data)
      } catch (error) {
        console.error('Error:', error)
        toast.error('An error occurred')
      } finally {
        setLoadingShop(false)
      }
    }
    loadShop()
  }, [router, supabase])

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]
    if (!selectedFile) return

    // Validate file type
    if (!selectedFile.type.startsWith('image/')) {
      toast.error('Please select an image file')
      return
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    setFile(selectedFile)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleUpload = async () => {
    if (!file || !shop) {
      toast.error('Please select a file and ensure you have a shop')
      return
    }

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('shopId', shop.id)

      const response = await fetch('/api/menu/analyze', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        // Handle quota errors with helpful message
        if (response.status === 429 || data.error?.includes('quota')) {
          toast.error(
            'Google AI API quota exceeded. Please wait a few minutes and try again. You can check your usage at https://ai.dev/usage',
            { duration: 8000 }
          )
        } else {
          toast.error(data.error || 'Failed to upload menu')
        }
        return
      }

      toast.success(`Menu uploaded successfully! ${data.menu.itemsCount} items extracted.`)
      router.push('/dashboard/menu')
      router.refresh()
    } catch (error) {
      console.error('Upload error:', error)
      if (error.message?.includes('quota') || error.message?.includes('429')) {
        toast.error(
          'Google AI API quota exceeded. Please wait a few minutes and try again.',
          { duration: 8000 }
        )
      } else {
        toast.error(error.message || 'Failed to upload menu. Please try again.')
      }
    } finally {
      setIsUploading(false)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    const droppedFile = e.dataTransfer.files?.[0]
    if (droppedFile) {
      const fakeEvent = {
        target: { files: [droppedFile] }
      }
      handleFileChange(fakeEvent)
    }
  }

  if (loadingShop) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">Loading...</p>
        </div>
      </div>
    )
  }

  if (!shop) {
    return (
      <Card className="p-6 sm:p-8 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
        <AlertCircle className="h-12 w-12 mx-auto mb-4 text-orange-500" />
        <h2 className="text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Shop Found</h2>
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-6">
          Please create a shop first before uploading a menu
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

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Upload Menu</h1>
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mt-2">
          Upload a photo of your menu and let AI extract all items automatically
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Upload Section */}
        <Card className="p-4 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">Select Menu Image</h2>
          
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-orange-300 dark:border-orange-700 rounded-lg p-6 sm:p-8 text-center hover:border-orange-400 dark:hover:border-orange-600 transition-colors cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            
            {preview ? (
              <div className="space-y-4">
                <img
                  src={preview}
                  alt="Menu preview"
                  className="max-h-48 sm:max-h-64 w-full object-contain mx-auto rounded-lg shadow-md"
                />
                <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] break-all px-2">
                  {file?.name}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    setFile(null)
                    setPreview(null)
                    if (fileInputRef.current) {
                      fileInputRef.current.value = ''
                    }
                  }}
                  className="border-orange-300 dark:border-orange-700"
                >
                  Remove
                </Button>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                <div className="mx-auto h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                  <Upload className="h-6 w-6 sm:h-8 sm:w-8 text-orange-600 dark:text-orange-500" />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-medium text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs sm:text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
                    PNG, JPG, or JPEG (max. 10MB)
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 sm:mt-6">
            <Button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white"
              size="lg"
            >
              {isUploading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <ImageIcon className="mr-2 h-4 w-4" />
                  Upload & Analyze Menu
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Instructions */}
        <Card className="p-4 sm:p-6 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <h2 className="text-lg sm:text-xl font-semibold mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">How It Works</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-orange-600">1</span>
              </div>
              <div>
                <h3 className="font-medium text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">Upload Your Menu</h3>
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                  Take a clear photo of your menu or upload an image file
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-orange-600">2</span>
              </div>
              <div>
                <h3 className="font-medium text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">AI Analysis</h3>
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                  Our AI automatically extracts all menu items, descriptions, and prices
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="h-8 w-8 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                <span className="text-sm font-semibold text-orange-600">3</span>
              </div>
              <div>
                <h3 className="font-medium text-[#2C2C2C] dark:text-[#FAF8F3] mb-1">Review & Edit</h3>
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                  Review the extracted items and make any necessary corrections
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
            <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
              <strong className="text-[#2C2C2C] dark:text-[#FAF8F3]">Tip:</strong> For best results, use a clear, well-lit photo with readable text. Make sure the menu is flat and not folded.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

