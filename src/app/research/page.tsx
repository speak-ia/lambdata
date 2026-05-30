import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { ResearchSection } from "@/components/sections/home/research-section";

export const metadata = pageMetadata(
  "Research",
  "Datasets, benchmarks, models, and publications advancing African AI research."
);

export default function ResearchPage() {
  return (
    <>
      <PageHero
        badge="Research"
        title="Advancing African AI through open research"
        description="Benchmarks, foundation models, and peer-reviewed publications built on sovereign African data."
      />
      <ResearchSection />
    </>
  );
}
