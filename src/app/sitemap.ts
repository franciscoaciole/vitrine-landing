import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/en`, priority: 0.8 },
    { url: `${SITE_URL}/es`, priority: 0.8 },
  ];
}
