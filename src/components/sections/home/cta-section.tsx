"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { ParticleField } from "@/components/three/particle-field";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(0,200,150,0.12),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_70%_30%,rgba(123,97,255,0.1),transparent)]" />
      <ParticleField density={40} />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <ScrollReveal>
          <motion.h2
            className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl xl:text-6xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            The Future of African AI Starts With{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
              African Data
            </span>
          </motion.h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Join the movement building sovereign AI infrastructure for the continent.
            Contribute data, partner with us, or deploy African AI models.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="group bg-gradient-to-r from-emerald-500 to-emerald-600 text-black hover:from-emerald-400 hover:to-emerald-500"
              render={<Link href="/community" />}
            >
              Join Lambdata
              <ArrowRight
                data-icon="inline-end"
                className="transition-transform group-hover:translate-x-1"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/10 bg-white/5 hover:bg-white/10"
              render={<Link href="/partners" />}
            >
              Partner With Us
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
