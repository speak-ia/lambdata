import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { DatasetVizSection } from "@/components/sections/home/dataset-viz-section";
import { LanguagesSection } from "@/components/sections/home/languages-section";

export const metadata = pageMetadata(
  "Datasets",
  "Access research-grade African language, speech, and multimodal datasets."
);

export default function DatasetsPage() {
  return (
    <>
      <PageHero
        badge="Datasets"
        title="African datasets for the AI age"
        description="Millions of curated data points across 48+ African languages — open, documented, and ready for training."
      />
      <DatasetVizSection />
      <LanguagesSection />
    </>
  );
}
