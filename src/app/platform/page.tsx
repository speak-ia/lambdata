import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { SolutionSection } from "@/components/sections/home/solution-section";
import { HowItWorksSection } from "@/components/sections/home/how-it-works-section";

export const metadata = pageMetadata(
  "Platform",
  "Explore Lambdata's sovereign AI data platform — from collection to deployment."
);

export default function PlatformPage() {
  return (
    <>
      <PageHero
        badge="Platform"
        title="The sovereign AI data platform for Africa"
        description="End-to-end infrastructure for collecting, validating, processing, and deploying African training data across every AI modality."
      />
      <SolutionSection />
      <HowItWorksSection />
    </>
  );
}
