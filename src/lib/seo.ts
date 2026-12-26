import type { Metadata } from "next";
import { site } from "@/content/site";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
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
      images: [
        { url: "/images/editorial/retail.webp", alt: "Business operations" },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/editorial/retail.webp"],
    },
  };
}
