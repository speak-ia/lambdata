"use client";

import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GlowCard } from "@/components/animations/glow-card";
import { Badge } from "@/components/ui/badge";
import { FileText, BarChart3, Cpu, BookOpen, Terminal } from "lucide-react";

const RESEARCH_ITEMS = [
  {
    icon: FileText,
    title: "Open Datasets",
    description: "Research-grade African language and speech datasets with full documentation.",
    metric: "48 datasets",
  },
  {
    icon: BarChart3,
    title: "Benchmarks",
    description: "Standardized evaluation suites for African NLP, ASR, and multimodal tasks.",
    metric: "12 benchmarks",
  },
  {
    icon: Cpu,
    title: "Foundation Models",
    description: "Pre-trained models optimized for African linguistic diversity.",
    metric: "6 models",
  },
  {
    icon: BookOpen,
    title: "Publications",
    description: "Peer-reviewed research on African AI data infrastructure and ethics.",
    metric: "24 papers",
  },
];

export function ResearchSection() {
  return (
    <section className="relative py-24 lg:py-32" id="research">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-violet-950/5 to-[#050505]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-violet-500/30 text-violet-400">
            Research
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Advancing African AI research
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-16 grid gap-6 sm:grid-cols-2" stagger={0.1}>
          {RESEARCH_ITEMS.map((item) => (
            <GlowCard key={item.title}>
              <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-violet-500/10">
                  <item.icon className="size-5 text-violet-400" />
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-semibold">{item.title}</h3>
                    <span className="text-xs text-emerald-400">{item.metric}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </GlowCard>
          ))}
        </ScrollReveal>

        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <Terminal className="size-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">lambdata-api</span>
            </div>
            <pre className="overflow-x-auto p-6 text-sm leading-relaxed">
              <code>
                <span className="text-violet-400">import</span>{" "}
                <span className="text-emerald-400">lambdata</span>
                {"\n\n"}
                <span className="text-muted-foreground"># Load African Swahili speech dataset</span>
                {"\n"}
                <span className="text-foreground">ds</span> ={" "}
                <span className="text-emerald-400">lambdata</span>.
                <span className="text-foreground">load</span>(
                <span className="text-orange-400">&quot;swahili-speech-v2&quot;</span>, split=
                <span className="text-orange-400">&quot;train&quot;</span>)
                {"\n"}
                <span className="text-foreground">print</span>(
                <span className="text-orange-400">f&quot;Samples: {"{len(ds)}"}&quot;</span>)
              </code>
            </pre>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
