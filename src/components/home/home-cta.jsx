import { AnimatedSection } from "@/components/home/animated-section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function HomeCta() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-orange-500 to-orange-600 rounded-[2.5rem] p-8 sm:p-16 text-center text-white shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                Ready to upgrade your catalog?
              </h2>
              <p className="text-xl text-orange-50 max-w-2xl mx-auto">
                Join teams and businesses using AI to present offerings clearly
                and convert more visitors.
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
  );
}
