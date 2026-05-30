"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TextReveal } from "@/components/animations/text-reveal";
import { AnimatedCounter } from "@/components/animations/animated-counter";
import { ParticleField } from "@/components/three/particle-field";
import { HERO_STATS } from "@/lib/constants";

const AfricaGlobe = dynamic(
  () => import("@/components/three/africa-globe").then((m) => m.AfricaGlobe),
  { ssr: false, loading: () => <div className="size-full animate-pulse rounded-full bg-emerald-500/10" /> }
);

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(0,200,150,0.15),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_60%,rgba(123,97,255,0.08),transparent)]" />
      <ParticleField density={60} />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,200,150,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,200,150,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-24 pt-16 lg:flex-row lg:items-center lg:gap-8 lg:px-8 lg:pt-24">
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Badge
              variant="outline"
              className="mb-6 border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            >
              <Sparkles data-icon="inline-start" />
              Sovereign AI Infrastructure
            </Badge>
          </motion.div>

          <TextReveal
            text="Building Africa's Sovereign AI Data Infrastructure"
            className="font-heading text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl xl:text-7xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Collecting African voices, languages, cultures and intelligence to power
            the next generation of African AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button
              size="lg"
              className="group bg-gradient-to-r from-emerald-500 to-emerald-600 text-black hover:from-emerald-400 hover:to-emerald-500"
              render={<Link href="/community" />}
            >
              Start Contributing
              <ArrowRight
                data-icon="inline-end"
                className="transition-transform group-hover:translate-x-1"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/10 bg-white/5 hover:bg-white/10"
              render={<Link href="/platform" />}
            >
              Explore Platform
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 grid grid-cols-2 gap-8 border-t border-white/5 pt-10 md:grid-cols-4"
          >
            {HERO_STATS.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals}
                label={stat.label}
              />
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex-1"
        >
          <div className="relative mx-auto aspect-square max-w-lg">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/20 via-transparent to-violet-500/20 blur-3xl" />
            <AfricaGlobe className="relative size-full" />
          </div>

          {/* Floating cards */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-1/4 hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md lg:block"
          >
            <p className="text-xs text-muted-foreground">Live datasets</p>
            <p className="font-heading text-lg font-bold text-emerald-400">2.4M+</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-4 bottom-1/4 hidden rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md lg:block"
          >
            <p className="text-xs text-muted-foreground">Languages</p>
            <p className="font-heading text-lg font-bold text-violet-400">48+</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
