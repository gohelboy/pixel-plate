import { AnimatedSection } from "@/components/home/animated-section";
import { HOW_IT_WORKS_STEPS } from "@/lib/home/landing-content";

export function HomeHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-[#2C2C2C] dark:text-[#FAF8F3]">
              Three Steps to Visual Magic
            </h2>
            <p className="text-xl text-[#6B6B6B] dark:text-[#A3A3A3] max-w-2xl mx-auto">
              We&apos;ve simplified the process so you can focus on cooking while
              we handle the presentation.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-transparent via-orange-200 dark:via-orange-800 to-transparent -z-10" />

          {HOW_IT_WORKS_STEPS.map((item, index) => (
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
  );
}
