"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

type ScrollRevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  stagger?: number;
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 1,
  stagger = 0.08,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current || reducedMotion) return;

    const el = ref.current;
    const targets = el.children.length > 1 ? el.children : [el];

    const fromVars: gsap.TweenVars = { opacity: 0, duration, delay, ease: "power3.out" };
    if (direction === "up") fromVars.y = 60;
    if (direction === "down") fromVars.y = -60;
    if (direction === "left") fromVars.x = 60;
    if (direction === "right") fromVars.x = -60;

    gsap.fromTo(
      targets,
      fromVars,
      {
        opacity: 1,
        x: 0,
        y: 0,
        stagger,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill();
      });
    };
  }, [delay, direction, duration, reducedMotion, stagger]);

  return (
    <div ref={ref} className={cn(className, reducedMotion && "opacity-100")}>
      {children}
    </div>
  );
}
