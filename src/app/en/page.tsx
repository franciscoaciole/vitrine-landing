// src/app/en/page.tsx
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { content } from "@/config/content";
import { HREFLANG } from "@/data/site";

const site = content.en;

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/en", languages: HREFLANG },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: "/en",
    type: "website",
    siteName: site.seo.siteName,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
