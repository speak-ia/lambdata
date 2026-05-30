"use client";

import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { AnimatedCounter } from "@/components/animations/animated-counter";
import { Badge } from "@/components/ui/badge";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const COUNTRY_DATA = [
  { country: "Nigeria", value: 420 },
  { country: "Kenya", value: 280 },
  { country: "Senegal", value: 190 },
  { country: "Ghana", value: 165 },
  { country: "South Africa", value: 240 },
  { country: "Ethiopia", value: 155 },
  { country: "Cameroon", value: 120 },
  { country: "Mali", value: 95 },
];

export function DatasetVizSection() {
  const svgRef = useRef<SVGSVGElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!svgRef.current || reducedMotion) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = 280;
    const margin = { top: 20, right: 20, bottom: 40, left: 60 };

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    const x = d3
      .scaleBand()
      .domain(COUNTRY_DATA.map((d) => d.country))
      .range([margin.left, width - margin.right])
      .padding(0.3);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(COUNTRY_DATA, (d) => d.value) ?? 0])
      .nice()
      .range([height - margin.bottom, margin.top]);

    const bars = svg
      .selectAll("rect")
      .data(COUNTRY_DATA)
      .join("rect")
      .attr("x", (d) => x(d.country) ?? 0)
      .attr("y", height - margin.bottom)
      .attr("width", x.bandwidth())
      .attr("height", 0)
      .attr("rx", 4)
      .attr("fill", "url(#barGradient)");

    svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "barGradient")
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "0%")
      .attr("y2", "100%")
      .selectAll("stop")
      .data([
        { offset: "0%", color: "#00C896" },
        { offset: "100%", color: "#7B61FF" },
      ])
      .join("stop")
      .attr("offset", (d) => d.offset)
      .attr("stop-color", (d) => d.color);

    bars
      .transition()
      .duration(1200)
      .delay((_, i) => i * 100)
      .ease(d3.easeCubicOut)
      .attr("y", (d) => y(d.value))
      .attr("height", (d) => height - margin.bottom - y(d.value));

    svg
      .append("g")
      .attr("transform", `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("fill", "#888")
      .attr("font-size", "11px")
      .attr("transform", "rotate(-30)")
      .attr("text-anchor", "end");

    svg.selectAll(".domain, .tick line").attr("stroke", "#333");
  }, [reducedMotion]);

  return (
    <section className="relative py-24 lg:py-32" id="datasets">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-violet-500/30 text-violet-400">
            Data Visualization
          </Badge>
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Millions of African data points, growing daily
          </h2>
        </ScrollReveal>

        <ScrollReveal className="mt-12 grid gap-6 md:grid-cols-4">
          <AnimatedCounter value={2.4} suffix="M+" decimals={1} label="Total data points" />
          <AnimatedCounter value={48} suffix="+" label="African languages" />
          <AnimatedCounter value={34} suffix="" label="Countries" />
          <AnimatedCounter value={120} suffix="K+" label="Audio hours" />
        </ScrollReveal>

        <ScrollReveal className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 lg:p-8">
            <p className="mb-6 text-sm text-muted-foreground">
              Dataset contributions by country (thousands of samples)
            </p>
            <svg ref={svgRef} className="w-full" aria-label="Dataset contributions by country" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
