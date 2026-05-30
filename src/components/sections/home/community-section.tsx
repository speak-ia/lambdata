"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GlowCard } from "@/components/animations/glow-card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/animations/animated-counter";

const LEADERBOARD = [
  { name: "Amara O.", country: "Nigeria", points: 12400, badge: "Gold Contributor" },
  { name: "Fatou D.", country: "Senegal", points: 9800, badge: "Voice Pioneer" },
  { name: "James K.", country: "Kenya", points: 8700, badge: "Language Expert" },
  { name: "Amina H.", country: "Ethiopia", points: 7200, badge: "Data Champion" },
  { name: "Kwame A.", country: "Ghana", points: 6500, badge: "Community Lead" },
];

const AVATARS = ["AO", "FD", "JK", "AH", "KA", "MS", "BL", "TN"];

export function CommunitySection() {
  return (
    <section className="relative py-24 lg:py-32" id="community">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-emerald-500/30 text-emerald-400">
            Community
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Powered by African contributors
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-12 grid gap-6 md:grid-cols-3">
          <AnimatedCounter value={8500} suffix="+" label="Active contributors" />
          <AnimatedCounter value={34} suffix="" label="Countries" />
          <AnimatedCounter value={1.2} suffix="M" decimals={1} label="Rewards distributed" prefix="$" />
        </ScrollReveal>

        <div className="relative mt-16">
          {/* Floating avatars */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
            {AVATARS.map((initials, i) => (
              <motion.div
                key={initials}
                className="absolute flex size-10 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10 text-xs font-bold text-emerald-400"
                style={{
                  left: `${10 + (i % 4) * 25}%`,
                  top: `${10 + Math.floor(i / 4) * 40}%`,
                }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
              >
                {initials}
              </motion.div>
            ))}
          </div>

          <ScrollReveal>
            <GlowCard>
              <h3 className="mb-6 font-heading text-xl font-semibold">Top Contributors</h3>
              <div className="flex flex-col gap-4">
                {LEADERBOARD.map((user, i) => (
                  <div
                    key={user.name}
                    className="flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-heading text-sm font-bold text-muted-foreground">
                        #{i + 1}
                      </span>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.country}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-heading font-bold text-emerald-400">
                        {user.points.toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">{user.badge}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
