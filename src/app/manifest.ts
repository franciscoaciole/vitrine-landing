import type { MetadataRoute } from "next";
import { product } from "@/config/product";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: product.seo.siteName,
    short_name: product.seo.siteName,
    description: product.seo.description,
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
