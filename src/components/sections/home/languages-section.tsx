"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { AFRICAN_LANGUAGES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function AudioWave({ active }: { active: boolean }) {
  return (
    <div className="flex h-8 items-end gap-0.5" aria-hidden>
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-emerald-400"
          animate={
            active
              ? { height: [4, 16 + Math.random() * 16, 4] }
              : { height: 4 }
          }
          transition={
            active
              ? { duration: 0.5 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.05 }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

export function LanguagesSection() {
  const [activeLang, setActiveLang] = useState(0);

  return (
    <section className="relative py-24 lg:py-32" id="languages">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-emerald-950/10 to-[#050505]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-emerald-500/30 text-emerald-400">
            African Languages
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Every voice deserves to be understood
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From Bambara to Swahili — we&apos;re building datasets for the languages
            that power Africa&apos;s future.
          </p>
        </ScrollReveal>

        <ScrollReveal className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            {AFRICAN_LANGUAGES.map((lang, i) => (
              <button
                key={lang.name}
                type="button"
                onClick={() => setActiveLang(i)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-all duration-300",
                  activeLang === i
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-white/5 bg-white/[0.02] hover:border-white/10"
                )}
              >
                <div>
                  <span className="font-heading font-semibold">{lang.name}</span>
                  <span className="ml-3 text-sm text-muted-foreground">{lang.region}</span>
                </div>
                <span className="text-sm text-emerald-400">{lang.speakers}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-white/[0.02] p-8 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLang}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm uppercase tracking-widest text-muted-foreground">
                  Voice Spectrum
                </p>
                <h3 className="mt-2 font-heading text-4xl font-bold">
                  {AFRICAN_LANGUAGES[activeLang].name}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {AFRICAN_LANGUAGES[activeLang].speakers} speakers ·{" "}
                  {AFRICAN_LANGUAGES[activeLang].region}
                </p>
                <div className="mt-8">
                  <AudioWave active />
                </div>
                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  Active collection and annotation pipelines for{" "}
                  {AFRICAN_LANGUAGES[activeLang].name} speech, text, and translation data.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
