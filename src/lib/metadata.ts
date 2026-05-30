import type { Metadata } from "next";
import { SITE } from "./constants";

const defaultDescription =
  "Lambdata builds Africa's sovereign AI data infrastructure — collecting African voices, languages, cultures and intelligence to power the next generation of African AI.";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: defaultDescription,
  keywords: [
    "African AI",
    "sovereign data",
    "African NLP",
    "machine learning Africa",
    "African languages AI",
    "Lambdata",
    "Scale AI Africa",
    "AI infrastructure",
    "African datasets",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Building Africa's Sovereign AI Data Infrastructure`,
    description: defaultDescription,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: defaultDescription,
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export function pageMetadata(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title: `${title} | ${SITE.name}`, description },
    twitter: { title: `${title} | ${SITE.name}`, description },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/logo.png`,
  description: defaultDescription,
  sameAs: [
    "https://twitter.com/lambdata",
    "https://linkedin.com/company/lambdata",
    "https://github.com/lambdata",
  ],
};
