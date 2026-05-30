import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { EnterpriseSection } from "@/components/sections/home/enterprise-section";
import { CtaSection } from "@/components/sections/home/cta-section";

export const metadata = pageMetadata(
  "Partners",
  "Partner with Lambdata to build sovereign AI infrastructure for Africa."
);

export default function PartnersPage() {
  return (
    <>
      <PageHero
        badge="Partners"
        title="Partner with Africa's AI data infrastructure"
        description="Governments, universities, labs, and enterprises — join us in building the sovereign data layer for African AI."
      />
      <EnterpriseSection />
      <CtaSection />
    </>
  );
}
