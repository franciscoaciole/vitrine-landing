import type { Metadata } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/data/site";
import { site } from "@/config/content";
import "./globals.css";

// Títulos: Inter Tight. Texto e rótulos: Inter.
const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const ogPhoto = site.catalog[0]?.gallery[0];
const ogImage = ogPhoto?.src;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/", en: "/en", es: "/es" },
  },
  title: site.seo.title,
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.seo.siteName,
  authors: [{ name: site.footer.owner }],
  creator: site.footer.owner,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    type: "website",
    locale: "pt_BR",
    siteName: site.seo.siteName,
    url: SITE_URL,
    images: ogImage ? [{ url: ogImage, alt: ogPhoto!.alt }] : [],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: ogImage ? [ogImage] : [],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Marca que o JavaScript está ativo: só então os títulos começam escondidos */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');var m=location.pathname.match(/^\\/(en|es)(\\/|$)/);if(m)document.documentElement.lang=m[1]" }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}