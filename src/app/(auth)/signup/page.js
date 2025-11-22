'use client'

import { Button } from '@/components/ui/button'
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { createClient } from '@/lib/supabase/client'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, CheckCircle2, Loader2, Lock, Mail, Menu, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as z from 'zod'

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Password must be at least 6 characters'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export default function SignupPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const supabase = createClient()

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (user) {
          router.push('/dashboard')
          router.refresh()
        }
      } catch (error) {
        console.error('Error checking auth:', error)
      } finally {
        setIsCheckingAuth(false)
      }
    }

    checkAuth()
  }, [router, supabase])

  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      })

      if (error) {
        toast.error(error.message)
        return
      }

      toast.success('Account created! Please check your email to verify your account.')
      router.push('/login')
    } catch (error) {
      toast.error('An unexpected error occurred')
      console.error('Signup error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F3] dark:bg-[#1A1A1A]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">Checking authentication...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] relative overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[400px] w-[400px] rounded-full bg-orange-400/20 blur-[100px] dark:bg-orange-900/20"></div>
      </div>
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <div className="container mx-auto max-w-md">
        {/* Logo and Branding */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
              <Menu className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">pexelplate</span>
          </Link>
        </div>

        {/* Signup Card */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-orange-200/50 dark:border-orange-900/30 shadow-xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
              Create an account
            </h1>
            <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
              Start transforming your menu today
            </p>
          </div>

           

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#2C2C2C] dark:text-[#FAF8F3] font-medium flex items-center gap-2">
                      <Mail className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                      Email address
                    </FormLabel>
                    <Input
                      type="email"
                      placeholder="you@example.com"
                      {...field}
                      disabled={isLoading}
                      className="h-11 text-[#2C2C2C] dark:text-[#FAF8F3] border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#2C2C2C] dark:text-[#FAF8F3] font-medium flex items-center gap-2">
                      <Lock className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                      Password
                    </FormLabel>
                    <Input
                      type="password"
                      placeholder="Create a strong password"
                      {...field}
                      disabled={isLoading}
                      className="h-11 text-[#2C2C2C] dark:text-[#FAF8F3] border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <FormMessage />
                    <p className="text-xs text-[#6B6B6B] dark:text-[#A3A3A3] mt-1">
                      Must be at least 6 characters
                    </p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[#2C2C2C] dark:text-[#FAF8F3] font-medium flex items-center gap-2">
                      <Lock className="h-4 w-4 text-orange-600 dark:text-orange-500" />
                      Confirm Password
                    </FormLabel>
                    <Input
                      type="password"
                      placeholder="Re-enter your password"
                      {...field}
                      disabled={isLoading}
                      className="h-11 text-[#2C2C2C] dark:text-[#FAF8F3] border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full h-11 bg-orange-500 hover:bg-orange-600 text-white font-medium shadow-md hover:shadow-lg transition-all group"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create account
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </form>
          </Form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-orange-200 dark:border-orange-900/30" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white dark:bg-zinc-900 px-2 text-[#6B6B6B] dark:text-[#A3A3A3]">
                Already have an account?
              </span>
            </div>
          </div>

          <p className="text-center text-sm text-[#4A4A4A] dark:text-[#D4D4D4]">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-semibold text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
            >
              Sign in instead
            </Link>
          </p>

          <p className="text-xs text-center text-[#6B6B6B] dark:text-[#A3A3A3] pt-2">
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-6">
          <Link
            href="/"
            className="text-sm text-[#6B6B6B] dark:text-[#A3A3A3] hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>
      </div>
    </div>
  )
}
