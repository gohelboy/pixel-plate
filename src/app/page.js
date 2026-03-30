"use client";

import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { createClient } from "@/lib/supabase/client";
import {
  ArrowRight,
  Camera,
  DollarSign,
  FileText,
  Image as ImageIcon,
  Menu,
  Palette,
  QrCode,
  Share2,
  Smartphone,
  Sparkles,
  Store,
  Upload,
  Wand2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

// Animated component wrapper
function AnimatedSection({ children, delay = 0, className = "" }) {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 cubic-bezier(0.22, 1, 0.36, 1) ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-95"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export default function Home() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        setUser(user);
      } catch (error) {
        console.error("Error checking user:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkUser();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20">
      {/* Background Pattern */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-orange-400 opacity-20 blur-[100px] dark:opacity-10"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <div className="w-full max-w-5xl bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-orange-100 dark:border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-none transition-all duration-300 hover:shadow-lg hover:bg-white/90 dark:hover:bg-zinc-900/90">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-md ring-2 ring-white dark:ring-zinc-900">
                <Menu className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#2C2C2C] dark:text-[#FAF8F3]">
                pexelplate
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6B6B6B] dark:text-[#A3A3A3]">
              <Link
                href="#how-it-works"
                className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                How it Works
              </Link>
              <Link
                href="#features"
                className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                Features
              </Link>
              <Link
                href="/shops"
                className="hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
              >
                Browse Shops
              </Link>
            </div>

            <div className="flex items-center gap-3">
              {!isLoading && (
                <>
                  {!user ? (
                    <>
                      <Link href="/login" className="hidden sm:inline-block">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#2C2C2C] dark:text-[#FAF8F3] hover:text-orange-600 font-medium rounded-full px-5"
                        >
                          Sign In
                        </Button>
                      </Link>
                      <Link href="/signup">
                        <Button
                          size="sm"
                          className="rounded-full bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-lg px-6 font-medium transition-all hover:scale-105"
                        >
                          Get Started
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <Link href="/dashboard">
                      <Button
                        size="sm"
                        className="rounded-full bg-orange-500 hover:bg-orange-600 text-white shadow-md px-6 font-medium transition-all hover:scale-105"
                      >
                        Dashboard
                      </Button>
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <AnimatedSection delay={0}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md border border-orange-200/60 dark:border-orange-500/20 text-orange-700 dark:text-orange-400 text-sm font-medium shadow-sm mb-4 hover:scale-105 transition-transform cursor-default">
                <Sparkles className="h-4 w-4 animate-pulse" />
                <span>AI-Powered</span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1] text-[#2C2C2C] dark:text-[#FAF8F3] mb-6">
                Menu items that <br className="hidden sm:block" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 animate-gradient">
                  look delicious.
                </span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-xl sm:text-2xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed font-light">
                Turn your text-based menu into a visual masterpiece. Boost
                appetite and sales with AI-generated food photography.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                {!isLoading && (
                  <>
                    {user ? (
                      <Link href="/dashboard" className="w-full sm:w-auto">
                        <Button
                          size="lg"
                          className="h-14 px-8 text-lg rounded-full w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                        >
                          Go to Dashboard
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                    ) : (
                      <>
                        <Link href="/signup" className="w-full sm:w-auto">
                          <Button
                            size="lg"
                            className="h-14 px-8 text-lg rounded-full w-full sm:w-auto bg-[#2C2C2C] dark:bg-white text-white dark:text-[#2C2C2C] hover:bg-orange-600 dark:hover:bg-orange-100 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                          >
                            Start for Free
                            <ArrowRight className="ml-2 h-5 w-5" />
                          </Button>
                        </Link>
                        <Link href="#how-it-works" className="w-full sm:w-auto">
                          <Button
                            size="lg"
                            variant="outline"
                            className="h-14 px-8 text-lg rounded-full w-full sm:w-auto border-2 border-[#2C2C2C]/10 dark:border-white/10 bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm hover:bg-white dark:hover:bg-zinc-900 transition-all"
                          >
                            See How it Works
                          </Button>
                        </Link>
                      </>
                    )}
                  </>
                )}
              </div>
            </AnimatedSection>

            {/* Social Proof / Trusted By */}
            <AnimatedSection delay={600}>
              <div className="pt-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                <p className="text-sm font-medium text-[#6B6B6B] dark:text-[#A3A3A3] mb-6 uppercase tracking-wider">
                  Trusted by innovative restaurants
                </p>
                <div className="flex flex-wrap justify-center gap-8 sm:gap-16 items-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-24 bg-black/10 dark:bg-white/10 rounded animate-pulse"
                    ></div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Abstract Decorative Elements */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-64 h-64 bg-orange-300/20 rounded-full blur-3xl -z-10 animate-float-delayed hidden lg:block"></div>
        <div className="absolute top-1/3 right-10 -translate-y-1/2 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl -z-10 animate-float hidden lg:block"></div>
      </section>

      {/* How It Works Section (Glassmorphic) */}
      <section id="how-it-works" className="py-24 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-[#2C2C2C] dark:text-[#FAF8F3]">
                Three Steps to Visual Magic
              </h2>
              <p className="text-xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto">
                We've simplified the process so you can focus on cooking while
                we handle the presentation.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-orange-200 dark:via-orange-800 to-transparent -z-10"></div>

            {[
              {
                step: "01",
                icon: Upload,
                title: "Upload Menu",
                desc: "Simply snap a photo of your physical menu or upload a PDF/Image file.",
                color: "bg-blue-500",
              },
              {
                step: "02",
                icon: Wand2,
                title: "AI Processing",
                desc: "Our AI identifies items, descriptions, and prices, then generates stunning images.",
                color: "bg-purple-500",
              },
              {
                step: "03",
                icon: QrCode,
                title: "Launch & Share",
                desc: "Get your unique QR code and start showcasing your new visual menu instantly.",
                color: "bg-orange-500",
              },
            ].map((item, index) => (
              <AnimatedSection
                key={item.step}
                delay={index * 200}
                className="h-full"
              >
                <div className="relative group h-full">
                  <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col justify-center">
                    <div className="flex flex-col items-center text-center">
                      <div
                        className={`w-16 h-16 rounded-2xl ${item.color} text-white flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                      >
                        <item.icon className="w-8 h-8" />
                      </div>
                      <div className="absolute top-8 right-8 text-4xl font-black text-zinc-100 dark:text-zinc-800 -z-0 select-none">
                        {item.step}
                      </div>
                      <h3 className="text-2xl font-bold mb-4 text-[#2C2C2C] dark:text-[#FAF8F3] relative z-10">
                        {item.title}
                      </h3>
                      <p className="text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed relative z-10">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Features Section */}
      <section id="features" className="py-24 bg-white dark:bg-[#0F0F0F]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-20">
              <span className="text-orange-600 dark:text-orange-500 font-semibold tracking-wider uppercase text-sm">
                Why pexelplate?
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-6 text-[#2C2C2C] dark:text-[#FAF8F3]">
                Everything you need to scale
              </h2>
              <p className="text-xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto">
                Powerful tools designed for modern restaurants to increase
                engagement and sales.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Large Featured Card */}
            <AnimatedSection
              className="md:col-span-2 lg:col-span-2 lg:row-span-2"
              delay={0}
            >
              <div className="h-full bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 lg:p-12 overflow-hidden relative group border border-zinc-100 dark:border-zinc-800 hover:border-orange-200 dark:hover:border-orange-900 transition-colors">
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-6">
                    <Camera className="w-6 h-6" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4 dark:text-white">
                    AI Photography Studio
                  </h3>
                  <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-md">
                    No photographer? No problem. Our advanced AI generates
                    mouth-watering, photorealistic images of your exact dishes
                    based on their descriptions.
                  </p>
                </div>
                <div className="absolute right-0 bottom-0 w-2/3 h-2/3 bg-gradient-to-tl from-orange-100/50 to-transparent dark:from-orange-900/20 rounded-tl-[100px] translate-x-1/3 translate-y-1/3 group-hover:translate-x-1/4 group-hover:translate-y-1/4 transition-transform duration-500"></div>
                <ImageIcon className="absolute right-8 bottom-8 w-32 h-32 text-orange-200 dark:text-orange-900/30 opacity-50 group-hover:scale-110 transition-transform duration-500" />
              </div>
            </AnimatedSection>

            {/* Feature Cards */}
            {[
              {
                title: "Instant QR Codes",
                desc: "Generate branded QR codes instantly.",
                icon: QrCode,
                className: "",
              },
              {
                title: "Mobile Optimized",
                desc: "Looks perfect on every phone.",
                icon: Smartphone,
                className: "",
              },
              {
                title: "Multi-Currency",
                desc: "Support for 20+ global currencies.",
                icon: DollarSign,
                className: "",
              },
              {
                title: "Menu Management",
                desc: "Edit items and prices in real-time.",
                icon: FileText,
                className: "",
              },
            ].map((feature, i) => (
              <AnimatedSection
                key={feature.title}
                className={`md:col-span-1 ${feature.className}`}
                delay={100 + i * 100}
              >
                <div className="h-full bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-100 dark:border-zinc-800 hover:shadow-lg hover:border-orange-200 dark:hover:border-orange-900 transition-all group">
                  <feature.icon className="w-8 h-8 text-orange-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-bold mb-2 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                    {feature.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}

            {/* Wide Card */}
            <AnimatedSection
              className="md:col-span-2 lg:col-span-4"
              delay={500}
            >
              <div className="h-full bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-8 relative overflow-hidden group text-white">
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-4 text-orange-400 font-medium">
                      <Store className="w-5 h-5" />
                      <span>Shop Branding</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">
                      Your Brand, Your Way
                    </h3>
                    <p className="text-zinc-400">
                      Customize colors, banners, and layouts to match your
                      restaurant's unique identity.
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Palette className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 to-transparent z-0"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section (Redesigned) */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-[2.5rem] p-8 sm:p-16 text-center text-white shadow-2xl relative overflow-hidden">
              {/* Background Pattern for CTA */}
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

              <div className="relative z-10 space-y-8">
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                  Ready to upgrade your menu?
                </h2>
                <p className="text-xl text-orange-50 max-w-2xl mx-auto">
                  Join thousands of restaurants using AI to drive more sales and
                  delight customers.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Link href="/signup">
                    <Button
                      size="lg"
                      className="h-14 px-8 text-lg rounded-full bg-white text-orange-600 hover:bg-zinc-100 shadow-lg hover:scale-105 transition-all"
                    >
                      Get Started Free
                    </Button>
                  </Link>
                  <Link href="/shops">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-14 px-8 text-lg rounded-full border-2 border-white/30 bg-transparent text-white hover:bg-white/10 backdrop-blur-sm"
                    >
                      Browse Examples
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-950 pt-20 pb-10 border-t border-zinc-100 dark:border-zinc-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                  <Menu className="h-4 w-4 text-white" />
                </div>
                <span className="text-xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
                  pexelplate
                </span>
              </Link>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mb-6">
                The world's first AI-powered visual menu platform. We help
                restaurants sell more by showing food at its best.
              </p>
              <div className="flex gap-4">
                {/* Social Icons Placeholders */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center hover:bg-orange-100 dark:hover:bg-orange-900/30 hover:text-orange-600 transition-colors cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6 dark:text-white">Product</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400">
                <li>
                  <Link
                    href="#features"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/showcase"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Showcase
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 dark:text-white">Company</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-orange-500 transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 dark:text-white">Legal</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400">
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-zinc-100 dark:border-zinc-900 pt-8 text-center text-zinc-400 text-sm">
            <p>
              &copy; {new Date().getFullYear()}{" "}
              <Link
                href="https://dwarkesh.vercel.app/"
                target="_blank"
                className="hover:text-orange-500 transition-colors"
              >
                @gohelboy
              </Link>
              . All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
