import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { GlowCard } from "@/components/animations/glow-card";

export const metadata = pageMetadata(
  "About",
  "Lambdata is building Africa's sovereign AI data infrastructure — empowering the continent to own its AI future."
);

const VALUES = [
  {
    title: "Sovereignty",
    description: "African data must remain under African control, governed by African institutions and communities.",
  },
  {
    title: "Inclusion",
    description: "Every language, dialect, and community deserves representation in the AI systems that shape our future.",
  },
  {
    title: "Excellence",
    description: "World-class data quality standards rivaling global leaders like Scale AI — built for African contexts.",
  },
  {
    title: "Ethics",
    description: "Consent-first collection, fair compensation for contributors, and transparent data governance.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About"
        title="Building the data foundation for Africa's AI sovereignty"
        description="Lambdata is a pan-African initiative to collect, validate, and deploy the training data that will power the next generation of African artificial intelligence."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {VALUES.map((v) => (
              <GlowCard key={v.title}>
                <h2 className="font-heading text-xl font-semibold">{v.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
