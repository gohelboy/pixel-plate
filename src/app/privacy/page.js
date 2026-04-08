"use client";

import { HomeFooter } from "@/components/home/home-footer";
import { HomeNav } from "@/components/home/home-nav";
import { HomePageBackground } from "@/components/home/home-page-background";
import { PrivacyContent } from "@/components/legal/privacy-content";
import { useLandingAuth } from "@/hooks/use-landing-auth";

export default function PrivacyPage() {
  const { user, isLoading } = useLandingAuth();

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20">
      <HomePageBackground />
      <HomeNav user={user} isLoading={isLoading} />
      <main className="relative z-10 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-3xl mx-auto mb-12 text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl font-bold text-[#2C2C2C] dark:text-[#FAF8F3] text-balance">
              Privacy Policy
            </h1>
            <p className="mt-4 text-lg text-[#6B6B6B] dark:text-[#A3A3A3]">
              How we handle your data on Digithela.
            </p>
          </header>
          <PrivacyContent />
        </div>
      </main>
      <HomeFooter />
    </div>
  );
}
