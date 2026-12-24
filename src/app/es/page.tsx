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
    locale: "es_ES",
  },
  twitter: {
    title: site.seo.title,
    description: site.seo.description,
  },
};

export default function HomeEs() {
  return <HomePage lang="es" />;
}
