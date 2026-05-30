"use client";

import { cn } from "@/lib/utils";
import { useMousePosition } from "@/hooks/use-mouse-position";

type GlowCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlowCard({ children, className }: GlowCardProps) {
  const { x, y } = useMousePosition();

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-500 hover:border-emerald-500/30 hover:bg-white/[0.05]",
        className
      )}
      style={
        {
          "--mouse-x": `${x}px`,
          "--mouse-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(0,200,150,0.08), transparent 40%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
