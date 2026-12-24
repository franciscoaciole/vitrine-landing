import type { Metadata } from "next";
import { Inter_Tight, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/data/site";
import { product } from "@/config/product";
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
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Marca que o JavaScript está ativo: só então os títulos começam escondidos */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}