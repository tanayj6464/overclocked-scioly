import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/team`, lastModified: new Date("2026-12-24"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/privacy`, lastModified: new Date("2026-12-07"), changeFrequency: "yearly", priority: 0.3 },
  ];
}
