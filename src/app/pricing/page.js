"use client";

import { HomeFooter } from "@/components/home/home-footer";
import { HomeNav } from "@/components/home/home-nav";
import { HomePageBackground } from "@/components/home/home-page-background";
import { PricingSection } from "@/components/pricing/pricing-section";
import { useLandingAuth } from "@/hooks/use-landing-auth";

export default function PricingPage() {
  const { user, isLoading } = useLandingAuth();

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20">
      <HomePageBackground />
      <HomeNav user={user} isLoading={isLoading} />
      <PricingSection user={user} />
      <HomeFooter />
    </div>
  );
}
