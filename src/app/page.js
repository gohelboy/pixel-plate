'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { 
  Camera, 
  Sparkles, 
  QrCode, 
  Smartphone, 
  Clock, 
  DollarSign,
  CheckCircle2,
  ArrowRight,
  Menu,
  Upload,
  Image as ImageIcon,
  Globe,
  Zap,
  Shield,
  Users,
  TrendingUp,
  Palette,
  FileText,
  Store,
  Wand2,
  Eye,
  Share2,
  BarChart3,
  Settings,
  Heart,
  Coffee,
  Pizza,
  Utensils,
  Search,
} from 'lucide-react'

// Intersection Observer hook for animations (performance optimized)
function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [hasIntersected, setHasIntersected] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof window === 'undefined') return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (prefersReducedMotion) {
      setIsIntersecting(true)
      setHasIntersected(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsIntersecting(true)
            setHasIntersected(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
        ...options,
      }
    )

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [])

  return [ref, isIntersecting || hasIntersected]
}

// Animated component wrapper
function AnimatedSection({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useIntersectionObserver()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        setUser(user)
      } catch (error) {
        console.error('Error checking user:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkUser()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#1A1A1A]">
      {/* Navigation */}
      <nav className="border-b border-orange-200/50 bg-[#FAF8F3]/95 backdrop-blur-sm dark:bg-[#1A1A1A]/95 sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-md">
                <Menu className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Pixel Plate</span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/shops">
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-[#2C2C2C] dark:text-[#FAF8F3] hover:text-orange-600">
                  Browse Shops
                </Button>
              </Link>
              {!isLoading && (
                <>
                  {!user ? (
                    <>
                      <Link href="/login">
                        <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-[#2C2C2C] dark:text-[#FAF8F3] hover:text-orange-600">
                          Sign In
                        </Button>
                      </Link>
                      <Link href="/signup">
                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-md">Get Started</Button>
                      </Link>
                    </>
                  ) : (
                    <Link href="/dashboard">
                      <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white border-0 shadow-md">Go to Dashboard</Button>
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
          <AnimatedSection delay={0}>
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs sm:text-sm font-medium border border-orange-200 dark:border-orange-800">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4" />
              Powered by AI
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
              Transform Your Menu Into a
              <span className="block sm:inline">
                <span className="text-orange-600 dark:text-orange-500">
                  {' '}Visual Experience
                </span>
              </span>
          </h1>
          </AnimatedSection>
          
          <AnimatedSection delay={200}>
            <p className="text-lg sm:text-xl md:text-2xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-2xl mx-auto leading-relaxed px-4">
              Upload your menu, and we'll create beautiful AI-generated images for every item. 
              Give your customers the visual menu they deserve.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={300}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-2 sm:pt-4 px-4">
              {!isLoading && (
                <>
                  {user ? (
                    <Link href="/dashboard" className="w-full sm:w-auto">
                      <Button 
                        size="lg" 
                        className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl group hover:scale-105 transition-all"
                      >
                        Go to Dashboard
                        <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  ) : (
                    <>
                      <Link href="/signup" className="w-full sm:w-auto">
                        <Button 
                          size="lg" 
                          className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl group hover:scale-105 transition-all"
                        >
                          Start Free Trial
                          <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                      <Link href="#features" className="w-full sm:w-auto">
                        <Button 
                          size="lg" 
                          variant="outline" 
                          className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto border-2 border-[#2C2C2C] dark:border-[#FAF8F3] text-[#2C2C2C] dark:text-[#FAF8F3] hover:bg-[#2C2C2C] hover:text-[#FAF8F3] dark:hover:bg-[#FAF8F3] dark:hover:text-[#2C2C2C]"
                        >
                          Learn More
                        </Button>
                      </Link>
                    </>
                  )}
                </>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={400}>
            <p className="text-xs sm:text-sm text-[#6B6B6B] dark:text-[#A3A3A3] pt-2 sm:pt-4">
              No credit card required • Set up in minutes
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 bg-white dark:bg-[#1A1A1A]">
        <AnimatedSection>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
              How It Works
            </h2>
            <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-2xl mx-auto px-4">
              Get your visual menu live in just 3 simple steps
            </p>
          </div>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              { 
                step: '1', 
                icon: Upload, 
                title: 'Upload Menu Photo', 
                desc: 'Take a clear photo of your menu or upload an image file. Our AI will automatically detect and extract all items.',
                color: 'from-blue-500 to-blue-600'
              },
              { 
                step: '2', 
                icon: Wand2, 
                title: 'AI Extracts & Enhances', 
                desc: 'AI analyzes your menu, extracts items, prices, and descriptions. Optionally generate photorealistic food images for each item.',
                color: 'from-purple-500 to-purple-600'
              },
              { 
                step: '3', 
                icon: QrCode, 
                title: 'Share with QR Code', 
                desc: 'Get a branded QR code to display in your restaurant. Customers scan and instantly see your beautiful visual menu.',
                color: 'from-orange-500 to-orange-600'
              },
            ].map((step, index) => (
              <AnimatedSection key={step.step} delay={index * 150}>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/30 dark:to-orange-800/30 flex items-center justify-center border-4 border-white dark:border-[#1A1A1A] shadow-lg">
                    <span className="text-lg font-bold text-orange-600 dark:text-orange-500">{step.step}</span>
                  </div>
                  <Card className="p-6 sm:p-8 border-2 border-orange-200 dark:border-orange-900/30 hover:border-orange-400 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-xl group h-full bg-[#FAF8F3] dark:bg-[#1A1A1A] pt-12">
                    <div className={`h-14 w-14 sm:h-16 sm:w-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                      <step.icon className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold mb-3 text-[#2C2C2C] dark:text-[#FAF8F3]">{step.title}</h3>
                    <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] leading-relaxed">
                      {step.desc}
                    </p>
                  </Card>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 bg-[#FAF8F3] dark:bg-[#1A1A1A]">
        <AnimatedSection>
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
              Powerful Features
            </h2>
            <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-2xl mx-auto px-4">
              Everything you need to create, manage, and share stunning visual menus
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {[
            { icon: Camera, title: 'AI Menu Extraction', desc: 'Upload a photo of your menu. Our AI automatically extracts all items, descriptions, and prices with incredible accuracy.', color: 'from-blue-500 to-blue-600' },
            { icon: ImageIcon, title: 'AI Image Generation', desc: 'Generate photorealistic food images for every menu item using advanced AI. No photography needed.', color: 'from-purple-500 to-purple-600' },
            { icon: QrCode, title: 'Branded QR Codes', desc: 'Get beautiful, branded QR codes with your logo. Download, print, or share digitally with customers.', color: 'from-orange-500 to-orange-600' },
            { icon: Globe, title: 'Public Menu Pages', desc: 'Beautiful, mobile-optimized menu pages that customers can access via QR code or direct link.', color: 'from-green-500 to-green-600' },
            { icon: Store, title: 'Shop Branding', desc: 'Add your logo, banner, and shop details. Customize colors and create a unique brand identity.', color: 'from-pink-500 to-pink-600' },
            { icon: FileText, title: 'Menu Management', desc: 'Easily edit items, update prices, activate/deactivate items, and organize your menu items.', color: 'from-indigo-500 to-indigo-600' },
            { icon: DollarSign, title: 'Multi-Currency Support', desc: 'Choose from 20+ currencies. Prices automatically display in your selected currency format.', color: 'from-yellow-500 to-yellow-600' },
            { icon: Search, title: 'Search & Filter', desc: 'Customers can quickly search and filter menu items. Find what they want in seconds.', color: 'from-teal-500 to-teal-600' },
            { icon: Share2, title: 'Easy Sharing', desc: 'Share your menu via QR code, direct link, or embed. Works on any device, anywhere.', color: 'from-red-500 to-red-600' },
          ].map((feature, index) => (
            <AnimatedSection key={feature.title} delay={index * 100}>
              <Card className="p-5 sm:p-6 border-2 border-orange-200 dark:border-orange-900/30 hover:border-orange-400 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-lg hover:scale-105 group h-full bg-white dark:bg-zinc-900">
                <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 shadow-md transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">{feature.title}</h3>
                <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white dark:bg-[#1A1A1A] py-12 sm:py-20 border-y border-orange-200/50 dark:border-orange-900/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-12 sm:mb-16">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
                  Why Choose Pixel Plate?
                </h2>
                <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] px-4">
                  Solve menu anxiety and help customers make better decisions
                </p>
              </div>
            </AnimatedSection>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                { icon: TrendingUp, title: 'Increase Sales', desc: 'Beautiful food images encourage customers to try new items and order more. Visual appeal drives purchases.', delay: 0 },
                { icon: Clock, title: 'Reduce Decision Time', desc: 'Visual menus help customers decide faster, reducing wait times and improving service efficiency.', delay: 100 },
                { icon: Zap, title: 'No Photography Needed', desc: 'Skip expensive photo shoots. AI generates professional-quality, photorealistic images instantly.', delay: 200 },
                { icon: Settings, title: 'Easy Updates', desc: 'Change prices, add items, or update descriptions anytime. No printing costs or design fees.', delay: 300 },
                { icon: Shield, title: 'Contactless Experience', desc: 'QR code menus are hygienic and modern. Perfect for today\'s health-conscious dining experience.', delay: 400 },
                { icon: Palette, title: 'Full Customization', desc: 'Use AI-generated images or upload your own. Control every aspect of your menu presentation.', delay: 500 },
                { icon: Smartphone, title: 'Mobile Optimized', desc: 'Your menu looks perfect on any device. Responsive design ensures great experience everywhere.', delay: 600 },
                { icon: Users, title: 'Customer Friendly', desc: 'Search functionality, clear pricing, and beautiful visuals make ordering easy and enjoyable.', delay: 700 },
                { icon: BarChart3, title: 'Business Insights', desc: 'Track your menus and items. Manage multiple menus and see what\'s popular with customers.', delay: 800 },
              ].map((benefit) => (
                <AnimatedSection key={benefit.title} delay={benefit.delay}>
                  <Card className="p-5 sm:p-6 border border-orange-200/50 dark:border-orange-900/30 hover:border-orange-400 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-lg group h-full bg-[#FAF8F3] dark:bg-[#1A1A1A]">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shrink-0 shadow-md transition-transform group-hover:scale-110">
                        <benefit.icon className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-base sm:text-lg mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">{benefit.title}</h3>
                        <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4] leading-relaxed">
                          {benefit.desc}
                        </p>
                      </div>
                    </div>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="bg-[#FAF8F3] dark:bg-[#1A1A1A] py-12 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-[#2C2C2C] dark:text-[#FAF8F3]">
                Perfect For
              </h2>
              <p className="text-lg sm:text-xl text-[#4A4A4A] dark:text-[#D4D4D4] max-w-2xl mx-auto px-4">
                Whether you run a small cafe or a large restaurant chain
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {[
              { icon: Store, title: 'Restaurants', desc: 'Full-service restaurants, cafes, and bistros' },
              { icon: Coffee, title: 'Coffee Shops', desc: 'Cafes, coffee houses, and beverage shops' },
              { icon: Utensils, title: 'Food Trucks', desc: 'Mobile food vendors and pop-up stands' },
              { icon: Pizza, title: 'Quick Service', desc: 'Fast food, pizza places, and takeout joints' },
            ].map((useCase, index) => (
              <AnimatedSection key={useCase.title} delay={index * 100}>
                <Card className="p-5 sm:p-6 text-center border-2 border-orange-200 dark:border-orange-900/30 hover:border-orange-400 dark:hover:border-orange-700 transition-all duration-300 hover:shadow-lg hover:scale-105 group bg-white dark:bg-zinc-900">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mx-auto mb-4 shadow-md transition-transform group-hover:scale-110 group-hover:rotate-3">
                    <useCase.icon className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2C2C2C] dark:text-[#FAF8F3]">{useCase.title}</h3>
                  <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
                    {useCase.desc}
                  </p>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <AnimatedSection>
          <Card className="p-8 sm:p-12 md:p-16 bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-2xl">
            <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Ready to Transform Your Menu?
              </h2>
              <p className="text-lg sm:text-xl text-orange-50">
                Join restaurants and food vendors who are already using Pixel Plate to delight their customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto bg-white text-orange-600 hover:bg-orange-50 shadow-lg group hover:scale-105 transition-transform"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/login" className="w-full sm:w-auto">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-white/10 border-white/30 text-white hover:bg-white/20 w-full sm:w-auto backdrop-blur-sm"
                  >
                    Sign In
                  </Button>
                </Link>
              </div>
              <p className="text-xs sm:text-sm text-orange-100 pt-4">
                No credit card required • Setup in 5 minutes
              </p>
            </div>
          </Card>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="border-t border-orange-200/50 dark:border-orange-900/30 bg-white dark:bg-[#1A1A1A] py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md">
                  <Menu className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">Pixel Plate</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4] leading-relaxed">
                Transform your menu into a visual experience with AI-powered food images.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-[#2C2C2C] dark:text-[#FAF8F3]">Product</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                <li><Link href="#features" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Pricing</Link></li>
                <li><Link href="/examples" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Examples</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-[#2C2C2C] dark:text-[#FAF8F3]">Company</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                <li><Link href="/about" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">About</Link></li>
                <li><Link href="/blog" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base text-[#2C2C2C] dark:text-[#FAF8F3]">Account</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
                <li><Link href="/login" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Sign In</Link></li>
                <li><Link href="/signup" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Sign Up</Link></li>
                <li><Link href="/dashboard" className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-orange-200/50 dark:border-orange-900/30 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-[#6B6B6B] dark:text-[#A3A3A3]">
            <p>&copy; {new Date().getFullYear()} Pixel Plate. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
