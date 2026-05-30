import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { CommunitySection } from "@/components/sections/home/community-section";
import { CtaSection } from "@/components/sections/home/cta-section";

export const metadata = pageMetadata(
  "Community",
  "Join thousands of African contributors building sovereign AI data infrastructure."
);

export default function CommunityPage() {
  return (
    <>
      <PageHero
        badge="Community"
        title="Join the movement for African AI"
        description="Contribute voice, text, and visual data. Earn rewards. Help build the datasets that will power Africa's AI future."
      />
      <CommunitySection />
      <CtaSection />
    </>
  );
}
