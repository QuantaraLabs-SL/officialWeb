import type { MetadataRoute } from "next";
import { site, services, industries, projects } from "@/content/site";
import { articles } from "@/content/articles";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/solutions",
    "/industries",
    "/work",
    "/about",
    "/approach",
    "/diagnostic",
    "/insights",
    "/contact",
    "/social",
    "/privacy",
    "/terms",
    ...services.map((s) => "/solutions/" + s.slug),
    ...industries.map((i) => "/industries/" + i.slug),
    ...projects.map((p) => "/work/" + p.slug),
    ...articles.map((a) => "/insights/" + a.slug),
  ];
  return paths.map((path) => ({ url: site.url + path }));
}
