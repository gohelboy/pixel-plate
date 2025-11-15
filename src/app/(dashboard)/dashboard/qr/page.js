'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  QrCode, 
  Loader2, 
  Download, 
  Printer,
  Copy,
  ExternalLink,
  CheckCircle2
} from 'lucide-react'
import { toast } from 'sonner'
import { CopyButton } from '@/components/ui/copy-button'

export default function QRCodePage() {
  const router = useRouter()
  const [shop, setShop] = useState(null)
  const [qrData, setQrData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    loadShop()
  }, [])

  const loadShop = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/login')
        return
      }

      const { data: shopData, error } = await supabase
        .from('shops')
        .select('id, name, slug, image_url')
        .eq('owner_id', user.id)
        .single()

      if (error || !shopData) {
        toast.error('Please create a shop first')
        router.push('/dashboard/shop')
        return
      }

      setShop(shopData)
      generateQRCode(shopData.id)
    } catch (error) {
      console.error('Error:', error)
      toast.error('An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const generateQRCode = async (shopId) => {
    setGenerating(true)
    try {
      const response = await fetch(`/api/qr/${shopId}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate QR code')
      }

      setQrData(data.qrCode)
    } catch (error) {
      console.error('Error generating QR code:', error)
      toast.error(error.message || 'Failed to generate QR code')
    } finally {
      setGenerating(false)
    }
  }

  const handleDownload = async () => {
    if (!qrData?.dataUrl) return

    try {
      // Create a canvas with styled frame
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      const size = 800
      const padding = 60
      const framePadding = 40
      const qrSize = size - (padding * 2) - (framePadding * 2)
      
      canvas.width = size
      canvas.height = size + 100 // Extra space for branding

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, size, size)
      gradient.addColorStop(0, '#FFF8F0')
      gradient.addColorStop(1, '#FED7AA')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, size, size + 100)

      // Outer frame
      ctx.fillStyle = '#FFFFFF'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)'
      ctx.shadowBlur = 20
      ctx.fillRect(padding, padding, size - (padding * 2), size - (padding * 2) + 60)
      ctx.shadowBlur = 0

      // Inner frame
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(padding + framePadding, padding + framePadding, qrSize, qrSize)

      // Load and draw QR code
      const qrImage = new Image()
      qrImage.crossOrigin = 'anonymous'
      qrImage.src = qrData.dataUrl
      
      await new Promise((resolve) => {
        qrImage.onload = () => {
          ctx.drawImage(qrImage, padding + framePadding, padding + framePadding, qrSize, qrSize)
          
          // Draw logo in center if available
          if (shop?.image_url) {
            const logoImage = new Image()
            logoImage.crossOrigin = 'anonymous'
            logoImage.src = shop.image_url
            logoImage.onload = () => {
              const logoSize = 80
              const logoX = size / 2 - logoSize / 2
              const logoY = size / 2 - logoSize / 2
              
              // White background for logo
              ctx.fillStyle = '#FFFFFF'
              ctx.fillRect(logoX - 8, logoY - 8, logoSize + 16, logoSize + 16)
              ctx.strokeStyle = '#FED7AA'
              ctx.lineWidth = 4
              ctx.strokeRect(logoX - 8, logoY - 8, logoSize + 16, logoSize + 16)
              
              ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize)
              resolve()
            }
            logoImage.onerror = () => resolve()
          } else {
            resolve()
          }
        }
        qrImage.onerror = () => resolve()
      })

      // Branding text
      ctx.fillStyle = '#EA580C'
      ctx.font = 'bold 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('Pixel Plate', size / 2, size - 20)

      // Download
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `${shop?.slug || 'menu'}-qr-code.png`
        link.href = url
        link.click()
        URL.revokeObjectURL(url)
        toast.success('QR code downloaded!')
      }, 'image/png')
    } catch (error) {
      console.error('Error creating styled QR code:', error)
      // Fallback to simple download
      const link = document.createElement('a')
      link.download = `${shop?.slug || 'menu'}-qr-code.png`
      link.href = qrData.dataUrl
      link.click()
      toast.success('QR code downloaded!')
    }
  }

  const handlePrint = () => {
    if (!qrData?.dataUrl) return

    const printWindow = window.open('', '_blank')
    const logoHtml = shop?.image_url 
      ? `<div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 8px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border: 2px solid #FED7AA; z-index: 10;">
          <img src="${shop.image_url}" alt="${shop?.name}" style="width: 64px; height: 64px; border-radius: 8px; object-fit: cover; display: block;" />
        </div>`
      : ''
    
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR Code - ${shop?.name || 'Menu'}</title>
          <meta charset="utf-8">
          <style>
            * {
              box-sizing: border-box;
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
            
            @page {
              size: A4;
              margin: 15mm;
            }
            
            @media print {
              body {
                margin: 0;
                padding: 0;
                background: white !important;
              }
              
              .container {
                page-break-inside: avoid;
                break-inside: avoid;
                margin: 0 auto;
                max-width: 100%;
              }
              
              .no-print {
                display: none !important;
              }
            }
            
            body {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
              padding: 20px;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: #FAF8F3;
            }
            
            .container {
              background: linear-gradient(135deg, #FFF8F0 0%, #FED7AA 100%);
              padding: 40px;
              border-radius: 24px;
              box-shadow: 0 20px 60px rgba(0,0,0,0.1);
              border: 4px solid #FED7AA;
              width: 100%;
              max-width: 500px;
              text-align: center;
            }
            
            .qr-frame {
              background: white;
              padding: 24px;
              border-radius: 16px;
              box-shadow: inset 0 2px 8px rgba(0,0,0,0.05);
              position: relative;
              display: inline-block;
              margin: 0 auto;
            }
            
            h1 {
              margin: 0 0 30px 0;
              color: #2C2C2C;
              font-size: 28px;
              font-weight: bold;
              text-align: center;
            }
            
            .qr-code {
              position: relative;
              display: inline-block;
              width: 100%;
            }
            
            .qr-code img {
              width: 100%;
              max-width: 400px;
              height: auto;
              border-radius: 12px;
              display: block;
              margin: 0 auto;
            }
            
            .brand {
              margin-top: 20px;
              padding: 8px 16px;
              background: white;
              border-radius: 20px;
              border: 2px solid #FED7AA;
              display: inline-block;
            }
            
            .brand-text {
              color: #EA580C;
              font-size: 12px;
              font-weight: 600;
              margin: 0;
            }
            
            p {
              margin-top: 16px;
              color: #4A4A4A;
              font-size: 14px;
              text-align: center;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>${shop?.name || 'Menu'}</h1>
            <div class="qr-frame">
              <div class="qr-code">
                <img src="${qrData.dataUrl}" alt="QR Code" />
                ${logoHtml}
              </div>
            </div>
            <div class="brand">
              <p class="brand-text">Pixel Plate</p>
            </div>
            <p>Scan to view menu</p>
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    
    // Wait for images to load before printing
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print()
      }, 250)
    }
  }

  const handleCopyLink = async () => {
    if (!qrData?.url) return

    try {
      await navigator.clipboard.writeText(qrData.url)
      setCopied(true)
      toast.success('Link copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Error copying link:', error)
      toast.error('Failed to copy link')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">Loading QR code...</p>
        </div>
      </div>
    )
  }

  if (!shop) {
    return (
      <Card className="p-6 sm:p-8 text-center bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
        <QrCode className="h-12 w-12 mx-auto mb-4 text-orange-500" />
        <h2 className="text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">No Shop Found</h2>
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mb-6">
          Please create a shop first before generating QR codes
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
        <h1 className="text-2xl sm:text-3xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">QR Code</h1>
        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] mt-2">
          Display this QR code in your restaurant for customers to scan and view your menu
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* QR Code Display */}
        <Card className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
              {shop.name}
            </h2>
            
            {generating ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="h-12 w-12 animate-spin text-orange-500 mb-4" />
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">Generating QR code...</p>
              </div>
            ) : qrData ? (
              <>
                {/* Styled QR Code with Frame */}
                <div className="relative inline-block mb-6">
                  {/* Outer Frame */}
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 p-6 sm:p-8 rounded-2xl shadow-2xl border-4 border-orange-200 dark:border-orange-900/50">
                    {/* Inner White Frame */}
                    <div className="bg-white dark:bg-zinc-900 p-4 sm:p-6 rounded-xl shadow-inner">
                      {/* QR Code with Logo Overlay */}
                      <div className="relative inline-block w-full max-w-xs mx-auto">
                        <img
                          src={qrData.dataUrl}
                          alt="QR Code"
                          className="w-full h-auto rounded-lg"
                        />
                        {/* Logo Overlay in Center */}
                        {shop.image_url && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-white dark:bg-zinc-900 rounded-lg p-1.5 sm:p-2 shadow-lg border-2 border-orange-200 dark:border-orange-900/50">
                              <img
                                src={shop.image_url}
                                alt={shop.name}
                                className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg object-cover"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Branding Badge */}
                  <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-white dark:bg-zinc-900 px-4 py-1.5 rounded-full shadow-lg border-2 border-orange-200 dark:border-orange-900/50">
                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-500">
                      Pixel Plate
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4] mb-6 mt-8">
                  Scan this code to view the menu
                </p>
              </>
            ) : (
              <div className="py-12">
                <QrCode className="h-16 w-16 mx-auto mb-4 text-orange-500" />
                <p className="text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                  Failed to generate QR code
                </p>
                <Button
                  onClick={() => generateQRCode(shop.id)}
                  className="mt-4 bg-orange-500 hover:bg-orange-600"
                >
                  Try Again
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Actions */}
        <Card className="p-6 sm:p-8 bg-white dark:bg-zinc-900 border border-orange-200/50 dark:border-orange-900/30">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
            Actions
          </h3>
          
          <div className="space-y-3">
            <Button
              onClick={handleDownload}
              disabled={!qrData || generating}
              className="w-full justify-start bg-orange-500 hover:bg-orange-600"
            >
              <Download className="mr-2 h-4 w-4" />
              Download QR Code
            </Button>

            <Button
              onClick={handlePrint}
              disabled={!qrData || generating}
              variant="outline"
              className="w-full justify-start border-orange-300 dark:border-orange-700"
            >
              <Printer className="mr-2 h-4 w-4" />
              Print QR Code
            </Button>

            <Button
              onClick={handleCopyLink}
              disabled={!qrData || generating}
              variant="outline"
              className="w-full justify-start border-orange-300 dark:border-orange-700"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Menu Link
                </>
              )}
            </Button>

            {qrData?.url && (
              <Button
                onClick={() => window.open(qrData.url, '_blank')}
                variant="outline"
                className="w-full justify-start border-orange-300 dark:border-orange-700"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Public Menu
              </Button>
            )}
          </div>

          {/* Menu URL */}
          {qrData?.url && (
            <div className="mt-6 pt-6 border-t border-orange-200/50 dark:border-orange-900/30">
              <p className="text-xs sm:text-sm font-medium mb-2 text-[#4A4A4A] dark:text-[#D4D4D4]">
                Menu URL:
              </p>
              <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 p-3 rounded-md border border-orange-200/50 dark:border-orange-900/30">
                <p className="text-xs sm:text-sm text-[#2C2C2C] dark:text-[#FAF8F3] break-all flex-1 min-w-0 font-mono">
                  {qrData.url}
                </p>
                <CopyButton text={qrData.url} />
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="mt-6 pt-6 border-t border-orange-200/50 dark:border-orange-900/30">
            <h4 className="text-sm font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">
              How to use:
            </h4>
            <ul className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] space-y-2 list-disc list-inside">
              <li>Download or print the QR code</li>
              <li>Display it prominently in your restaurant</li>
              <li>Customers scan with their phone camera</li>
              <li>They'll see your visual menu instantly</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  )
}

