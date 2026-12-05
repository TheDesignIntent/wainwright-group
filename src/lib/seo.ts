import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import type { Site } from "@/lib/types";

export const SITE_NAME = "Kat Wainwright";

export const DEFAULT_DESCRIPTION =
  "Austin broker associate Kat Wainwright (CLHMS, CRS) at Bramlett Partners. Twenty years, 700+ transactions, and straightforward advice for buyers, sellers, and investors.";

export const DEFAULT_TITLE = "Kat Wainwright | Austin Real Estate";

const ogImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Kat Wainwright, Austin broker associate at Bramlett Partners",
};

export function absoluteUrl(path = "/"): string {
  if (path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg" },
};

export function agentJsonLd(site: Site) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#agent`,
    name: site.name,
    alternateName: site.legalName,
    url: SITE_URL,
    image: `${SITE_URL}${site.portrait.src}`,
    telephone: "+1-512-484-1324",
    email: site.email,
    jobTitle: site.title,
    description: DEFAULT_DESCRIPTION,
    identifier: {
      "@type": "PropertyValue",
      name: "TREC License",
      value: site.license,
    },
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        identifier: site.license,
        name: "Texas Real Estate Commission License",
      },
      ...site.designations.map((name) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "designation",
        name,
      })),
    ],
    award: [
      "Certified Luxury Home Marketing Specialist (CLHMS)",
      "Certified Residential Specialist (CRS)",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.brokerage.street,
      addressLocality: site.brokerage.city,
      addressRegion: site.brokerage.state,
      postalCode: site.brokerage.zip,
      addressCountry: "US",
    },
    areaServed: [
      "Austin, TX",
      "Bee Cave, TX",
      "Round Rock, TX",
      "Blanco, TX",
      "Texas Hill Country",
    ],
    worksFor: {
      "@type": "RealEstateAgent",
      "@id": `${SITE_URL}/#brokerage`,
      name: site.brokerage.name,
      url: site.brokerage.url,
      telephone: "+1-512-910-7497",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.brokerage.street,
        addressLocality: site.brokerage.city,
        addressRegion: site.brokerage.state,
        postalCode: site.brokerage.zip,
        addressCountry: "US",
      },
    },
    sameAs: site.socials.map((social) => social.href),
  };
}
