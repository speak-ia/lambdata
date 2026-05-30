import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/page-hero";
import { GlowCard } from "@/components/animations/glow-card";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";

export const metadata = pageMetadata(
  "Contact",
  "Get in touch with the Lambdata team for partnerships, research, and contributions."
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        badge="Contact"
        title="Let's build Africa's AI future together"
        description="Whether you're a government, university, startup, or individual contributor — we'd love to hear from you."
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2 lg:px-8">
          <GlowCard>
            <h2 className="font-heading text-xl font-semibold">General inquiries</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              For partnerships, media, and general questions.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-block text-emerald-400 hover:underline"
            >
              {SITE.email}
            </a>
          </GlowCard>
          <GlowCard>
            <h2 className="font-heading text-xl font-semibold">Research & API</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Access datasets, benchmarks, and API documentation.
            </p>
            <a
              href="mailto:research@lambdata.africa"
              className="mt-4 inline-block text-emerald-400 hover:underline"
            >
              research@lambdata.africa
            </a>
          </GlowCard>
          <GlowCard className="lg:col-span-2">
            <h2 className="font-heading text-xl font-semibold">Start contributing today</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Join our community of 8,500+ contributors across 34 African countries.
            </p>
            <Button
              className="mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-black"
              render={<a href="/community" />}
            >
              Join the community
            </Button>
          </GlowCard>
        </div>
      </section>
    </>
  );
}
