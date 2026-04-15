import { AnimatedSection } from "@/components/home/animated-section";
import {
  FEATURE_GRID_ITEMS,
} from "@/lib/home/landing-content";
import {
  Camera,
  Image as ImageIcon,
  Palette,
  Store,
} from "lucide-react";

export function HomeFeatures() {
  return (
    <section id="features" className="py-24 bg-white dark:bg-[#0F0F0F]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-20">
            <span className="text-orange-600 dark:text-orange-500 font-semibold tracking-wider uppercase text-sm">
              Why Digithela?
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-6 text-[#2C2C2C] dark:text-[#FAF8F3]">
              Everything you need to scale
            </h2>
            <p className="text-xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto">
              Powerful tools for modern businesses to increase engagement and
              sales.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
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
                  on-brand, photorealistic images of your products and services
                  from names and descriptions.
                </p>
              </div>
              <div className="absolute right-0 bottom-0 w-2/3 h-2/3 bg-linear-to-tl from-orange-100/50 to-transparent dark:from-orange-900/20 rounded-tl-[100px] translate-x-1/3 translate-y-1/3 group-hover:translate-x-1/4 group-hover:translate-y-1/4 transition-transform duration-500" />
              <ImageIcon className="absolute right-8 bottom-8 w-32 h-32 text-orange-200 dark:text-orange-900/30 opacity-50 group-hover:scale-110 transition-transform duration-500" />
            </div>
          </AnimatedSection>

          {FEATURE_GRID_ITEMS.map((feature, i) => (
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

          <AnimatedSection className="md:col-span-2 lg:col-span-4" delay={900}>
            <div className="h-full bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-8 relative overflow-hidden group text-white">
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-4 text-orange-400 font-medium">
                    <Store className="w-5 h-5" />
                    <span>Built for Every Business</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Not Just Food — List Anything</h3>
                  <p className="text-zinc-400">
                    Restaurants, clinics, salons, retail stores, freelancers —
                    any business can create a stunning digital catalog with
                    branded themes, UPI payments & analytics.
                  </p>
                </div>
                <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <Palette className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="absolute inset-0 bg-linear-to-r from-zinc-900 to-transparent z-0" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
