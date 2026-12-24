import type { MetadataRoute } from "next";
import { site } from "@/config/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.seo.siteName,
    short_name: site.seo.siteName,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0c",
    theme_color: "#0b0b0c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
