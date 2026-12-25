// src/app/en/page.tsx
import type { Metadata } from "next";
import HomePage from "@/components/HomePage";
import { content } from "@/config/content";

const site = content.en;

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/en" },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    url: "/en",
    locale: "en_US",
  },
  twitter: {
    title: site.seo.title,
    description: site.seo.description,
  },
};

export default function HomeEn() {
  return <HomePage lang="en" />;
}
