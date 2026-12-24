import type { Metadata } from "next";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/data/site";
import { product } from "@/config/product";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const ogImage = product.gallery[0]?.src;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: product.seo.title,
  description: product.seo.description,
  keywords: product.seo.keywords,
  applicationName: product.seo.siteName,
  authors: [{ name: product.footer.owner }],
  creator: product.footer.owner,
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: product.seo.title,
    description: product.seo.description,
    type: "website",
    locale: "pt_BR",
    siteName: product.seo.siteName,
    url: SITE_URL,
    images: ogImage ? [{ url: ogImage, alt: product.gallery[0].alt }] : [],
  },
  twitter: {
    card: "summary_large_image",
    title: product.seo.title,
    description: product.seo.description,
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
      className={`${display.variable} ${serif.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}