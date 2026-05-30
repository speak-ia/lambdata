"use client";

import { Building2, GraduationCap, FlaskConical, Rocket, Briefcase } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GlowCard } from "@/components/animations/glow-card";
import { ENTERPRISE_TARGETS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

const ICONS = [Building2, GraduationCap, FlaskConical, Rocket, Briefcase];

export function EnterpriseSection() {
  return (
    <section className="relative py-24 lg:py-32" id="enterprise">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_100%,rgba(123,97,255,0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-violet-500/30 text-violet-400">
            Enterprise
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Built for institutions shaping Africa&apos;s AI future
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" stagger={0.1}>
          {ENTERPRISE_TARGETS.map((target, i) => {
            const Icon = ICONS[i] ?? Building2;
            return (
              <GlowCard key={target.title} className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-violet-500/10">
                  <Icon className="size-6 text-violet-400" />
                </div>
                <h3 className="font-heading font-semibold">{target.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{target.description}</p>
              </GlowCard>
            );
          })}
        </ScrollReveal>

        <ScrollReveal className="mt-16">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-1">
            <div className="rounded-xl bg-[#0a0a0a] p-6 lg:p-8">
              <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                <div className="size-3 rounded-full bg-red-500/80" />
                <div className="size-3 rounded-full bg-yellow-500/80" />
                <div className="size-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs text-muted-foreground">lambdata-pipeline</span>
              </div>
              <pre className="mt-4 overflow-x-auto text-sm leading-relaxed text-emerald-400/90">
{`pipeline = LambdataPipeline()
  .ingest(source="community", lang="sw")
  .validate(consent=True, quality="gold")
  .annotate(type="speech", speakers=1200)
  .export(format="hf", split="train/val/test")
  .deploy(model="african-nlp-v2")`}
              </pre>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
