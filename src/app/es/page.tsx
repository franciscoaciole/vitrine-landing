// src/app/es/page.tsx
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { content } from "@/config/content";

const site = content.es;

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/es" },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: "/es",
    type: "website",
    siteName: site.seo.siteName,
    locale: "es_LA",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
};

export default function HomeEs() {
  return <HomePage lang="es" />;
}
