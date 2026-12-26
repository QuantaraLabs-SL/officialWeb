import type { Metadata } from "next";
import { site } from "@/content/site";

export type PageImage = {
  url: string;
  alt: string;
};

export const defaultOgImage: PageImage = {
  url: "/images/editorial/sme.webp",
  alt: "Small business owners reviewing work together",
};

export const ogImages = {
  home: defaultOgImage,
  retail: {
    url: "/images/editorial/retail.webp",
    alt: "Retail warehouse team reviewing inventory",
  },
  services: {
    url: "/images/editorial/services.webp",
    alt: "Service business reception and customer booking",
  },
  sme: defaultOgImage,
  insights: {
    url: "/images/editorial/retail.webp",
    alt: "Warehouse inventory operations",
  },
  contact: {
    url: "/images/editorial/sme.webp",
    alt: "Quantara Labs business systems consultancy",
  },
  diagnostic: {
    url: "/images/editorial/services.webp",
    alt: "Operational review for a service business",
  },
  work: {
    url: "/images/work/scms.png",
    alt: "SCMS inventory screen showing stock items, quantities and low-stock status",
  },
} as const;

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image: PageImage = defaultOgImage,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " | Quantara Labs",
      description,
      url: path,
      siteName: site.name,
      type: "website",
      images: [{ url: image.url, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
