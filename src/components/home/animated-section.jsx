"use client";

import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export function AnimatedSection({ children, delay = 0, className = "" }) {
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
