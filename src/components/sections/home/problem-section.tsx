"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GlowCard } from "@/components/animations/glow-card";
import { PROBLEM_POINTS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export function ProblemSection() {
  return (
    <section className="relative py-24 lg:py-32" id="problem">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-red-950/5 to-[#050505]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-orange-500/30 text-orange-400">
            The Problem
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Africa is missing from the AI revolution
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Global AI systems are trained on data that rarely includes African languages,
            voices, or cultural contexts — creating bias, exclusion, and dependency.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.12}>
          {PROBLEM_POINTS.map((point) => (
            <GlowCard key={point.title}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl font-semibold">{point.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>
                <span className="shrink-0 font-heading text-2xl font-bold text-orange-400/80">
                  {point.stat}
                </span>
              </div>
            </GlowCard>
          ))}
        </ScrollReveal>

        {/* Timeline visualization */}
        <ScrollReveal className="mt-20" direction="up">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-8 lg:p-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,138,0,0.08),transparent_50%)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              {["Western Data", "AI Training", "Global Models", "African Gap"].map(
                (step, i) => (
                  <div key={step} className="flex flex-col items-center gap-2 text-center">
                    <div
                      className={`flex size-12 items-center justify-center rounded-full border text-sm font-bold ${
                        i === 3
                          ? "border-orange-500/50 bg-orange-500/10 text-orange-400"
                          : "border-white/10 bg-white/5 text-muted-foreground"
                      }`}
                    >
                      {i + 1}
                    </div>
                    <span className="text-sm font-medium">{step}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
