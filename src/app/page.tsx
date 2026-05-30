import { HeroSection } from "@/components/sections/home/hero-section";
import { ProblemSection } from "@/components/sections/home/problem-section";
import { SolutionSection } from "@/components/sections/home/solution-section";
import { DatasetVizSection } from "@/components/sections/home/dataset-viz-section";
import { LanguagesSection } from "@/components/sections/home/languages-section";
import { HowItWorksSection } from "@/components/sections/home/how-it-works-section";
import { EnterpriseSection } from "@/components/sections/home/enterprise-section";
import { CommunitySection } from "@/components/sections/home/community-section";
import { ResearchSection } from "@/components/sections/home/research-section";
import { CtaSection } from "@/components/sections/home/cta-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <DatasetVizSection />
      <LanguagesSection />
      <HowItWorksSection />
      <EnterpriseSection />
      <CommunitySection />
      <ResearchSection />
      <CtaSection />
    </>
  );
}
