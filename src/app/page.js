"use client";

import { HomeCta } from "@/components/home/home-cta";
import { HomeFeatures } from "@/components/home/home-features";
import { HomeFooter } from "@/components/home/home-footer";
import { HomeHero } from "@/components/home/home-hero";
import { HomeHowItWorks } from "@/components/home/home-how-it-works";
import { HomeNav } from "@/components/home/home-nav";
import { HomePageBackground } from "@/components/home/home-page-background";
import { HomeProblemsBenefits } from "@/components/home/home-problems-benefits";
import { useLandingAuth } from "@/hooks/use-landing-auth";

export default function Home() {
  const { user, isLoading } = useLandingAuth();

  return (
    <div className="min-h-screen bg-[#FAF8F3] dark:bg-[#0A0A0A] selection:bg-orange-500/20">
      <HomePageBackground />
      <HomeNav user={user} isLoading={isLoading} />
      <HomeHero user={user} isLoading={isLoading} />
      <HomeHowItWorks />
      <HomeProblemsBenefits />
      <HomeFeatures />
      <HomeCta />
      <HomeFooter />
    </div>
  );
}
