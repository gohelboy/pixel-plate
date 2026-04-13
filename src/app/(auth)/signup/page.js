"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { BrandLogo } from "@/components/brand/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

const signupSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const supabase = createClient();

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          router.push("/dashboard");
          router.refresh();
        }
      } catch (error) {
        console.error("Error checking auth:", error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, [router, supabase]);

  const form = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Must match Supabase Dashboard → Authentication → URL Configuration → Redirect URLs.
      // Prefer NEXT_PUBLIC_APP_URL so production builds match your canonical domain (avoids localhost
      // in emails when Site URL / allowlist were misconfigured). Falls back to current origin (e.g. previews).
      const base =
        process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
        window.location.origin;
      const emailRedirectTo = `${base}/login`;
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          emailRedirectTo,
        },
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success(
        "Account created! Please check your email to verify your account.",
      );
      router.push("/login");
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.error("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-orange-500 mx-auto mb-4" />
          <p className="text-[#4A4A4A] dark:text-[#D4D4D4]">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-md">
      {/* Logo and Branding */}
      <div className="flex flex-col items-center gap-3 mb-8">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-orange-100 transition-transform group-hover:scale-110 dark:bg-zinc-900 dark:ring-orange-900/40">
            <BrandLogo size={48} className="rounded-lg" priority />
          </span>
          <span className="text-2xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
            Digithela
          </span>
        </Link>
      </div>

      {/* Signup Card */}
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-orange-200/50 dark:border-orange-900/30 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3]">
            Create an account
          </h1>
          <p className="text-sm sm:text-base text-[#4A4A4A] dark:text-[#D4D4D4]">
            Start building your visual catalog today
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
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      {...field}
                      disabled={isLoading}
                      className="h-11 pr-10 text-[#2C2C2C] dark:text-[#FAF8F3] border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex={-1}
                    >
                      {showPassword
                        ? <EyeOff className="h-4 w-4 text-zinc-500" />
                        : <Eye className="h-4 w-4 text-zinc-500" />}
                    </Button>
                  </div>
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
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Re-enter your password"
                      {...field}
                      disabled={isLoading}
                      className="h-11 pr-10 text-[#2C2C2C] dark:text-[#FAF8F3] border-orange-200 dark:border-orange-900/50 focus:border-orange-500 dark:focus:border-orange-500"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      tabIndex={-1}
                    >
                      {showConfirmPassword
                        ? <EyeOff className="h-4 w-4 text-zinc-500" />
                        : <Eye className="h-4 w-4 text-zinc-500" />}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-11 bg-orange-500 hover:bg-orange-600 text-white font-medium shadow-md hover:shadow-lg transition-all group"
              disabled={isLoading}
            >
              {isLoading
                ? <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating account...
                  </>
                : <>
                    Create account
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </>}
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
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-orange-600 dark:text-orange-500 hover:text-orange-700 dark:hover:text-orange-400 transition-colors"
          >
            Sign in instead
          </Link>
        </p>

        <p className="text-xs text-center text-[#6B6B6B] dark:text-[#A3A3A3] pt-2">
          By creating an account, you agree to our Terms of Service and Privacy
          Policy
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
  );
}
