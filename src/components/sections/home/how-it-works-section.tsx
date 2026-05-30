"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { HOW_IT_WORKS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function HowItWorksSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!lineRef.current || reducedMotion) return;

    gsap.fromTo(
      lineRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: lineRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
        },
      }
    );
  }, [reducedMotion]);

  return (
    <section className="relative py-24 lg:py-32" id="how-it-works">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-gold-500/30 text-[#F5B700]">
            How It Works
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            From contribution to African AI
          </h2>
        </ScrollReveal>

        <div className="relative mt-16">
          <div
            ref={lineRef}
            className="absolute left-0 top-8 hidden h-0.5 w-full origin-left bg-gradient-to-r from-emerald-500 via-violet-500 to-orange-500 lg:block"
          />

          <ScrollReveal className="grid gap-8 md:grid-cols-3 lg:grid-cols-5" stagger={0.15}>
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex size-16 items-center justify-center rounded-full border border-emerald-500/30 bg-[#050505] font-heading text-lg font-bold text-emerald-400">
                  {step.step}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
