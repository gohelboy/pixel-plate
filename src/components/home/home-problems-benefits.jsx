import { ArrowRight, CheckCircle2, CircleAlert, Sparkles } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "@/components/home/animated-section";
import { Button } from "@/components/ui/button";

const PROBLEM_BENEFIT_ITEMS = [
  {
    problem: "Static catalogs and price lists do not help people decide fast.",
    benefit:
      "Turn plain text into visual, easier-to-understand pages that improve buyer confidence.",
  },
  {
    problem: "Professional product shoots are expensive and slow to maintain.",
    benefit:
      "Generate on-brand AI imagery from your item data so updates stay quick and consistent.",
  },
  {
    problem:
      "Sharing catalogs across channels often creates fragmented experiences.",
    benefit:
      "Publish one mobile-friendly storefront with QR and link sharing so customers always see the latest catalog.",
  },
];

export function HomeProblemsBenefits() {
  return (
    <section id="problems" className="py-24 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <span className="text-orange-600 dark:text-orange-500 font-semibold tracking-wider uppercase text-sm">
              Why this matters
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold mt-3 mb-6 text-[#2C2C2C] dark:text-[#FAF8F3]">
              Problems we solve, outcomes you feel
            </h2>
            <p className="text-xl text-[#6B6B6B] dark:text-[#A3A3A3] leading-relaxed">
              Digithela is designed for teams that need better catalog
              presentation without adding more manual work.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {PROBLEM_BENEFIT_ITEMS.map((item, index) => (
            <AnimatedSection key={item.problem} delay={100 + index * 120}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.14),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.12),transparent_42%)] opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300">
                    <CircleAlert className="w-5 h-5 text-orange-500 shrink-0" />
                    <p className="font-semibold text-base">Problem</p>
                  </div>
                  <span className="rounded-full px-3 py-1 text-xs font-semibold tracking-wide bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300">
                    0{index + 1}
                  </span>
                </div>
                <p className="relative z-10 text-[#4B4B4B] dark:text-zinc-300 leading-relaxed mb-6">
                  {item.problem}
                </p>

                <div className="relative z-10 h-px bg-linear-to-r from-orange-200 via-zinc-200 to-emerald-200 dark:from-orange-500/40 dark:via-zinc-700 dark:to-emerald-500/40 mb-6" />

                <div className="relative z-10 flex items-center gap-2 text-zinc-700 dark:text-zinc-300 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <p className="font-semibold text-base">Benefit</p>
                </div>
                <p className="relative z-10 text-[#4B4B4B] dark:text-zinc-300 leading-relaxed">
                  {item.benefit}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={520}>
          <div className="mt-12 max-w-4xl mx-auto rounded-3xl bg-zinc-900 dark:bg-zinc-800 p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 text-orange-300 mb-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold uppercase tracking-wider">
                  Faster launch, clearer catalogs
                </span>
              </div>
              <p className="text-zinc-100 text-lg">
                Move from static lists to a polished visual storefront in
                minutes.
              </p>
            </div>
            <div className="flex w-full sm:w-auto flex-col sm:flex-row gap-3">
              <Link href="/signup" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto rounded-full bg-orange-500 hover:bg-orange-600 text-white">
                  Start Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="#how-it-works" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto rounded-full border-white/30 bg-transparent text-white hover:bg-white/10"
                >
                  See how it works
                </Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
