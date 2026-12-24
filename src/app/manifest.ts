import type { MetadataRoute } from "next";
import { site } from "@/config/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.seo.siteName,
    short_name: site.seo.siteName,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#22c55e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
