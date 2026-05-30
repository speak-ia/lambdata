"use client";

import {
  Mic,
  Languages,
  ArrowLeftRight,
  Eye,
  Video,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GlowCard } from "@/components/animations/glow-card";
import { SOLUTION_MODULES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  Mic,
  Languages,
  ArrowLeftRight,
  Eye,
  Video,
  Layers,
};

export function SolutionSection() {
  return (
    <section className="relative py-24 lg:py-32" id="solution">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(0,200,150,0.06),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-emerald-500/30 text-emerald-400">
            The Solution
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Lambdata: Africa&apos;s AI data platform
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A sovereign, end-to-end infrastructure for collecting, validating, and
            deploying African training data across every AI modality.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.1}>
          {SOLUTION_MODULES.map((mod) => {
            const Icon = ICON_MAP[mod.icon] ?? Layers;
            return (
              <GlowCard key={mod.title} className="group">
                <div
                  className={cn(
                    "mb-4 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br",
                    mod.gradient
                  )}
                >
                  <Icon className="size-6 text-emerald-400" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{mod.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {mod.description}
                </p>
                <div className="mt-4 h-px w-0 bg-gradient-to-r from-emerald-500 to-violet-500 transition-all duration-500 group-hover:w-full" />
              </GlowCard>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
